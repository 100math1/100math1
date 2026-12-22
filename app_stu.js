/* 학생 앱 v1 (12-23 본부) — 형 「QR 등원보다 예전 아이콘 출결이 더 좋더라」 · 「채널 입력은 그대로 살리고 새로운 걸 · 하이브리드」
   · 「채널보다 진화된 방식 · 채팅도 · 퀄리티 높게」 · 「카톡처럼 아래 탭」 · 「팔 수 있게」 · 「학원(지점)별로」
   ⭐ window.BZAPP(홈 화면 앱 또는 &app=1) + 학생 코드일 때만. 카톡 채널·웹 화면은 그대로(📂 전체 메뉴로 언제든 옛 화면).
   아래 탭 3개: 오늘(아이콘 등원 → 목표 → 숙제% → 채점 → 오답 → 하원) · 대화(쌤 1:1 + 단톡방 자리) · 기록(출결·숙제·테스트)
   저장 = 웹과 같은 rpc stu_submit(같은 칸: arr{late,at} · hwc[{book,range,pct}] · at_start) → 데일리·학부모 알림이 웹과 똑같이.
   목표·채점·오답·하원·시험지는 웹에 있던 화면(hmGo/gGo) 그대로. 학원 이름·색·문구 = BZCFG(app_config.js) — 여기엔 학원 이름을 박지 않음. */
