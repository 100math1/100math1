/* 앱 공통 부품 v1 (12-23 본부) — 학생 앱·학부모 앱이 같이 씀. 이름·색·문구는 window.BZCFG(app_config.js)에서만.
   BZUI.tabs   : 카톡처럼 아래 탭 줄(오늘 · 대화 · 기록)
   BZUI.toast  : 아래 알림 한 줄
   BZUI.chat   : 대화 탭 = 방 목록(쌤이랑 1:1 + 단톡방들) → 방 화면. 1:1 = rpc fam_chat / fam_chat_send 그대로.
                 단톡방(반·팀·학교·학부모별)은 DB 표가 아직 없음 → 자리만(설계 = 설계서 「단톡방」, 형 확인 뒤 만듦)
   BZUI.esc/hm/md : 글자 안전 처리 · 시:분 · 월/일 */
(function(){try{
 if(!window.BZAPP||window.BZUI)return;
 var C=window.BZCFG||{brand:{},text:{},features:{}},B=C.brand||{},T=C.text||{},NV=B.color||'#1e3a5f',AC=B.accent||'#ffd166',OK=B.ok||'#1f9d55',FN=B.font||'sans-serif';
 var esc=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
 var hm=function(iso){try{var d=new Date(iso);if(isNaN(d))return '';return ('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);}catch(e){return '';}};
 var md=function(iso){try{var d=new Date(iso);if(isNaN(d))return '';return (d.getMonth()+1)+'/'+d.getDate();}catch(e){return '';}};
 var st=document.createElement('style');
 st.textContent=
  '.bzu,.bzu *{font-family:var(--bzF);box-sizing:border-box}body.bztab #out{zoom:var(--bzZ,1)}'+'.bzs-g{background:#fff;border-radius:22px;padding:16px;margin:0 0 12px;box-shadow:0 2px 12px rgba(30,58,95,.07)}.bzs-l{font-size:17px;color:var(--bzN);margin:0 0 10px}.bzs-c{display:flex;flex-wrap:wrap;gap:8px}'+'.bzs-c button{border:1.5px solid #dbe2ee;background:#fff;border-radius:14px;padding:10px 14px;font-size:16px;color:#1c2033;display:flex;align-items:center;gap:6px}.bzs-c button.on{border-color:var(--bzN);box-shadow:0 0 0 2px var(--bzN) inset;color:var(--bzN)}'+'.bzs-c button i{width:16px;height:16px;border-radius:50%;display:inline-block}.bzs-c button i+i{margin-left:-10px;border:2px solid #fff}'+'.bzs-pv{background:var(--bzN);color:#fff;border-radius:20px;padding:16px;margin:0 0 8px}.bzs-pv b{display:block;font-weight:400;font-size:13px;opacity:.75}.bzs-pv span{font-size:19px}.bzs-pv:after{content:"";display:block;height:6px;width:40%;border-radius:4px;background:var(--bzA);margin-top:10px}.bzs-n{text-align:center;font-size:13px;color:#9aa3b5}'+
  'body.bztab{padding-bottom:calc(78px + env(safe-area-inset-bottom))!important}body.bztab #chFab,body.bztab #alFab{display:none!important}'+
  '#bzTabs{position:fixed;left:0;right:0;bottom:0;z-index:9980;display:flex;background:rgba(255,255,255,.96);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-top:1px solid #e6e9f0;padding:6px 6px calc(6px + env(safe-area-inset-bottom))}'+
  '#bzTabs button{flex:1;border:0;background:none;font-family:var(--bzF);font-size:13.5px;color:#9aa3b5;padding:4px 0;display:flex;flex-direction:column;align-items:center;gap:1px;position:relative}'+
  '#bzTabs button .i{font-size:24px;filter:grayscale(1);opacity:.6;transition:all .2s}#bzTabs button.on{color:var(--bzN)}#bzTabs button.on .i{filter:none;opacity:1;transform:translateY(-2px)}'+
  '#bzTabs button .bd{position:absolute;top:0;left:56%;background:var(--bzA);color:var(--bzN);border-radius:10px;font-size:11px;padding:0 6px;line-height:17px}'+
  '#bzToast{position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom));transform:translateX(-50%) translateY(20px);opacity:0;background:rgba(28,32,51,.94);color:#fff;padding:13px 20px;border-radius:16px;font-family:var(--bzF);font-size:16.5px;z-index:9999;max-width:88%;text-align:center;transition:all .25s;pointer-events:none}#bzToast.on{opacity:1;transform:translateX(-50%)}'+
  '.bzu-in{animation:bzIn .26s ease-out}@keyframes bzIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}.bzu-sl{animation:bzSl .24s ease-out}@keyframes bzSl{from{opacity:0;transform:translateX(24px)}to{opacity:1;transform:none}}'+
  '.bzu-h{display:flex;align-items:center;gap:8px;margin:0 0 12px}.bzu-h h2{margin:0;font-size:24px;color:var(--bzN);font-weight:400}.bzu-h .bk{border:0;background:#eef3fb;color:var(--bzN);border-radius:14px;padding:8px 12px;font-family:var(--bzF);font-size:15px}'+
  /* 방 목록 */
  '.bzr{display:flex;align-items:center;gap:12px;width:100%;border:0;background:#fff;border-radius:20px;padding:13px 14px;margin:0 0 9px;text-align:left;font-family:var(--bzF);box-shadow:0 2px 8px rgba(30,58,95,.06)}'+
  '.bzr .av{width:52px;height:52px;border-radius:18px;display:flex;align-items:center;justify-content:center;font-size:26px;flex:none}.bzr .tx{flex:1;min-width:0}.bzr b{display:block;font-size:18px;color:#1c2033;font-weight:400}'+
  '.bzr small{display:block;font-size:14px;color:#6b7280;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.bzr .rt{text-align:right;flex:none;font-size:12px;color:#9aa3b5}.bzr .rt i{display:inline-block;margin-top:4px;background:var(--bzA);color:var(--bzN);border-radius:10px;font-style:normal;font-size:12px;padding:1px 7px}'+
  '.bzr.soon{opacity:.6}.bzr.soon .rt{background:#eef1f7;border-radius:10px;padding:3px 8px;color:#6b7280}.bzr-sec{font-size:14px;color:#6b7280;margin:14px 4px 8px}'+
  /* 방 화면 */
  '.bzc{display:flex;flex-direction:column;height:calc(100vh - 215px);height:calc(100dvh - 215px - env(safe-area-inset-bottom))}'+
  '.bzc-list{flex:1;overflow-y:auto;padding:6px 2px 10px;-webkit-overflow-scrolling:touch}'+
  '.bzc-day{text-align:center;margin:10px 0 6px}.bzc-day span{background:#e6eaf2;color:#6b7280;font-size:12.5px;border-radius:10px;padding:3px 10px}'+
  '.bzc-who{font-size:13px;color:#6b7280;margin:8px 0 3px 4px}.bzc-row{display:flex;align-items:flex-end;gap:5px;margin:3px 0}.bzc-row.me{flex-direction:row-reverse}'+
  '.bzc-b{max-width:74%;padding:10px 13px;border-radius:18px;font-size:16px;line-height:1.5;white-space:pre-wrap;word-break:break-word}.bzc-row.you .bzc-b{background:#fff;color:#1c2033;border-top-left-radius:6px;box-shadow:0 1px 3px rgba(0,0,0,.06)}.bzc-row.me .bzc-b{background:var(--bzN);color:#fff;border-top-right-radius:6px}'+
  '.bzc-t{font-size:11px;color:#9aa3b5;white-space:nowrap;text-align:right}.bzc-empty{text-align:center;color:#8a90a0;margin-top:50px;font-size:16px;line-height:1.7;white-space:pre-line}'+
  '.bzc-in{display:flex;gap:8px;flex:none;background:#fff;border-radius:22px;padding:6px 6px 6px 14px;box-shadow:0 2px 10px rgba(30,58,95,.1)}.bzc-in textarea{flex:1;border:0;resize:none;font-family:var(--bzF);font-size:16px;line-height:1.4;max-height:96px;padding:8px 0;outline:0;background:none}'+
  '.bzc-in button{border:0;background:var(--bzN);color:#fff;border-radius:18px;width:48px;font-size:20px}.bzc-in button:disabled{opacity:.4}'+
  '.bzc-soon{text-align:center;background:#fff;border-radius:22px;padding:34px 18px;color:#6b7280;font-size:16px;line-height:1.7;box-shadow:0 2px 10px rgba(30,58,95,.06)}.bzc-soon .e{font-size:52px;margin-bottom:6px}';
 document.head.appendChild(st);
 /* ---------- 보이는 모양(색·글씨체·글자 크기) — 학원 기본(BZCFG.brand) 위에 이 폰에서 고른 값 ---------- */
 var PK='bzu_prefs',P={};try{P=JSON.parse(localStorage.getItem(PK)||'{}')||{};}catch(e){P={};}
 var FONTS=C.fonts||[{k:'jua',n:'주아',css:FN}],THEMES=C.themes||[{k:'base',n:'기본',color:NV,accent:AC}],SIZES=C.sizes||[{k:1,n:'보통'}];
 function pick(a,k){for(var i=0;i<a.length;i++)if(a[i].k===k)return a[i];return a[0];}
 function apply(){var f=pick(FONTS,P.font||'jua'),t=pick(THEMES,P.theme||'base'),z=+(P.size||1)||1,r=document.documentElement.style;
  if(f.url&&!document.querySelector('link[data-bzf="'+f.k+'"]')){var l=document.createElement('link');l.rel='stylesheet';l.href=f.url;l.setAttribute('data-bzf',f.k);document.head.appendChild(l);}
  r.setProperty('--bzN',(P.theme&&P.theme!=='base')?t.color:(NV||t.color));r.setProperty('--bzA',(P.theme&&P.theme!=='base')?t.accent:(AC||t.accent));r.setProperty('--bzB',(P.theme&&P.theme!=='base')?(t.blue||t.color):(B.blue||t.blue||NV));
  r.setProperty('--bzF',f.css||FN);r.setProperty('--bzZ',String(z));r.setProperty('--bzOK',OK);
  /* 12-23: 학생 기존 화면에도 — 고른 것만 덮음(기본 그대로면 아무것도 안 바꿈) */
  var X=document.getElementById('bzOld');if(!X){X=document.createElement('style');X.id='bzOld';document.head.appendChild(X);}
  X.textContent=(P.font&&P.font!=='jua'?'body,body button,body input,body textarea,body select{font-family:var(--bzF)!important}':'')+(P.theme&&P.theme!=='base'?':root{--navy:var(--bzN)!important;--yel:var(--bzA)!important}':'')+(z!==1?'#out{zoom:'+z+'}':'');}
 function setPref(k,v){P[k]=v;try{localStorage.setItem(PK,JSON.stringify(P));}catch(e){}apply();}
 apply();
 /* 설정 화면 — onBack: 돌아갈 곳 */
 function settings(el,onBack){var ch=function(k,arr,lab){return '<div class="bzs-g"><div class="bzs-l">'+lab+'</div><div class="bzs-c">'+arr.map(function(x){var on=String(P[k]==null?(k==='size'?1:arr[0].k):P[k])===String(x.k);
    return '<button data-pk="'+k+'" data-pv="'+esc(x.k)+'" class="'+(on?'on':'')+'"'+(k==='font'?' style="font-family:'+esc(x.css).replace(/"/g,"'")+'"':'')+(k==='theme'?' ><i style="background:'+x.color+'"></i><i style="background:'+x.accent+'"></i':'')+'>'+esc(x.n)+'</button>';}).join('')+'</div></div>';};
  el.innerHTML='<div class="bzu bzu-sl"><div class="bzu-h"><button class="bk">‹ 뒤로</button><h2>⚙️ 화면 설정</h2></div>'+
   '<div class="bzs">'+ch('theme',THEMES,'🎨 색')+ch('font',FONTS,'✏️ 글씨체')+ch('size',SIZES,'🔍 글자 크기')+
   '<div class="bzs-pv"><b>미리 보기</b><span>오늘도 화이팅! 숙제 100% 했어요 ✔</span></div><div class="bzs-n">고른 값은 이 폰에만 저장돼요</div></div></div>';
  el.querySelector('.bk').onclick=onBack;
  el.querySelectorAll('[data-pk]').forEach(function(b){b.onclick=function(){var k=b.getAttribute('data-pk'),v=b.getAttribute('data-pv');setPref(k,k==='size'?+v:v);settings(el,onBack);};});}
 function toast(t){var d=document.getElementById('bzToast');if(!d){d=document.createElement('div');d.id='bzToast';document.body.appendChild(d);}d.textContent=t;d.classList.add('on');clearTimeout(d._t);d._t=setTimeout(function(){d.classList.remove('on');},2400);try{navigator.vibrate&&navigator.vibrate(25);}catch(e){}}
 /* 아래 탭 줄 */
 var TB=null;
 function tabs(defs,cur,onSel){document.body.classList.add('bztab');if(!TB){TB=document.createElement('nav');TB.id='bzTabs';TB.className='bzu';document.body.appendChild(TB);}
  TB.innerHTML=defs.map(function(d){return '<button data-t="'+d.k+'" class="'+(d.k===cur?'on':'')+'"><span class="i">'+d.i+'</span>'+esc(d.n)+'</button>';}).join('');
  TB.querySelectorAll('[data-t]').forEach(function(b){b.onclick=function(){var k=b.getAttribute('data-t');setTab(k);onSel(k);};});}
 function setTab(k){if(!TB)return;TB.querySelectorAll('[data-t]').forEach(function(x){x.classList.toggle('on',x.getAttribute('data-t')===k);});}
 function badge(k,v){if(!TB)return;var b=TB.querySelector('[data-t="'+k+'"]');if(!b)return;var e=b.querySelector('.bd');if(!v){if(e)e.remove();return;}if(!e){e=document.createElement('span');e.className='bd';b.appendChild(e);}e.textContent=v;}
 /* ---------- 대화 탭 ---------- o = {rpc, role:'student'|'parent', code} */
 var CT=null;
 function lastOf(d){var a=(d&&d.msgs)||[];return a.length?a[a.length-1]:null;}
 function newOf(d){var a=(d&&d.msgs)||[],n=0;for(var i=a.length-1;i>=0;i--){if(a[i].me)break;n++;}return n;}
 function rooms(el,o){clearInterval(CT);var tch=T.teacher||'쌤';
  /* 단톡방 자리 — 형 12-23: 학생 = 담당 쌤 1:1 · 반별 · 팀별 · 학교별 여러 개 / 학부모 = 학부모별 방. DB(방·멤버·메시지) 생기면 여기 목록이 채워짐 */
  var SOON=o.role==='parent'?[['👨‍👩‍👧','우리 아이 담당 '+tch+'들 방','원장·담당 '+tch+'·학부모가 한방에서']]:[['🏫','우리 반 단톡방','같은 반 친구들 · 담당 '+tch],['🏆','팀 단톡방','팀전할 때 우리 팀끼리'],['🎒','학교 단톡방','같은 학교 친구들 · 시험 대비']];
  function draw(d){var l=lastOf(d),n=newOf(d);
   var h='<div class="bzu bzu-in"><div class="bzu-h"><h2>대화</h2></div>'+
    '<button class="bzr" data-room="one"><span class="av" style="background:var(--bzN);color:#fff">💬</span><span class="tx"><b>'+esc(tch)+'이랑 1:1</b><small>'+(l?(l.me?'나: ':esc(l.who||tch)+': ')+esc(l.b):'궁금한 것·전할 말을 남겨요')+'</small></span><span class="rt">'+(l?md(l.t)+'<br>':'')+(l&&!l.me&&n?'<i>'+n+'</i>':'')+'</span></button>'+
    '<div class="bzr-sec">단톡방</div>'+SOON.map(function(s){return '<button class="bzr soon" data-room="soon"><span class="av" style="background:#eef1f7">'+s[0]+'</span><span class="tx"><b>'+esc(s[1])+'</b><small>'+esc(s[2])+'</small></span><span class="rt">곧 열려요</span></button>';}).join('')+'</div>';
   el.innerHTML=h;el.querySelectorAll('[data-room]').forEach(function(b){b.onclick=function(){if(b.getAttribute('data-room')==='one')room(el,o);else toast(T.groupSoon||'곧 열려요');};});}
  draw(null);o.rpc('fam_chat',{p_role:o.role,p_code:o.code}).then(function(r){if(r&&r.data&&document.body.contains(el)&&el.querySelector('[data-room]'))draw(r.data);},function(){});}
 function room(el,o){clearInterval(CT);var last='';
  el.innerHTML='<div class="bzu bzu-sl"><div class="bzu-h"><button class="bk">‹ 대화</button><h2 style="font-size:20px">'+esc(T.teacher||'쌤')+'이랑 1:1</h2></div><div class="bzc"><div class="bzc-list"></div><div class="bzc-in"><textarea rows="1" placeholder="메시지 쓰기"></textarea><button disabled>➤</button></div></div></div>';
  var L=el.querySelector('.bzc-list'),I=el.querySelector('textarea'),S=el.querySelector('.bzc-in button');
  el.querySelector('.bk').onclick=function(){rooms(el,o);};
  function draw(d){var h='',pd='',pw='';(d.msgs||[]).forEach(function(m){var dd=md(m.t);if(dd!==pd){h+='<div class="bzc-day"><span>'+dd+'</span></div>';pd=dd;pw='';}
    if(!m.me&&m.who!==pw)h+='<div class="bzc-who">'+esc(m.who)+'</div>';pw=m.me?'':m.who;
    h+='<div class="bzc-row '+(m.me?'me':'you')+'"><div class="bzc-b">'+esc(m.b)+'</div><div class="bzc-t">'+(m.me&&m.rd?'읽음<br>':'')+hm(m.t)+'</div></div>';});
   if(!h)h='<div class="bzc-empty">'+esc(T.chatEmpty||'')+'</div>';if(h!==last){var bot=!last||L.scrollHeight-L.scrollTop-L.clientHeight<60;L.innerHTML=h;last=h;if(bot)L.scrollTop=L.scrollHeight;}}
  function load(){o.rpc('fam_chat',{p_role:o.role,p_code:o.code}).then(function(r){if(r&&r.data)draw(r.data);},function(){});}
  I.oninput=function(){S.disabled=!I.value.trim();I.style.height='auto';I.style.height=Math.min(96,I.scrollHeight)+'px';};
  S.onclick=function(){var t=I.value.trim();if(!t)return;S.disabled=true;I.value='';I.style.height='auto';
   o.rpc('fam_chat_send',{p_role:o.role,p_code:o.code,p_body:t}).then(function(r){if(!(r&&r.data===true)){I.value=t;S.disabled=false;toast('안 보내졌어요 — 잠시 뒤 다시');return;}load();},function(){I.value=t;S.disabled=false;toast('인터넷이 안 돼요');});};
  load();CT=setInterval(function(){if(!document.body.contains(L)){clearInterval(CT);return;}load();},8000);}
 /* 지점 — 코드의 학생 지점을 찾아 BZCFG.branches 값을 C.cur 에 둠(없으면 brand 이름) */
 var BR=null;
 function branch(o){if(BR)return Promise.resolve(BR);return o.rpc('app_branch',{p_role:o.role,p_code:o.code}).then(function(r){var b=r&&r.data,m=(b&&C.branches&&C.branches[b.id])||{};BR={id:b&&b.id,name:m.name||(b&&b.name)||B.name||'',short:m.short||'',phone:m.phone||'',address:m.address||''};C.cur=BR;return BR;},function(){BR={name:B.name||''};return BR;});}
 /* ---------- 공통 대화 부품(쌤 앱 등 — 데이터는 부르는 쪽이 넘김) ----------
    listView(el,{title, sec:[{name, items:[{k,av,avBg,name,tag,last,t,unread,soon}]}], onOpen(k), right:html, onRight})
    roomView(el,{title, sub, load()→Promise({msgs:[{me,who,b,t,rd}]}), send(text)→Promise(bool), back(), placeholder}) */
 function listView(el,o){var h='<div class="bzu bzu-in"><div class="bzu-h"><h2>'+esc(o.title||'대화')+'</h2>'+(o.right?'<span style="margin-left:auto">'+o.right+'</span>':'')+'</div>';
  (o.sec||[]).forEach(function(S){if(S.name)h+='<div class="bzr-sec">'+esc(S.name)+'</div>';
   if(!S.items.length&&S.empty)h+='<div class="bzc-empty" style="margin:20px 0">'+esc(S.empty)+'</div>';
   S.items.forEach(function(x){h+='<button class="bzr'+(x.soon?' soon':'')+'" data-k="'+esc(x.k)+'"><span class="av" style="background:'+(x.avBg||'var(--bzN)')+';color:#fff">'+esc(x.av||'💬')+'</span><span class="tx"><b>'+esc(x.name)+(x.tag?' <span style="font-size:13px;color:#6b7280">'+esc(x.tag)+'</span>':'')+'</b><small>'+esc(x.last||'')+'</small></span><span class="rt">'+(x.soon?'곧 열려요':(x.t?md(x.t)+' '+hm(x.t)+'<br>':'')+(x.unread>0?'<i>'+x.unread+'</i>':''))+'</span></button>';});});
  el.innerHTML=h+'</div>';el.querySelectorAll('[data-k]').forEach(function(b){b.onclick=function(){if(b.classList.contains('soon')){toast(T.groupSoon||'곧 열려요');return;}o.onOpen&&o.onOpen(b.getAttribute('data-k'));};});
  if(o.onRight){var r=el.querySelector('.bzu-h span');if(r)r.onclick=o.onRight;}}
 function roomView(el,o){clearInterval(CT);var last='';
  el.innerHTML='<div class="bzu bzu-sl"><div class="bzu-h"><button class="bk">‹</button><h2 style="font-size:20px;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(o.title||'')+(o.sub?' <span style="font-size:14px;color:#6b7280">'+esc(o.sub)+'</span>':'')+'</h2></div><div class="bzc"><div class="bzc-list"></div><div class="bzc-in"><textarea rows="1" placeholder="'+esc(o.placeholder||'메시지 쓰기')+'"></textarea><button disabled>➤</button></div></div></div>';
  var L=el.querySelector('.bzc-list'),I=el.querySelector('textarea'),S=el.querySelector('.bzc-in button');
  el.querySelector('.bk').onclick=function(){clearInterval(CT);o.back&&o.back();};
  function draw(d){var h='',pd='',pw='';(d.msgs||[]).forEach(function(m){var dd=md(m.t);if(dd!==pd){h+='<div class="bzc-day"><span>'+dd+'</span></div>';pd=dd;pw='';}
    if(!m.me&&m.who!==pw)h+='<div class="bzc-who">'+esc(m.who)+'</div>';pw=m.me?'':m.who;
    h+='<div class="bzc-row '+(m.me?'me':'you')+'"><div class="bzc-b">'+esc(m.b)+'</div><div class="bzc-t">'+(m.me&&m.rd?'읽음<br>':'')+hm(m.t)+'</div></div>';});
   if(!h)h='<div class="bzc-empty">'+esc(o.empty||'아직 대화가 없어요\n먼저 말을 걸어 보세요')+'</div>';if(h!==last){var bot=!last||L.scrollHeight-L.scrollTop-L.clientHeight<60;L.innerHTML=h;last=h;if(bot)L.scrollTop=L.scrollHeight;}}
  function load(){o.load().then(function(d){if(d)draw(d);},function(){});}
  I.oninput=function(){S.disabled=!I.value.trim();I.style.height='auto';I.style.height=Math.min(96,I.scrollHeight)+'px';};
  S.onclick=function(){var t=I.value.trim();if(!t)return;S.disabled=true;I.value='';I.style.height='auto';
   o.send(t).then(function(ok){if(!ok){I.value=t;S.disabled=false;toast('안 보내졌어요 — 잠시 뒤 다시');return;}load();},function(){I.value=t;S.disabled=false;toast('인터넷이 안 돼요');});};
  /* 12-28 비서 형 「아이폰 단톡방에서 글 쓰려니 화면이 밀려 보내기 버튼이 가려지고 빈칸이 생김·떨림」 → 대화방을 화면 위에 고정된 한 장(카톡처럼)으로: 보이는 화면(자판 위)에 딱 맞춰 위=제목, 가운데=대화, 아래=입력줄 · 페이지 스크롤을 안 건드려 떨림 없음 */
  var W=el.querySelector('.bzu'),C2=el.querySelector('.bzc'),VV=window.visualViewport,bg='#fbf7f1';try{var cb=getComputedStyle(document.body).backgroundColor;if(cb&&cb!=='rgba(0, 0, 0, 0)')bg=cb;}catch(e){}
  W.style.cssText='position:fixed;left:0;right:0;top:0;z-index:9000;display:flex;flex-direction:column;box-sizing:border-box;padding:8px 12px calc(8px + env(safe-area-inset-bottom));background:'+bg;C2.style.cssText='flex:1;min-height:0;height:auto;display:flex;flex-direction:column';
  document.documentElement.style.overflow='hidden';document.body.style.overflow='hidden';
  var fit=function(){if(!document.body.contains(W)){if(VV){VV.removeEventListener('resize',fit);VV.removeEventListener('scroll',fit);}document.documentElement.style.overflow='';document.body.style.overflow='';return;}var t=VV?VV.offsetTop:0,h=VV?VV.height:window.innerHeight,kb=VV&&VV.height<window.innerHeight*0.85,tb=document.querySelector('.top'),e2=t;if(tb){var rb=tb.getBoundingClientRect().bottom;if(rb>e2)e2=rb;}W.style.top=Math.round(e2)+'px';W.style.height=Math.round(t+h-e2)+'px';/* 앱 윗줄(🏠 홈) 바로 아래부터 */W.style.paddingBottom=kb?'6px':'calc(8px + env(safe-area-inset-bottom))';if(kb)L.scrollTop=L.scrollHeight;};
  if(VV){VV.addEventListener('resize',fit);VV.addEventListener('scroll',fit);}window.addEventListener('resize',fit);fit();I.addEventListener('focus',function(){setTimeout(fit,50);setTimeout(fit,300);});
  var bk0=el.querySelector('.bk').onclick;el.querySelector('.bk').onclick=function(){document.documentElement.style.overflow='';document.body.style.overflow='';bk0&&bk0();};
  load();CT=setInterval(function(){if(!document.body.contains(L)){clearInterval(CT);return;}load();},8000);}
 function chat(el,o,direct){if(direct)room(el,o);else rooms(el,o);}
 window.BZUI={cfg:C,esc:esc,hm:hm,md:md,toast:toast,listView:listView,roomView:roomView,settings:settings,branch:branch,tabs:tabs,setTab:setTab,badge:badge,chat:chat};
}catch(e){}})();
