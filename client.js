'use strict';
const $=id=>document.getElementById(id), video=$('video');
let smartLink=null, restartCount=0, restartBusy=false;
let phoneReady=false,desktopStarted=false;
let motion=null;let pc=null,dc=null,epoch=0,down=null,lastMove=0,phase='idle',busy=false,accepted='',timer=null,collapsed=false,frames=null,lastFrameAt=0;
const status=s=>$('status').textContent=s;
function controls(){ $('smart').disabled=!!smartLink; $('stop').disabled=!pc&&!smartLink; }
function panel(hide){collapsed=hide; $('workspace').classList.toggle('collapsed',hide); $('pair').hidden=hide; $('pairToggle').textContent=hide?'Show pairing':'Hide pairing'; $('pairToggle').setAttribute('aria-expanded',String(!hide));}
function send(o){if(o.t==='move'&&!down?.drag&&motion?.readyState==='open'){if(desktopStarted&&motion.bufferedAmount<1024)motion.send(JSON.stringify(o));return;}if(o.t!=="browser-ready"&&!desktopStarted)return;if(dc?.readyState==='open'&&dc.bufferedAmount<(o.t==='move'?4096:65536))try{dc.send(JSON.stringify(o));}catch{}}
function stop(message='Disconnected'){clearTimeout(restartTimer);smartLink?.close();smartLink=null;restartCount=0;restartBusy=false;epoch++;phoneReady=false;desktopStarted=false;clearInterval(timer);timer=null;send({t:'release'});motion?.close();motion=null;dc?.close();pc?.close();dc=pc=null;down=null;video.srcObject=null;rtcStream=null;videoReset();$('remoteAudio').srcObject=null;video.muted=true;$('audioMode').value='phone';audioPicked=false;$('audioHint').textContent='Choose where sound plays. You can change it any time.';accepted='';frames=null;lastFrameAt=0;busy=false;phase='idle';$('verify').textContent='';$('diag').textContent='No active session';panel(false);status(message);controls();}
function update(p){if(p!==pc)return;const s=p.connectionState,i=p.iceConnectionState;if(phase==='waiting'||phase==='offering'||phase==='applying')return;if(s==='failed'||i==='failed'){if(restartBusy)return;if(smartLink&&!restartBusy&&restartCount<2){restartSmart(p);return;}phase='failed';status('Couldn\u2019t connect. Make sure both are on the same Wi-Fi (or USB tethering), then create a new code on the phone.');panel(false);}else if(s==='disconnected'||i==='disconnected'){status('Connection interrupted — trying to recover…');panel(false);}else if(s==='connected'){phase='connected';status(video.readyState>=2?'Connected':'Connected — waiting for the desktop…');}else{status('Connecting…');}controls();}
async function diagnostics(p,e){try{const stats=await p.getStats();if(e!==epoch||p!==pc)return;let inbound=null,pair=null;stats.forEach(r=>{if(r.type==='inbound-rtp'&&(r.kind==='video'||r.mediaType==='video'))inbound=r;if(r.type==='transport'&&r.selectedCandidatePairId)pair=stats.get(r.selectedCandidatePairId);});const n=inbound?.framesDecoded;if(typeof n==='number'&&(frames===null||n>frames)){lastFrameAt=Date.now();frames=n;}const local=pair&&stats.get(pair.localCandidateId),remote=pair&&stats.get(pair.remoteCandidateId);$('diag').textContent=['Pairing: '+phase,'Signaling: '+p.signalingState,'ICE gathering: '+p.iceGatheringState,'ICE connection: '+p.iceConnectionState,'Peer: '+p.connectionState,'Input channel: '+(dc?.readyState||'none'),'Motion channel: '+(motion?.readyState||'none'),'Input queued bytes: '+(dc?.bufferedAmount||0),'Video decode avg ms: '+(inbound?.framesDecoded?Math.round(1000*(inbound.totalDecodeTime||0)/inbound.framesDecoded):'unavailable'),'Dropped frames: '+(inbound?.framesDropped??'unavailable'),'Phone ready: '+phoneReady,'Desktop started: '+desktopStarted,'Local candidates: '+[...stats.values()].filter(r=>r.type==='local-candidate').map(r=>r.candidateType+'/'+r.protocol).join(', '),'Candidate pairs: '+[...stats.values()].filter(r=>r.type==='candidate-pair').map(r=>r.state+' sent='+r.requestsSent+' received='+r.responsesReceived).join(', '),'Candidate delivery: '+delivery.join(' | '),'Remote candidates: '+[...stats.values()].filter(r=>r.type==='remote-candidate').map(r=>r.candidateType+'/'+r.protocol).join(', '),'Video path: '+(hw.shown?'hardware H.264 ('+hw.codec+', '+hw.decoded+' frames)':'WebRTC'),'Video: '+(video.videoWidth?video.videoWidth+' × '+video.videoHeight:'waiting'),'Decoded frames: '+(n??'unavailable'),'FPS: '+(inbound?.framesPerSecond??'unavailable'),'Packet loss: '+(inbound?.packetsLost??'unavailable'),'Video jitter buffer avg ms: '+(inbound?.jitterBufferEmittedCount?Math.round(1000*inbound.jitterBufferDelay/inbound.jitterBufferEmittedCount):'unavailable'),'Audio jitter buffer avg ms: '+(()=>{const a=[...stats.values()].find(r=>r.type==='inbound-rtp'&&r.kind==='audio');return a?.jitterBufferEmittedCount?Math.round(1000*a.jitterBufferDelay/a.jitterBufferEmittedCount):'unavailable';})(),'Audio received bytes: '+([...stats.values()].find(r=>r.type==='inbound-rtp'&&r.kind==='audio')?.bytesReceived??'unavailable'),'Route: '+(local?.candidateType||'—')+' / '+(remote?.candidateType||'—'),'Selected addresses (may be hidden): '+(local?.address||local?.ip||'unavailable')+' / '+(remote?.address||remote?.ip||'unavailable'),'Network discovery: direct first, STUN on retry','RTT: '+(pair?.currentRoundTripTime!=null?Math.round(pair.currentRoundTripTime*1000)+' ms':'unavailable')].join('\n');if(p.connectionState==='connected'&&phase==='connected'){if(phoneReady&&!desktopStarted)status('Ready — press Start mirroring on your phone');else if(lastFrameAt&&Date.now()-lastFrameAt>8000)status('The picture stopped. Keep MirrorExpand open on your phone.');else if(!video.videoWidth)status('Connected — waiting for the desktop…');else {status('Connected');if(desktopStarted&&!collapsed)panel(true);}}}catch{if(e===epoch)$('diag').textContent='Statistics unavailable';}}
$('stop').onclick=()=>stop();video.controls=false; $('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else {await $('desktopScreen').requestFullscreen();video.focus({preventScroll:true});}}catch(e){status(e.message);}};document.addEventListener('fullscreenchange',()=>{ $('full').textContent=document.fullscreenElement?'Exit fullscreen':'Fullscreen'; if(document.fullscreenElement)video.focus({preventScroll:true}); });$('pairToggle').onclick=()=>panel(!collapsed);
video.addEventListener('playing',()=>{if(pc?.connectionState==='connected'&&video.videoWidth&&desktopStarted){phase='connected';status('Connected');panel(true);}});controls();
function point(e){const r=video.getBoundingClientRect(),w=video.videoWidth,h=video.videoHeight;if(!w||!h)return null;const s=Math.min(r.width/w,r.height/h),dw=w*s,dh=h*s;return {x:Math.max(0,Math.min(1,(e.clientX-r.left-(r.width-dw)/2)/dw)),y:Math.max(0,Math.min(1,(e.clientY-r.top-(r.height-dh)/2)/dh))};}
video.addEventListener('pointerenter',()=>{if($('localCursor').checked)send({t:'cursor-local'});});video.addEventListener('pointerleave',()=>send({t:'cursor-remote'}));$('localCursor').onchange=()=>{video.classList.toggle('localCursor',$('localCursor').checked);send({t:$('localCursor').checked?'cursor-local':'cursor-remote'});};
video.onpointerdown=e=>{if(e.pointerType==='touch')return touchDown(e);const p=point(e);if(!p)return;video.focus();if(e.button===2){send({t:'right',...p});return;}if(e.button!==0)return;down={p,x:e.clientX,y:e.clientY,drag:false};video.setPointerCapture(e.pointerId);};
video.onpointermove=e=>{if(e.pointerType==='touch')return touchMove(e);const p=point(e);if(!p)return;if(down&&!down.drag&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>5){down.drag=true;send({t:'down',...down.p});}if(performance.now()-lastMove>8){send({t:'move',...p});lastMove=performance.now();}};
video.onpointerup=e=>{if(e.pointerType==='touch')return touchUp(e);if(!down)return;const p=point(e)||down.p;send({t:down.drag?'up':'click',...p});down=null;};video.onpointercancel=e=>{if(e.pointerType==='touch')return touchCancel(e);down=null;send({t:'release'});};video.oncontextmenu=e=>e.preventDefault();video.addEventListener('wheel',e=>{e.preventDefault();const p=point(e);if(p)send({t:'wheel',...p,dx:-e.deltaX/100,dy:-e.deltaY/100});},{passive:false});
const keys={ArrowUp:19,ArrowDown:20,ArrowLeft:21,ArrowRight:22,Tab:61,Enter:66,Backspace:67,Delete:112,Escape:111,Home:122,End:123,PageUp:92,PageDown:93};video.onkeydown=e=>{if(e.key==='Escape'&&document.fullscreenElement)return;if(e.ctrlKey||e.metaKey){const c=e.key.toLowerCase().charCodeAt(0);if(c>=97&&c<=122){e.preventDefault();send({t:'key',code:c-97+29,ctrl:true});}return;}if(e.altKey)return;if(keys[e.key]){e.preventDefault();send({t:'key',code:keys[e.key]});}else if(e.key.length===1){e.preventDefault();send({t:'text',v:e.key});}};window.addEventListener('blur',()=>{down=null;send({t:'release'});});window.addEventListener('pagehide',()=>stop());

const audio=video; audio.muted=true;audio.volume=0.8;
const audioMode=$('audioMode');
let audioPicked=false;
function audioHintFor(v){return v==='pc'?'Sound plays here. The phone speaker is muted while you’re connected.':v==='both'?'Sound plays here and on the phone.':'Sound plays on the phone only.';}
function audioApply(){audio.muted=audioMode.value==='phone';$('audioHint').textContent=audioHintFor(audioMode.value);if(!audio.muted)audio.play().catch(()=>{$('audioHint').textContent+=' Click the desktop to allow sound here.';});}
/* The choice here is sent to the phone, which mutes its own speaker in "Computer" mode. */
audioMode.onchange=()=>{audioPicked=true;audioApply();if(desktopStarted)send({t:'audio',v:audioMode.value});};
$('volume').oninput=()=>audio.volume=Number($('volume').value)/100;
video.classList.toggle('localCursor',$('localCursor').checked);
let gen=0,remoteGen=0,queued=[],delivery=[],restartTimer;
function report(s){delivery.push(s);if(delivery.length>12)delivery.shift();}
async function acceptCandidate(p,m){if(m.gen<gen){report('Stale candidate ignored');return;}if(m.gen!==remoteGen||!p.remoteDescription){queued.push(m);report('Queued remote g'+m.gen);return;}try{await p.addIceCandidate(m.candidate);report('Accepted remote '+(m.candidate.candidate.includes('.local')?'mDNS':'ICE')+' g'+m.gen);}catch(e){report('Rejected remote: '+e.message);}}
async function offer(p,link,restart){const effective=restart?'auto':'local'; if(restart){p.setConfiguration({...p.getConfiguration(),iceServers:[{urls:'stun:stun.l.google.com:19302'}]});report('Retry with STUN fallback; USB route not guaranteed');}gen++;remoteGen=0;phoneReady=false;const g=gen;await p.setLocalDescription(await p.createOffer({iceRestart:restart}));await link.send({type:'offer',gen:g,mode:effective,description:p.localDescription.toJSON()});}
async function restartSmart(p){if(!smartLink||p!==pc||restartBusy)return;restartBusy=true;restartCount++;try{status('Restarting ICE '+restartCount+'/2');await offer(p,smartLink,true);clearTimeout(restartTimer);restartTimer=setTimeout(()=>{if(p===pc&&restartBusy){restartBusy=false;status('Restart answer timed out; disconnect and retry');}},15000);}catch(e){status('Restart failed: '+e.message);restartBusy=false;}}
$('smart').onclick=async()=>{const code=$('code').value.trim();const code6=code.replace(/\D/g,'');if(!/^\d{6}$/.test(code6)){status('Type the six digits from your phone');return;}stop('Asking your phone…');gen=remoteGen=0;queued=[];delivery=[];const e=epoch,link=smartLink=new SignalLink(report);controls();try{const verification=await link.join(code6);if(e!==epoch){link.close();return;}$('verify').textContent='Verification code: '+verification;status('Check your phone shows the same code, then press Approve there');connectWith(link,e);}catch(x){if(e===epoch)stop('Pairing failed: '+x.message);}};

/* After the phone approves (code or trusted computer): connect, then the desktop comes over WebRTC. */
function connectWith(link,e){let started=false;link.poll(async r=>{if(e!==epoch)return;if(r.approved&&!started){started=true;const p=pc=new RTCPeerConnection({iceServers:[]});p.addTransceiver('video',{direction:'recvonly'});p.addTransceiver('audio',{direction:'recvonly'});dc=p.createDataChannel('input');motion=p.createDataChannel('motion',{ordered:false,maxRetransmits:0});p.onicecandidate=x=>{if(p===pc&&x.candidate&&(!x.candidate.usernameFragment||p.localDescription?.sdp.includes('a=ice-ufrag:'+x.candidate.usernameFragment)))link.send({type:'candidate',gen,candidate:x.candidate.toJSON()}).catch(()=>{});};p.onicecandidateerror=x=>report('ICE server error '+x.errorCode);p.ontrack=x=>{if(e===epoch){if(!rtcStream)rtcStream=new MediaStream();if(!rtcStream.getTracks().includes(x.track))rtcStream.addTrack(x.track);if(!hw.shown){if(video.srcObject!==rtcStream)video.srcObject=rtcStream;}else showHardware();video.play().catch(()=>{});}};p.ondatachannel=x=>{if(x.channel.label==='h264')videoChannel(x.channel,e);else x.channel.close();};p.onconnectionstatechange=()=>update(p);p.oniceconnectionstatechange=()=>update(p);dc.onmessage=m=>{if(e!==epoch)return;try{const x=JSON.parse(m.data);if(x.t==='phone-ready'){phoneReady=true;send(hello());}if(x.t==='trust')remember(x);if(x.t==='audio-mode'){if(['phone','both','pc'].includes(x.v)&&audioMode.value!==x.v){audioMode.value=x.v;audioApply();}}if(x.t==='audio-note'&&typeof x.text==='string')$('audioHint').textContent=x.text.slice(0,200);if(x.t==='desktop-started'){desktopStarted=true;if(audioPicked)send({t:'audio',v:audioMode.value});if($('localCursor').checked&&video.matches(':hover'))send({t:'cursor-local'});if(video.videoWidth)panel(true);}}catch{}};phase='connecting';await offer(p,link,false);timer=setInterval(()=>{diagnostics(p,e);if(p.connectionState==='connected'&&dc?.readyState==='open'&&phoneReady)send(hello());},2000);}for(const m of r.messages){if(m.type==='answer'){if(m.gen!==gen||pc.signalingState!=='have-local-offer'){report('Stale/duplicate answer ignored');continue;}await pc.setRemoteDescription(m.description);remoteGen=gen;restartBusy=false;clearTimeout(restartTimer);report('Answer applied g'+gen);const q=queued;queued=[];for(const c of q)await acceptCandidate(pc,c);update(pc);}else if(m.type==='candidate')await acceptCandidate(pc,m);}});}

/* ---------- This computer, and the phones that trust it ---------- */
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
function computerId(){let id='';try{id=localStorage.getItem('mx-computer')||'';}catch{}if(!/^[0-9a-f]{32}$/.test(id)){id=hex(crypto.getRandomValues(new Uint8Array(16)));try{localStorage.setItem('mx-computer',id);}catch{}}return id;}
function computerName(){const u=navigator.userAgent,os=/Windows/.test(u)?'Windows':/Mac OS X/.test(u)?'Mac':/CrOS/.test(u)?'Chromebook':/Linux/.test(u)?'Linux':'computer',b=/Edg\//.test(u)?'Edge':/OPR\//.test(u)?'Opera':/Firefox\//.test(u)?'Firefox':/Chrome\//.test(u)?'Chrome':/Safari\//.test(u)?'Safari':'Browser';return b+' on '+os;}
const canH264=typeof VideoDecoder==='function'&&window.isSecureContext;
function hello(){return {t:'browser-ready',computer:computerId(),name:computerName(),codecs:canH264?['h264']:[]};}
function phones(){try{const v=JSON.parse(localStorage.getItem('mx-phones')||'[]');return Array.isArray(v)?v.filter(p=>/^[0-9a-f]{64}$/.test(p.room)&&/^[0-9a-f]{64}$/.test(p.secret)):[];}catch{return [];}}
function savePhones(list){try{localStorage.setItem('mx-phones',JSON.stringify(list));}catch{}drawPhones();}
/* The phone sent its trust over the encrypted channel: remember it for next time. */
function remember(x){if(!/^[0-9a-f]{64}$/.test(x.room||'')||!/^[0-9a-f]{64}$/.test(x.secret||'')||x.computer!==computerId())return;
 savePhones([...phones().filter(p=>p.room!==x.room),{room:x.room,secret:x.secret,name:String(x.name||'Phone').slice(0,60),added:Date.now()}]);
 report('This computer is remembered by '+(x.name||'the phone'));}
function drawPhones(){const box=$('phones');if(!box)return;const list=phones();box.replaceChildren();box.hidden=!list.length;if(!list.length)return;
 const h=document.createElement('p');h.className='phonesTitle';h.textContent='Your phones — no code needed. Open Web Connect on the phone, then press Connect.';box.append(h);
 for(const ph of list){const row=document.createElement('div');row.className='phoneRow';
  const go=document.createElement('button');go.className='primary';go.textContent='Connect to '+ph.name;go.onclick=()=>connectTrusted(ph);
  const forget=document.createElement('button');forget.className='forget';forget.textContent='Forget';forget.title='Forget this phone';forget.onclick=()=>{if(confirm('Forget '+ph.name+'? You will need a code to connect again.'))savePhones(phones().filter(p=>p.room!==ph.room));};
  row.append(go,forget);box.append(row);}
 const or=document.createElement('p');or.className='phonesOr';or.textContent='New phone? Use a code:';box.append(or);}
async function proofFor(secret,challenge){const key=await crypto.subtle.importKey('raw',new Uint8Array(secret.match(/../g).map(x=>parseInt(x,16))),{name:'HMAC',hash:'SHA-256'},false,['sign']);return hex(await crypto.subtle.sign('HMAC',key,new TextEncoder().encode(challenge)));}
async function connectTrusted(ph){stop('Connecting to '+ph.name+'…');gen=remoteGen=0;queued=[];delivery=[];
 const e=epoch,link=smartLink=new SignalLink(report);controls();
 try{const challenge=await link.knock(ph.room,computerId());if(e!==epoch){link.close();return;}
  await link.api('prove',{proof:await proofFor(ph.secret,challenge)});if(e!==epoch){link.close();return;}
  $('verify').textContent='';status('Connecting to '+ph.name+'…');connectWith(link,e);}
 catch(x){if(e!==epoch)return;stop(/not waiting/i.test(x.message)?'Open MirrorExpand › Web Connect on '+ph.name+' first, then press Connect again.':/busy/i.test(x.message)?ph.name+' is connected to another computer.':'Couldn’t connect: '+x.message);}}
drawPhones();

/* ---------- Hardware video: the phone's H.264, decoded by this computer (WebCodecs) ---------- */
let rtcStream=null;
const hw={dec:null,canvas:null,ctx:null,config:null,parts:null,needKey:true,shown:false,ts:0,decoded:0,errors:0,codec:''};
function videoReset(){try{hw.dec?.close();}catch{}Object.assign(hw,{dec:null,canvas:null,ctx:null,config:null,parts:null,needKey:true,shown:false,ts:0,decoded:0,errors:0,codec:''});}
function askKey(){send({t:'keyframe'});}
function videoChannel(ch,e){ch.binaryType='arraybuffer';
 ch.onmessage=m=>{if(e!==epoch)return;if(typeof m.data==='string'){try{const x=JSON.parse(m.data);if(x.t==='config')configureVideo(x);}catch{}return;}videoPiece(m.data);};
 ch.onclose=()=>{if(e!==epoch)return;if(hw.shown&&rtcStream){video.srcObject=rtcStream;video.play().catch(()=>{});}videoReset();};}
async function configureVideo(x){const base={codec:String(x.codec),optimizeForLatency:true};let cfg=null;
 for(const c of [{...base,hardwareAcceleration:'prefer-hardware'},base]){try{if((await VideoDecoder.isConfigSupported(c)).supported){cfg=c;break;}}catch{}}
 if(!cfg){report('This browser can’t decode '+x.codec);send({t:'video-fallback'});return;}
 try{hw.dec?.close();}catch{}
 if(!hw.canvas){hw.canvas=document.createElement('canvas');hw.ctx=hw.canvas.getContext('2d',{alpha:false,desynchronized:true});}
 hw.canvas.width=x.w;hw.canvas.height=x.h;hw.config=cfg;hw.codec=cfg.codec;
 hw.dec=new VideoDecoder({output:f=>{hw.ctx.drawImage(f,0,0,hw.canvas.width,hw.canvas.height);f.close();hw.decoded++;lastFrameAt=Date.now();if(!hw.shown)showHardware();},
  error:err=>{report('Decoder: '+err.message);hw.errors++;if(hw.errors>5){send({t:'video-fallback'});return;}try{hw.dec=null;configureVideo({codec:hw.codec,w:hw.canvas.width,h:hw.canvas.height});}catch{}hw.needKey=true;askKey();}});
 hw.dec.configure(cfg);hw.needKey=true;askKey();}
function videoPiece(buf){if(buf.byteLength<10)return;const v=new DataView(buf),id=v.getUint32(0),i=v.getUint16(4),n=v.getUint16(6),key=v.getUint8(8)&1;
 if(n===1)return videoFrame(new Uint8Array(buf,9),key);
 if(!hw.parts||hw.parts.id!==id)hw.parts={id,n,key,got:0,size:0,list:new Array(n)};
 if(!hw.parts.list[i]){hw.parts.list[i]=new Uint8Array(buf,9);hw.parts.got++;hw.parts.size+=buf.byteLength-9;}
 if(hw.parts.got<hw.parts.n)return;const all=new Uint8Array(hw.parts.size);let at=0;for(const p of hw.parts.list){all.set(p,at);at+=p.length;}
 const k=hw.parts.key;hw.parts=null;videoFrame(all,k);}
function videoFrame(data,key){const d=hw.dec;if(!d||d.state!=='configured')return;
 if(hw.needKey&&!key)return;
 if(!key&&d.decodeQueueSize>4){hw.needKey=true;askKey();return;}   // falling behind: skip to the next key frame
 hw.needKey=false;hw.ts+=16667;
 try{d.decode(new EncodedVideoChunk({type:key?'key':'delta',timestamp:hw.ts,data}));}catch(err){report('Decode: '+err.message);hw.needKey=true;askKey();}}
/* The decoded picture goes into the same video element (with the phone's sound), so mouse, keyboard and fullscreen work as before. */
function showHardware(){if(!hw.canvas)return;hw.shown=true;const t=hw.canvas.captureStream(60).getVideoTracks()[0];
 video.srcObject=new MediaStream([t,...(rtcStream?rtcStream.getAudioTracks():[])]);video.play().catch(()=>{});report('Hardware video: '+hw.codec);}

/* ---------- Touch screens (tablets): tap = click, drag = drag, hold = right-click,
   two-finger swipe = scroll, two-finger tap = right-click, ⌨ = the tablet's own keyboard ---------- */
const touches=new Map();let tap=null,holdTimer=0,two=null;
function touchMid(){const a=[...touches.values()];return {x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2};}
function touchDown(e){e.preventDefault();try{video.setPointerCapture(e.pointerId);}catch{}touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(touches.size===1){const p=point(e);if(!p)return;tap={p,x:e.clientX,y:e.clientY,drag:false,done:false};send({t:'move',...p});
  clearTimeout(holdTimer);holdTimer=setTimeout(()=>{if(tap&&!tap.drag&&!tap.done){tap.done=true;send({t:'right',...tap.p});navigator.vibrate?.(15);}},550);}
 else if(touches.size===2){clearTimeout(holdTimer);if(tap?.drag)send({t:'up',...tap.p});tap=null;const m=touchMid();two={x:m.x,y:m.y,ax:0,ay:0,moved:false,at:performance.now(),last:0};}}
function touchMove(e){if(!touches.has(e.pointerId))return;touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(two&&touches.size>=2){const m=touchMid();two.ax+=m.x-two.x;two.ay+=m.y-two.y;two.x=m.x;two.y=m.y;
  if(Math.abs(two.ax)+Math.abs(two.ay)>6)two.moved=true;const now=performance.now();
  if(two.moved&&now-two.last>30&&(Math.abs(two.ax)>1||Math.abs(two.ay)>1)){const p=point({clientX:m.x,clientY:m.y});if(p)send({t:'wheel',...p,dx:two.ax/60,dy:two.ay/60});two.ax=two.ay=0;two.last=now;}
  return;}
 if(!tap||tap.done)return;const p=point(e);if(!p)return;
 if(!tap.drag&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>10){tap.drag=true;clearTimeout(holdTimer);send({t:'down',...tap.p});}
 if(tap.drag){tap.p=p;if(performance.now()-lastMove>16){send({t:'move',...p});lastMove=performance.now();}}}
function touchUp(e){touches.delete(e.pointerId);
 if(two){if(!touches.size){if(!two.moved&&performance.now()-two.at<400){const p=point(e);if(p)send({t:'right',...p});}two=null;}return;}
 clearTimeout(holdTimer);if(!tap)return;const p=point(e)||tap.p;if(!tap.done)send({t:tap.drag?'up':'click',...p});tap=null;}
function touchCancel(e){touches.delete(e.pointerId);clearTimeout(holdTimer);if(tap?.drag)send({t:'release'});tap=null;if(!touches.size)two=null;}

const kbd=$('kbd'),kbin=$('kbin');
const touchScreen=matchMedia('(pointer: coarse)').matches||navigator.maxTouchPoints>0;
kbd.hidden=!touchScreen;
function kbReset(){kbin.value=' ';try{kbin.setSelectionRange(1,1);}catch{}}
kbd.onpointerdown=e=>e.preventDefault();
kbd.onclick=()=>{if(document.activeElement===kbin){kbin.blur();return;}kbin.style.pointerEvents='auto';kbReset();kbin.focus({preventScroll:true});kbin.style.pointerEvents='none';};
kbin.addEventListener('focus',()=>kbd.classList.add('on'));
kbin.addEventListener('blur',()=>kbd.classList.remove('on'));
/* Phone and tablet keyboards don't send normal key presses, so typing is read from what the keyboard inserts. */
kbin.addEventListener('beforeinput',e=>{const t=e.inputType;
 if(t==='insertCompositionText')return;   // a word still being written (predictive keyboards): sent when finished
 e.preventDefault();
 if((t==='insertText'||t==='insertReplacementText')&&e.data)send({t:'text',v:e.data});
 else if(t==='insertLineBreak'||t==='insertParagraph')send({t:'key',code:66});
 else if(t==='deleteContentBackward')send({t:'key',code:67});
 else if(t==='deleteContentForward')send({t:'key',code:112});
 kbReset();});
kbin.addEventListener('compositionend',e=>{if(e.data)send({t:'text',v:e.data});setTimeout(kbReset,0);});
kbin.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();send({t:'key',code:66});return;}if(keys[e.key]&&e.key!=='Backspace'&&e.key!=='Delete'){e.preventDefault();send({t:'key',code:keys[e.key]});}});