(function(){try{
 if(!window.BZAPP||!window.BZUI)return;
 var U=window.BZUI,C=U.cfg,B=C.brand||{},E=U.esc,hm=U.hm,md=U.md,toast=U.toast,NV=B.color||'#1e3a5f',AC=B.accent||'#f2b21b',BL=B.blue||'#2f5a8f',FN=B.font||'sans-serif';
 var ANI=['🐶','🐱','🐰','🐻','🐼','🐨','🦊','🐯','🦁','🐮','🐷','🐸','🐵','🐹','🐭','🐧','🐤','🦄','🐺','🐴'];
 var COL=['#FFD6E0','#CDE7FF','#C8F0DC','#FFF1B8','#E3D7FF','#FFE0C2','#D4F4F7','#F0E6D8'];
 function hs(s){var h=2166136261;s=String(s);for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h;}
 var H=function(){return window.__BZH;},V=function(){var h=H();return h?h.g():{};};
 var rpc=function(n,a){return H().prpc(n,a);};
 var st=document.createElement('style');
 st.textContent='.as{display:flex;flex-direction:column;flex:none}'+
  '@keyframes asPop{0%{transform:scale(1)}40%{transform:scale(1.16)}100%{transform:scale(1)}}@keyframes asPulse{0%{box-shadow:0 0 0 0 rgba(30,58,95,.30)}70%{box-shadow:0 0 0 20px rgba(30,58,95,0)}100%{box-shadow:0 0 0 0 rgba(30,58,95,0)}}'+
  '@keyframes asChk{from{transform:scale(0) rotate(-30deg);opacity:0}to{transform:scale(1);opacity:1}}@keyframes asSk{0%{background-position:-200px 0}100%{background-position:200px 0}}'+
  '.as button{-webkit-tap-highlight-color:transparent;cursor:pointer;transition:transform .12s,box-shadow .2s}.as button:active{transform:scale(.97)}'+
  '.as-hero{position:relative;overflow:hidden;background:linear-gradient(135deg,var(--bzN) 0%,var(--bzB) 130%);color:#fff;border-radius:26px;padding:18px 18px 16px;margin:0 0 14px;box-shadow:0 8px 24px rgba(30,58,95,.25)}'+
  '.as-hero:after{content:"";position:absolute;right:-40px;top:-40px;width:150px;height:150px;border-radius:50%;background:rgba(255,255,255,.07)}'+
  '.as-hero .br{font-size:13px;opacity:.7}.as-hero .hi{font-size:23px;margin-top:2px}.as-hero .dt{font-size:14px;opacity:.75;margin-top:2px}'+
  '.as-bar{height:10px;border-radius:6px;background:rgba(255,255,255,.2);margin-top:14px;overflow:hidden}.as-bar i{display:block;height:100%;border-radius:6px;background:var(--bzA);transition:width .7s cubic-bezier(.2,.8,.2,1)}'+
  '.as-hero .pg{display:flex;justify-content:space-between;font-size:13.5px;margin-top:6px;opacity:.9}'+
  '.as-ic{position:relative;border:0;background:#fff;border-radius:28px;box-shadow:0 8px 24px rgba(30,58,95,.12);width:100%;padding:24px 14px 20px;text-align:center;margin:0 0 14px;font-family:var(--bzF);color:var(--bzN)}'+
  '.as-ic .em{font-size:90px;width:156px;height:156px;line-height:156px;border-radius:50%;margin:0 auto 12px;animation:asPulse 2.2s infinite}'+
  '.as-ic.done .em{animation:asPop .5s ease}.as-ic .ck{position:absolute;top:22px;left:50%;margin-left:44px;width:48px;height:48px;border-radius:50%;background:#1f9d55;color:#fff;font-size:28px;line-height:48px;animation:asChk .4s ease .1s both;box-shadow:0 4px 10px rgba(31,157,85,.4)}'+
  '.as-ic b{display:block;font-size:26px}.as-ic small{display:block;font-size:15px;color:#6b7280;margin-top:8px;line-height:1.55}'+
  '.as-mini{display:flex;align-items:center;gap:12px;background:#fff;border-radius:22px;padding:12px 14px;margin:0 0 12px;box-shadow:0 2px 12px rgba(30,58,95,.07)}.as-mini .em{font-size:34px;width:56px;height:56px;line-height:56px;text-align:center;border-radius:50%;flex:none}'+
  '.as-mini b{display:block;font-size:19px;color:var(--bzN);font-weight:400}.as-mini small{display:block;font-size:13.5px;color:#6b7280}'+
  '.as-late{display:flex;flex-wrap:wrap;gap:5px;margin:7px 0 0}.as-late button{border:1.5px solid #dbe2ee;background:#fff;border-radius:11px;padding:5px 9px;font-family:var(--bzF);font-size:13.5px;color:#5b6380}.as-late button.on{background:var(--bzN);color:#fff;border-color:var(--bzN)}'+
  '.as-now{display:flex;align-items:center;gap:14px;width:100%;border:0;border-radius:24px;padding:20px 18px;text-align:left;background:#fff;color:#1c2033;border:2.5px solid var(--bzA);box-shadow:0 8px 22px rgba(242,178,27,.28);margin:0 0 14px;font-family:var(--bzF)}'+
  '.as-now .i{font-size:36px;width:60px;height:60px;line-height:60px;text-align:center;background:var(--bzA);border-radius:20px;flex:none}.as-now .k{display:inline-block;font-size:12.5px;color:#fff;background:var(--bzN);border-radius:8px;padding:1px 7px;margin-bottom:3px}.as-now b{display:block;font-size:23px;font-weight:400}.as-now b{color:var(--bzN)}.as-now small{display:block;font-size:14px;color:#6b7280;margin-top:2px}.as-now .go{margin-left:auto;font-size:30px;color:var(--bzA)}'+
  '.as-sec{display:flex;align-items:center;justify-content:space-between;font-size:15px;color:#6b7280;margin:6px 4px 9px}.as-sec button{border:0;background:none;color:var(--bzN);font-family:var(--bzF);font-size:14.5px}'+
  '.as-qk{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin:0 0 14px}.as-qk button{border:0;background:#fff;border-radius:20px;padding:14px 4px 12px;font-family:var(--bzF);font-size:14.5px;color:#1c2033;box-shadow:0 2px 10px rgba(30,58,95,.07);display:flex;flex-direction:column;align-items:center;gap:6px}.as-qk .i{font-size:26px;width:46px;height:46px;line-height:46px;border-radius:16px;background:#f2f5fb}'+
  '.as-tl{position:relative}.as-tl:before{content:"";position:absolute;left:31px;top:30px;bottom:30px;width:3px;background:#e3e8f2;border-radius:2px}'+
  '.as-st{position:relative;display:flex;align-items:center;gap:12px;width:100%;border:2px solid transparent;background:#fff;border-radius:22px;padding:13px 14px 13px 10px;margin:0 0 10px;text-align:left;font-family:var(--bzF);color:#1c2033;box-shadow:0 2px 10px rgba(30,58,95,.06)}'+
  '.as-st .n{position:relative;z-index:1;width:42px;height:42px;border-radius:50%;background:#eef3fb;color:var(--bzN);display:flex;align-items:center;justify-content:center;font-size:19px;flex:none;border:3px solid #fff}'+
  '.as-st .i{font-size:27px;flex:none}.as-st b{display:block;font-size:19px;font-weight:400}.as-st small{display:block;font-size:14px;color:#6b7280;margin-top:2px}'+
  '.as-st.ok .n{background:#1f9d55;color:#fff}.as-st.ok b{color:#1f7a45}.as-st.cur{border-color:var(--bzA);box-shadow:0 8px 20px rgba(30,58,95,.16)}.as-st.cur .n{background:var(--bzA);color:#fff}'+
  '.as-st .go{margin-left:auto;font-size:24px;color:#b5bccb}.as-st.cur .go{color:var(--bzA)}'+
  '.as-hw{background:#fff;border-radius:22px;padding:16px;margin:0 0 12px;box-shadow:0 2px 12px rgba(30,58,95,.07)}.as-hw .bk{font-size:20px;color:var(--bzN)}.as-hw .rg{font-size:14.5px;color:#6b7280;margin:2px 0 12px}'+
  '.as-pc{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}.as-pc button{border:1.5px solid #dbe2ee;background:#fff;border-radius:14px;padding:13px 2px;font-family:var(--bzF);font-size:16px;color:var(--bzN)}.as-pc button.on{background:var(--bzN);color:#fff;border-color:var(--bzN)}'+
  '.as-pc button.no{grid-column:1/-1;font-size:14.5px;padding:10px;color:#6b7280}.as-pc button.no.on{background:#6b7280;border-color:#6b7280;color:#fff}'+
  '.as-save{width:100%;border:0;background:var(--bzN);color:#fff;border-radius:22px;padding:18px;font-family:var(--bzF);font-size:21px;margin:4px 0 12px;box-shadow:0 8px 20px rgba(30,58,95,.25)}.as-save:disabled{opacity:.4;box-shadow:none}'+
  '.as-fin{text-align:center;background:#fff;border-radius:26px;padding:24px;margin:0 0 14px;box-shadow:0 8px 24px rgba(30,58,95,.10)}.as-fin .e{font-size:58px;animation:asPop .6s ease}.as-fin b{display:block;font-size:23px;color:var(--bzN);margin-top:6px;font-weight:400}.as-fin small{display:block;font-size:14.5px;color:#6b7280;margin-top:4px}'+
  /* 기록 */
  '.as-card{background:#fff;border-radius:22px;padding:16px;margin:0 0 12px;box-shadow:0 2px 12px rgba(30,58,95,.07)}.as-card h3{margin:0 0 12px;font-size:18px;color:var(--bzN);font-weight:400;display:flex;align-items:center;gap:6px}.as-card h3 small{margin-left:auto;font-size:13px;color:#9aa3b5}'+
  '.as-dd{display:flex;align-items:center;gap:14px;background:linear-gradient(135deg,#fff4d6,#ffe7a8);border-radius:22px;padding:16px;margin:0 0 12px}.as-dd .n{font-size:30px;color:#7a5a00;flex:none}.as-dd b{display:block;font-size:17px;color:#5b4a1a;font-weight:400}.as-dd small{font-size:13.5px;color:#8a6a10}'+
  '.as-cal{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;text-align:center}.as-cal .w{font-size:12px;color:#9aa3b5}.as-cal .d{aspect-ratio:1;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:13px;color:#b5bccb;background:#f7f8fb}'+
  '.as-cal .d i{font-style:normal;font-size:10.5px;margin-top:1px}.as-cal .d.ok{background:#e3f4ea;color:#1e7e45}.as-cal .d.late{background:#fff4d6;color:#8a5a00}.as-cal .d.ab{background:#fde8e8;color:#c0392b}.as-cal .d.td{outline:2px solid var(--bzN)}'+
  '.as-leg{display:flex;gap:12px;justify-content:center;font-size:12.5px;color:#6b7280;margin-top:10px}.as-leg span:before{content:"";display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:4px;vertical-align:-1px;background:var(--c)}'+
  '.as-bars{display:flex;align-items:flex-end;gap:6px;height:110px;padding-top:6px}.as-bars div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;font-size:11px;color:#9aa3b5}'+
  '.as-bars i{display:block;width:100%;border-radius:8px 8px 4px 4px;background:var(--bzN);min-height:4px;transition:height .7s cubic-bezier(.2,.8,.2,1)}.as-bars em{font-style:normal;font-size:11px;color:var(--bzN);margin-bottom:3px}'+
  '.as-li{display:flex;align-items:center;gap:10px;padding:11px 0;border-top:1px solid #f0f2f7;font-size:15.5px}.as-li:first-of-type{border-top:0}.as-li .d{font-size:13px;color:#9aa3b5;width:42px;flex:none}.as-li .t{flex:1;color:#1c2033}.as-li .s{font-size:18px;color:var(--bzN)}'+
  '.as-empty{text-align:center;color:#9aa3b5;font-size:15px;padding:18px 0}'+
  '.as-sk{height:120px;border-radius:22px;margin:0 0 12px;background:linear-gradient(90deg,#eef1f6 0,#f7f8fb 50%,#eef1f6 100%);background-size:400px 100%;animation:asSk 1.2s infinite linear}'+
  '.as-hc{padding:14px 16px;margin-bottom:12px}.as-hc .hi{font-size:22px;margin-top:2px}'+'.as-hc .att{margin-top:10px;background:rgba(255,255,255,.13);border-radius:14px;padding:8px 12px;font-size:15.5px}.as-hc .att b{font-weight:400}.as-hc .as-bar{margin-top:12px;height:8px}'+'.as-in{position:relative;display:flex;flex-direction:column;align-items:center;width:100%;border:0;border-radius:26px;padding:22px 14px 18px;margin:0 0 14px;background:var(--bzN);color:#fff;font-family:var(--bzF);box-shadow:0 8px 24px rgba(30,58,95,.28)}'+'.as-in .i{font-size:40px;width:76px;height:76px;line-height:76px;border-radius:50%;background:var(--bzA);margin-bottom:8px;animation:asPulse 2.2s infinite}.as-in b{font-size:30px;font-weight:400;letter-spacing:2px}.as-in small{font-size:14px;opacity:.8;margin-top:6px}'+'.as-in.done{background:#1f9d55}.as-in .ck{font-size:40px;width:76px;height:76px;line-height:76px;border-radius:50%;background:#fff;color:#1f9d55;margin-bottom:8px;animation:asChk .4s ease both}'+'.as-one .as-now{padding:16px}.as-one .as-fin{padding:18px}'+'.as-chips{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0 0 14px}.as-chips button{border:2px solid transparent;background:#fff;border-radius:18px;padding:10px 4px 9px;font-family:var(--bzF);font-size:14.5px;color:#1c2033;box-shadow:0 2px 8px rgba(30,58,95,.06);display:flex;flex-direction:column;align-items:center;gap:3px}'+'.as-chips .i{font-size:22px;width:38px;height:38px;line-height:38px;border-radius:50%;background:#f2f5fb}.as-chips .ok{color:#1f7a45}.as-chips .ok .i{background:#1f9d55;color:#fff;font-size:18px}.as-chips .cur{border-color:var(--bzA)}.as-chips .cur .i{background:var(--bzA)}'+'.as-legacy{display:block;width:100%;border:0;background:none;color:#9aa3b5;font-family:var(--bzF);font-size:14px;padding:6px 0 14px;text-decoration:underline}';
 document.head.appendChild(st);
 function ani(){var c=V().CODE||'';return {e:ANI[hs(c)%ANI.length],c:COL[hs(c+'c')%COL.length]};}
 function mine(){var X=V().CTX;if(!X)return {};X.mine=X.mine||{};return X.mine;}
 function save(data,ok,btn){var h=H();if(!h)return;if(btn)btn.disabled=true;var d=Object.assign({},data);var dev=null;try{dev=h.LS('bzs_dev');}catch(e){}if(dev)d.dev=dev;
  rpc('stu_submit',{p_code:V().CODE,p_data:d}).then(function(r){if(btn)btn.disabled=false;if(r.error||r.data!==true){toast('저장이 안 됐어요 — 다시 눌러 주세요');return;}var m=mine();Object.keys(data).forEach(function(k){if(data[k]===null)delete m[k];else m[k]=data[k];});ok&&ok();},function(){if(btn)btn.disabled=false;toast('인터넷이 안 돼요 — 다시 눌러 주세요');});}
 var arrived=function(){var a=mine().arr;return !!(a&&a.at&&!(+a.late<0));};
 /* 단계 — 형 순서: 등원 → 목표 → 숙제 → 채점 → 오답 → 하원 */
 var STEPS=[['arr','🏫','출석','학원 오면 「출석」 한 번 누르기'],['plan','🤝','오늘 수업 목표','쌤하고 정해서 적어요'],['hw','📌','숙제 했는지','책마다 몇 % 했는지 골라요'],['gr','✅','교재 채점','정답 보고 ⭕❌'],['wr','📕','오답 다시 풀기','틀린 문제 다시 풀어요'],['end','🏠','하원','오늘 태도 고르고 집에 가요']];
 function status(){var Q={};try{Q=H().hmQ()||{};}catch(e){Q={};}var m=mine();
  Q.arr=arrived()?{c:'ok',t:hm(m.arr.at)+' 등원'+(+m.arr.late>0?' · '+m.arr.late+'분 늦음':'')}:{c:'',t:''};
  if(!Q.hw)Q.hw=m.hwc?{c:'ok',t:'확인 끝'}:{c:'',t:''};
  if(!Q.plan)Q.plan=(m.plan&&m.plan.ok_at)?{c:'ok',t:'적었어요'}:{c:'',t:''};
  if(!Q.end)Q.end=m.at_end?{c:'ok',t:'하원 '+hm(m.at_end)}:{c:'',t:''};
  ['gr','wr'].forEach(function(k){if(!Q[k])Q[k]={c:'',t:''};});
  var n=0,cur='';STEPS.forEach(function(s){var q=Q[s[0]];if(q.c==='ok'||q.c==='skip')n++;});
  if(!m.at_end)STEPS.some(function(s){if(Q[s[0]].c===''){cur=s[0];return true;}return false;});return {Q:Q,cur:cur,n:m.at_end?STEPS.length:(arrived()?n:0)};}
 var TAB='today',LEGACY=false;
 function out(){return document.getElementById('out');}
 function leave(){document.body.classList.remove('apph');}
 function top(t){try{var e=document.getElementById('hTtl');if(e)e.textContent=t;var b=document.getElementById('hBack');if(b)b.style.display='none';}catch(e){}}
 function brName(){return (C.cur&&(C.cur.short||C.cur.name))||B.name||'';}
 function go(k){var h=H();if(!h)return;leave();
  if(k==='arr'){if(!arrived())tapArr();else flow();return;}
  if(k==='hw'){var hp=[];try{hp=h.hwPrev().filter(function(i){return i&&(i.book||i.range);});}catch(e){}if(hp.length){hwScr(hp);return;}}
  if(k==='exam'){h.gGo('exam');return;}
  try{if(h.firstBooks()){h.hmGo('hw');return;}}catch(e){}
  h.hmGo(k);}
 function hero(S){var X=V().CTX||{},nm=E(X.name||''),d=new Date(),wd='일월화수목금토'[d.getDay()],pct=Math.round(S.n/STEPS.length*100),br=(C.cur&&(C.cur.name))||B.name||'';
  return '<div class="as-hero"><div class="br">'+E(br)+'</div><div class="hi">'+(nm?nm+', ':'')+(V().CTX&&mine().at_end?'오늘도 수고했어요 🌙':arrived()?'오늘도 화이팅! 💪':'어서 와요! 👋')+'</div><div class="dt">'+(d.getMonth()+1)+'월 '+d.getDate()+'일 '+wd+'요일'+(X.class_name?' · '+E(X.class_name):'')+'</div>'+
   '<div class="as-bar"><i style="width:'+pct+'%"></i></div><div class="pg"><span>오늘 할 것</span><span>'+S.n+' / '+STEPS.length+'</span></div></div>';}
 /* ---------- 아이콘 등원 ---------- */
 var LATE=(C.features&&C.features.lateChips)||[0,5,10,15,20];
 function tapArr(btn){var a={late:0,at:new Date().toISOString(),src:'app'};save({arr:a},function(){if(btn){btn.classList.add('done');btn.innerHTML='<span class="ck">✓</span><b>'+hm(a.at)+' 출석 완료</b>';}
   toast('🏫 '+hm(a.at)+' 출석! 부모님께 알림이 가요');setTimeout(today,1100);},btn);}
 function lateRow(){var m=mine(),cur=+((m.arr&&m.arr.late)||0);return '<div class="as-late">'+LATE.map(function(x){return '<button data-late="'+x+'" class="'+(cur===x?'on':'')+'">'+(x?x+(x>=20?'분+':'분'):'정시')+'</button>';}).join('')+'</div>';}
 function bindLate(root){root.querySelectorAll('[data-late]').forEach(function(b){b.onclick=function(){var m=mine();if(!m.arr)return;var a=Object.assign({},m.arr,{late:+b.getAttribute('data-late')});save({arr:a},function(){toast(a.late?a.late+'분 늦음으로 고쳤어요':'정시 도착으로 고쳤어요');root.querySelectorAll('[data-late]').forEach(function(x){x.classList.toggle('on',x===b);});});};});}
 function bind(root){root.querySelectorAll('[data-as]').forEach(function(b){b.onclick=function(){var g=b.getAttribute('data-as');if(g==='flow')return flow();if(g==='arr'&&!arrived())return tapArr(b);if(g==='legacy')return legacy();go(g);};});}
 /* ---------- 탭: 오늘 ---------- */
 function today(){var o=out();if(!o)return;TAB='today';U.setTab('today');leave();top('🏠 오늘');var m=mine(),S=status(),X=V().CTX||{},d=new Date(),wd='일월화수목금토'[d.getDay()],pct=Math.round(S.n/STEPS.length*100),br=brName();
  var h='<div class="bzu bzu-in as as-one">'+
   '<div class="as-hero as-hc"><div class="br">'+E(br)+' · '+(d.getMonth()+1)+'월 '+d.getDate()+'일 '+wd+'요일</div><div class="hi">'+E(X.name||'')+(m.at_end?', 수고했어요 🌙':arrived()?', 화이팅! 💪':', 어서 와요 👋')+'</div>'+
   (arrived()?'<div class="att">🏫 <b>출석 '+hm(m.arr.at)+' ✓</b>'+(m.at_end?' · 하원 '+hm(m.at_end)+' ✓':'')+'</div>':'')+
   '<div class="as-bar"><i style="width:'+pct+'%"></i></div></div>';
  var s=STEPS.filter(function(x){return x[0]===S.cur;})[0];
  if(!arrived())h+='<button class="as-in" data-as="arr"><span class="i">🏫</span><b>출석</b><small>학원에 오면 한 번 눌러 주세요 · 부모님께 알림이 가요</small></button>';
  else h+=(m.at_end?'<div class="as-fin"><div class="e">🎉</div><b>오늘 다 했어요!</b><small>쌤이 확인하고 부모님께 알림장을 보내요</small></div>'
    :s?'<button class="as-now" data-as="'+s[0]+'"><span class="i">'+s[1]+'</span><span><span class="k">지금 할 것</span><b>'+s[2]+'</b><small>'+E((S.Q[s[0]]&&S.Q[s[0]].t)||s[3])+'</small></span><span class="go">›</span></button>':'');
  h+='<div class="as-sec"><span>오늘 순서</span><span>'+S.n+' / '+STEPS.length+'</span></div><div class="as-chips">';
  STEPS.forEach(function(x){var q=S.Q[x[0]]||{},ok=q.c==='ok'||q.c==='skip',cur=S.cur===x[0];h+='<button class="'+(ok?'ok':'')+(cur?' cur':'')+'" data-as="'+x[0]+'"><span class="i">'+(ok?'✓':x[1])+'</span>'+x[2].replace('오늘 수업 ','').replace(' 다시 풀기','').replace(' 했는지','').replace('교재 ','')+'</button>';});
  h+='</div><div class="as-qk"><button data-as="exam"><span class="i">📝</span>시험지 풀기</button><button data-as="wr"><span class="i">📕</span>오답 노트</button><button data-as="legacy"><span class="i">📂</span>전체 메뉴</button></div></div>';
  o.innerHTML=h;window.scrollTo(0,0);bind(o);}
 function flow(){var o=out();if(!o)return;leave();var S=status(),m=mine();
  var h='<div class="bzu bzu-sl as"><div class="bzu-h"><button class="bk" data-back>‹ 오늘</button><h2>오늘 할 것</h2></div>'+hero(S)+'<div class="as-tl">';
  STEPS.forEach(function(s,i){var q=S.Q[s[0]]||{},ok=q.c==='ok'||q.c==='skip',cur=S.cur===s[0];
   h+='<button class="as-st'+(ok?' ok':'')+(cur?' cur':'')+'" data-as="'+s[0]+'"><span class="n">'+(ok?'✓':i+1)+'</span><span class="i">'+s[1]+'</span><span><b>'+s[2]+'</b><small>'+E(q.t||s[3])+'</small></span><span class="go">›</span></button>';});
  h+='</div></div>';o.innerHTML=h;window.scrollTo(0,0);bind(o);o.querySelector('[data-back]').onclick=today;}
 /* ---------- 숙제 % ---------- */
 function hwScr(hp){var o=out();if(!o)return;var m=mine(),old={};(m.hwc||[]).forEach(function(x){old[(x.book||'')+'|'+(x.range||'')]=x;});
  var L=hp.map(function(i){var p=old[(i.book||'')+'|'+(i.range||'')];return {book:i.book||'',range:i.range||'',pct:p?p.pct:null,nohw:!!(p&&p.nohw)};});
  function draw(first){var left=L.filter(function(x){return x.pct==null&&!x.nohw;}).length;
   var h='<div class="bzu as'+(first?' bzu-sl':'')+'"><div class="bzu-h"><button class="bk" data-back>‹ 오늘</button><h2>📌 숙제 얼마나 했어요?</h2></div>';
   L.forEach(function(x,i){h+='<div class="as-hw"><div class="bk">'+E(x.book||'숙제')+'</div><div class="rg">'+E(x.range||'범위 없음')+'</div><div class="as-pc">'+[0,25,50,75,100].map(function(p){return '<button data-i="'+i+'" data-p="'+p+'" class="'+(!x.nohw&&x.pct===p?'on':'')+'">'+p+'%</button>';}).join('')+'<button class="no'+(x.nohw?' on':'')+'" data-i="'+i+'" data-p="no">이 책은 숙제 없었어요</button></div></div>';});
   h+='<button class="as-save" data-save'+(left?' disabled':'')+'>'+(left?'남은 책 '+left+'권 골라 주세요':'저장하기 ✔')+'</button></div>';o.innerHTML=h;
   o.querySelectorAll('[data-p]').forEach(function(b){b.onclick=function(){var x=L[+b.getAttribute('data-i')],p=b.getAttribute('data-p');if(p==='no'){x.nohw=!x.nohw;x.pct=null;}else{x.nohw=false;x.pct=+p;}var y=window.scrollY;draw();window.scrollTo(0,y);};});
   o.querySelector('[data-back]').onclick=today;
   o.querySelector('[data-save]').onclick=function(){var b=this;var hwc=L.map(function(x){var r={book:x.book,range:x.range,pct:x.pct};if(x.nohw){r.pct=null;r.nohw=true;}return r;}),d={hwc:hwc};if(!m.at_start)d.at_start=new Date().toISOString();
    save(d,function(){toast('📌 숙제 저장했어요');today();},b);};}
  draw(true);window.scrollTo(0,0);}
 /* ---------- 탭: 대화 ---------- */
 function chatTab(direct){var o=out();if(!o)return;TAB='chat';U.setTab('chat');leave();top('💬 대화');U.chat(o,{rpc:rpc,role:'student',code:V().CODE},direct);window.scrollTo(0,0);}
 /* ---------- 탭: 기록 ---------- */
 var REC=null;
 function recTab(){var o=out();if(!o)return;TAB='rec';U.setTab('rec');leave();top('📊 기록');
  o.innerHTML='<div class="bzu bzu-in as"><div class="bzu-h"><h2>내 기록</h2></div><div class="as-sk"></div><div class="as-sk" style="height:160px"></div><div class="as-sk"></div></div>';
  rpc('stu_status',{p_code:V().CODE}).then(function(r){REC=(r&&r.data)||{};if(TAB==='rec')drawRec();},function(){REC={};if(TAB==='rec')drawRec();});}
 function drawRec(){var o=out();if(!o)return;var R=REC||{},h='<div class="bzu bzu-in as"><div class="bzu-h"><h2>내 기록</h2><button class="bk" data-set style="margin-left:auto">⚙️ 화면 설정</button></div>';
  var ex=R.exam;if(ex&&ex.dday!=null&&ex.dday>=0)h+='<div class="as-dd"><span class="n">D-'+(ex.dday||'day')+'</span><span><b>'+E(ex.title||'시험')+'</b><small>'+md(ex.d)+(ex.end&&ex.end!==ex.d?' ~ '+md(ex.end):'')+'</small></span></div>';
  /* 이번 달 출결 달력 */
  var A={};(R.att||[]).forEach(function(x){A[x.d]=String(x.a||'');});var td=new Date(),y=td.getFullYear(),mo=td.getMonth(),f=new Date(y,mo,1),last=new Date(y,mo+1,0).getDate(),cal='',cnt={ok:0,late:0,ab:0};
  '일월화수목금토'.split('').forEach(function(w){cal+='<div class="w">'+w+'</div>';});for(var i=0;i<f.getDay();i++)cal+='<div></div>';
  for(var dd=1;dd<=last;dd++){var k=y+'-'+('0'+(mo+1)).slice(-2)+'-'+('0'+dd).slice(-2),a=A[k],c=a==null?'':/결석/.test(a)?'ab':/지각|늦/.test(a)?'late':'ok';if(c)cnt[c]++;
   cal+='<div class="d '+c+(dd===td.getDate()?' td':'')+'">'+dd+(c?'<i>'+(c==='ok'?'출석':c==='late'?'지각':'결석')+'</i>':'')+'</div>';}
  h+='<div class="as-card"><h3>🗓 '+(mo+1)+'월 출결<small>출석 '+cnt.ok+' · 지각 '+cnt.late+' · 결석 '+cnt.ab+'</small></h3><div class="as-cal">'+cal+'</div><div class="as-leg"><span style="--c:#c8ecd5">출석</span><span style="--c:#ffe9a8">지각</span><span style="--c:#f8cfcf">결석</span></div></div>';
  /* 숙제 % 막대 */
  var hw=(R.hwh||[]).filter(function(x){return x.p!=null&&!x.abs;}).slice(-10);
  h+='<div class="as-card"><h3>📌 숙제 해 온 정도<small>최근 '+hw.length+'번</small></h3>'+(hw.length?'<div class="as-bars">'+hw.map(function(x){return '<div><em>'+Math.round(x.p)+'</em><i style="height:'+Math.max(4,Math.min(100,+x.p))+'%;background:'+(+x.p>=80?'#1f9d55':+x.p>=50?'#f2b21b':'#e5484d')+'"></i>'+md(x.d)+'</div>';}).join('')+'</div>':'<div class="as-empty">아직 기록이 없어요</div>')+'</div>';
  /* 테스트·시험지 */
  var T=[];(R.tests||[]).forEach(function(x){T.push({d:x.d,t:x.n,s:x.sc+'점'});});(R.exams||[]).forEach(function(x){if(x.nt)T.push({d:x.d,t:x.label||'시험지',s:x.nc+' / '+x.nt});});
  T.sort(function(a,b){return String(b.d).localeCompare(String(a.d));});T=T.slice(0,12);
  h+='<div class="as-card"><h3>📝 테스트 · 시험지</h3>'+(T.length?T.map(function(x){return '<div class="as-li"><span class="d">'+md(x.d)+'</span><span class="t">'+E(x.t)+'</span><span class="s">'+E(x.s)+'</span></div>';}).join(''):'<div class="as-empty">아직 본 테스트가 없어요</div>')+'</div></div>';
  o.innerHTML=h;window.scrollTo(0,0);var sb=o.querySelector('[data-set]');if(sb)sb.onclick=function(){U.settings(o,drawRec);};}
 /* ---------- 예전 화면 ---------- */
 function legacy(){LEGACY=true;document.body.classList.remove('bztab');var t=document.getElementById('bzTabs');if(t)t.style.display='none';H().lobby();
  var o=out();if(o){var d=document.createElement('button');d.className='bzu';d.style.cssText='display:block;width:100%;border:0;background:var(--bzN);color:#fff;border-radius:16px;padding:12px;font-family:var(--bzF);font-size:16px;margin:0 0 10px';d.textContent='✨ 새 앱 화면으로 돌아가기';d.onclick=function(){LEGACY=false;document.body.classList.add('bztab');if(t)t.style.display='flex';today();};o.insertBefore(d,o.firstChild);}}
 /* ---------- 붙이기 ---------- */
 function sel(k){if(k==='today')today();else if(k==='chat')chatTab();else recTab();}
 var STARTED=false;
 function start(){var v=V();if(!v.CODE||!v.CTX||(v.PCUR&&!v.CODE))return false;if(!STARTED){STARTED=true;U.tabs([{k:'today',i:'🏠',n:'오늘'},{k:'chat',i:'💬',n:'대화'},{k:'rec',i:'📊',n:'기록'}],'today',sel);U.branch({rpc:rpc,role:'student',code:v.CODE}).then(function(){if(TAB==='today'&&out()&&out().querySelector('.as-hero'))today();});
   try{if(new URLSearchParams(location.search).get('m')==='chat'){chatTab(true);return true;}}catch(e){}}
  if(TAB==='chat')chatTab();else if(TAB==='rec')recTab();else today();return true;}
 var h0=H();if(!h0)return;
 h0.hook('lobby',function(orig){return function(){if(LEGACY||!V().CODE)return orig.apply(this,arguments);if(!start())return orig.apply(this,arguments);};});
 window.__BZSTU={today:today,chat:chatTab,rec:recTab};
 /* 이미 현관이 그려졌으면(훅 걸리기 전) 바로 새 화면으로 */
 /* 옛 첫 화면(현관 .lob 또는 6칸 홈 .hmw)이 그려지면 → 새 「오늘」로 (📂 예전 화면을 고른 때만 빼고) */
 function isOldHome(o){return o&&(o.classList.contains('hmw')||o.querySelector('.lob'))&&!o.querySelector('.bzu');}
 function again(){try{var o=out();if(!LEGACY&&isOldHome(o)&&V().CODE&&V().CTX){TAB='today';start();}}catch(e){}}
 again();setTimeout(again,700);setTimeout(again,1800);
 try{var MO=new MutationObserver(function(){if(MO._b)return;MO._b=1;setTimeout(function(){MO._b=0;again();},30);});var o0=out();if(o0)MO.observe(o0,{attributes:true,attributeFilter:['class'],childList:true});}catch(e){}
}catch(e){}})();
