const SIGNAL_URL='https://mirrorexpand-signal.mirrorexpand-com.workers.dev/api';
class SignalLink {
 constructor(report){this.report=report;this.closed=false;this.after=0;this.chain=Promise.resolve();}
 async api(op,extra={}){const body=JSON.stringify({op,code:this.code,token:this.token,...extra});let result;if(typeof Sender!=='undefined'){result=JSON.parse(Sender.signal(body));}else{const r=await fetch(SIGNAL_URL,{method:'POST',headers:{'Content-Type':'application/json'},body,signal:AbortSignal.timeout(10000)});result=await r.json();}if(result.error)throw Error(result.error);return result;}
 async create(){const r=await this.api('create');this.code=r.code;this.token=r.token;return r.code;}
 async join(code){this.code=code;const r=await this.api('join');this.token=r.token;return r.verification;}
 send(message){this.chain=this.chain.then(()=>{if(!this.closed)return this.api('send',{message});}).catch(e=>this.report('Signal send: '+e.message));return this.chain;}
 async poll(handler){while(!this.closed){try{const r=await this.api('poll',{after:this.after});if(this.closed)return;await handler(r);this.after+=r.messages.length;}catch(e){this.report('Signal: '+e.message);if(/expired|Unauthorized|Rate limited/.test(e.message)){this.closed=true;return;}}await new Promise(r=>setTimeout(r,1200));}}
 close(){if(!this.closed){this.closed=true;if(this.token)this.api('close').catch(()=>{});}}
}
