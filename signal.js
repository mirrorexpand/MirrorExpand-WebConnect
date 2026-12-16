const SIGNAL_URL='https://mirrorexpand-signal.mirrorexpand-com.workers.dev/api';
class SignalLink {
 constructor(report){this.report=report;this.closed=false;this.after=0;this.chain=Promise.resolve();}
 async api(op,extra={}){const body=JSON.stringify({op,code:this.code,token:this.token,...extra});let result;if(typeof Sender!=='undefined'){result=JSON.parse(Sender.signal(body));}else{const r=await fetch(SIGNAL_URL,{method:'POST',headers:{'Content-Type':'application/json'},body,signal:AbortSignal.timeout(10000)});result=await r.json();}if(result.error)throw Error(result.error);return result;}
 async create(){const r=await this.api('create');this.code=r.code;this.token=r.token;return r.code;}
 async join(code){this.code=code;const r=await this.api('join');this.token=r.token;return r.verification;}
 async knock(room,computer){const r=await this.api('knock',{room,computer});this.code=r.code;this.token=r.token;return r.challenge;}
 send(message){const id=crypto.randomUUID?crypto.randomUUID():Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');const job=this.chain.then(async()=>{for(let n=0;n<3;n++){if(this.closed)throw Error('Session closed');try{const r=await this.api('send',{message:{...message,id}});if(!r.ok)throw Error('Missing acknowledgement');this.report('Sent/ack '+message.type+' generation '+message.gen);return r;}catch(e){if(n===2)throw e;await new Promise(r=>setTimeout(r,500*(n+1)));}}});this.chain=job.catch(e=>this.report('Send failed: '+e.message));return job;}
 async poll(handler){while(!this.closed){try{const r=await this.api('poll',{after:this.after});if(this.closed)return;await handler({...r,messages:[]});for(const m of r.messages){if(this.closed)return;await handler({...r,messages:[m]});this.after++;}}catch(e){this.report('Signal: '+e.message);if(/expired|Unauthorized|Rate limited/.test(e.message)){this.closed=true;return;}}await new Promise(r=>setTimeout(r,800));}}
 close(){if(!this.closed){this.closed=true;if(this.token)this.api('close').catch(()=>{});}}
}
