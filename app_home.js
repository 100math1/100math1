/* 앱 새 첫 화면 v1 (12-23 본부 견본) — 형 「옛날 거 그대로 말고 나이스하게 · 6개는 채널에 억지로 우겨 넣느라 그런 거지 이제는 그럴 필요 없어」
   ⭐ window.BZAPP(홈 화면 앱 또는 &app=1)일 때만 동작 — 웹·카톡 채널 화면은 그대로.
   학부모: 「오늘」 큰 카드(rpc par_today = 이미 있는 사실만, AI 문구 없음) + 자주 쓰는 순서 큰 단추 → 기존 화면 함수(pMain·QM·PSUB) 재사용 · 아래 「🏠 처음으로」
   학생: 현관(lobby) 위에 「지금 할 것」 큰 단추(도착 → 채점 → 하원) — 기존 gGo 재사용 */
(function(){try{
 if(!window.BZAPP)return;
 var H=null,V=function(){return H?H.g():{};};
 var st=document.createElement('style');
 st.textContent='body.apph #chFab,body.apph #alFab{display:none!important}'+
  '.ah-card{background:#fff;border-radius:18px;padding:16px 16px 14px;box-shadow:0 2px 10px rgba(30,58,95,.10);margin:0 0 12px}'+
  '.ah-top{display:flex;align-items:baseline;gap:8px}.ah-name{font-size:22px;font-weight:800;color:#1e3a5f}.ah-date{font-size:13.5px;color:#8a90a0;margin-left:auto}'+
  '.ah-row{display:flex;gap:10px;align-items:center;padding:10px 0;border-top:1px solid #eef0f5;font-size:16px}.ah-row:first-of-type{border-top:0}'+
  '.ah-ic{width:30px;text-align:center;font-size:20px;flex:none}.ah-k{color:#6b7280;font-size:13.5px;width:52px;flex:none}.ah-v{flex:1;color:#1c2033;line-height:1.45;word-break:keep-all}'+
  '.ah-v b{color:#1e3a5f}.ah-pill{display:inline-block;padding:2px 9px;border-radius:10px;font-size:13px;font-weight:700;margin-left:4px}'+
  '.ah-note{font-size:12px;color:#8a90a0;margin-top:6px;line-height:1.5}'+
  '.ah-memo{background:#f6f8fc;border-radius:12px;padding:10px 12px;margin-top:6px;font-size:15px;line-height:1.55;white-space:pre-wrap;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}'+
  '.ah-more{background:none;border:0;color:#1e3a5f;font:inherit;font-size:14px;font-weight:700;padding:6px 0 0}'+
  '.ah-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}'+
  '.ah-btn{position:relative;display:flex;align-items:center;gap:10px;background:#fff;border:0;border-radius:16px;padding:16px 14px;font:inherit;text-align:left;box-shadow:0 2px 8px rgba(30,58,95,.08);min-height:68px}'+
  '.ah-btn.big{grid-column:1/-1;background:#1e3a5f;color:#fff}.ah-btn .i{font-size:26px}.ah-btn b{display:block;font-size:16.5px}.ah-btn small{display:block;font-size:12.5px;opacity:.75;margin-top:2px}'+
  '.ah-bd{position:absolute;top:8px;right:10px;background:#e5484d;color:#fff;border-radius:10px;font-size:12px;padding:1px 7px;font-weight:800}'+
  '.ah-kids{display:flex;gap:6px;margin:0 0 10px;flex-wrap:wrap}.ah-kid{border:1.5px solid #cfd8e8;background:#fff;border-radius:16px;padding:6px 14px;font:inherit;font-size:14.5px}.ah-kid.on{background:#1e3a5f;color:#fff;border-color:#1e3a5f}'+
  '.ah-homebar{display:flex;justify-content:flex-start;margin:0 0 8px}.ah-homebar button{border:0;background:#eef3fb;color:#1e3a5f;border-radius:14px;padding:8px 14px;font:inherit;font-size:14.5px;font-weight:700}'+
  '.ah-now{display:flex;align-items:center;gap:12px;width:100%;border:0;border-radius:18px;padding:18px 16px;font:inherit;text-align:left;background:#1e3a5f;color:#fff;box-shadow:0 4px 14px rgba(30,58,95,.25);margin:0 0 8px;flex:none}'+
  '.ah-now .i{font-size:30px}.ah-now b{display:block;font-size:19px}.ah-now small{display:block;font-size:13px;opacity:.8;margin-top:3px}'+
  '.ah-sub{display:flex;gap:8px;margin:0 0 8px;flex:none}.ah-sub button{flex:1;border:0;border-radius:14px;padding:12px 6px;font:inherit;font-size:14.5px;font-weight:700;background:#fff;color:#1e3a5f;box-shadow:0 2px 6px rgba(30,58,95,.08)}';
 document.head.appendChild(st);
 /* 12-28 비서 형 「학부모 앱 파스텔 톤 · 학생 앱처럼 짜임새 새로 · 실제 앱으로 보고 판단」 — &new=1 로 한 번 열면 그 폰에서만 새 화면(bz_pnew) · &new=0 으로 끔 */
 var NEW=false;try{var q0=new URLSearchParams(location.search).get('new');if(q0==='1')localStorage.setItem('bz_pnew','1');if(q0==='0')localStorage.removeItem('bz_pnew');NEW=localStorage.getItem('bz_pnew')==='1';}catch(e){}
 var st2=document.createElement('style');
 st2.textContent='body.apph.pnew{background:#fff8ee}'+
  '.pn-today{background:#fff;border-radius:18px;padding:12px 14px;box-shadow:0 2px 8px rgba(30,58,95,.08);margin:0 0 10px}'+
  '.pn-th{display:flex;align-items:baseline;gap:6px;margin-bottom:8px}.pn-th b{font-size:16px;color:#1e3a5f}.pn-th span{font-size:12.5px;color:#5b6475}.pn-th i{margin-left:auto;font-style:normal;font-size:12.5px;color:#8a90a0}'+
  '.pn-two{display:grid;grid-template-columns:1fr 1fr;gap:8px}.pn-two div{border-radius:12px;padding:10px 6px;text-align:center;font-size:17px;font-weight:800}.pn-two small{font-size:13px;font-weight:600;margin-left:4px}'+
  '.pn-chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.pn-chips span{background:#eef3fb;border-radius:8px;padding:3px 9px;font-size:13px;color:#3c4456}'+
  '.pn-memo{background:#f6f8fc;border-radius:12px;padding:9px 11px;margin-top:8px;font-size:14.5px;line-height:1.5;white-space:pre-wrap;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'+
  '.pn-big{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 10px}'+
  '.pn-bt{position:relative;height:138px;border:0;border-radius:20px;padding:14px;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;font:inherit;text-align:left;cursor:pointer}'+
  '.pn-bt .ic{width:36px;height:36px;border-radius:11px;background:#fff;display:flex;align-items:center;justify-content:center;font-size:20px}'+
  '.pn-bt b{display:block;font-size:20px;font-weight:800}.pn-bt small{display:block;font-size:12.5px;opacity:.8;margin-top:2px}'+
  '.pn-bd{position:absolute;top:12px;right:12px;background:#e5484d;color:#fff;border-radius:10px;font-size:12px;font-weight:800;padding:1px 7px}'+
  '.pn-sm{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0 0 12px}'+
  '.pn-st{height:78px;border:0;border-radius:16px;background:#fff;box-shadow:0 1px 4px rgba(30,58,95,.08);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;font:inherit;cursor:pointer;position:relative}'+
  '.pn-st .ic{width:32px;height:32px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:18px}.pn-st span:last-child{font-size:12.5px;color:#2d3748}'+
  '.pn-st.soon{opacity:.55}'+
  '.pn-today{padding:14px 15px 10px}.pn-two div{font-size:19px;padding:13px 6px}.pn-rows{margin-top:6px}.pn-r{display:flex;gap:8px;align-items:flex-start;padding:9px 0;border-top:1px solid #eef0f5;font-size:15.5px}.pn-ri{width:24px;text-align:center;flex:none}.pn-rk{width:64px;flex:none;color:#6b7280;font-size:13.5px;padding-top:2px}.pn-rv{flex:1;line-height:1.5;color:#1c2033;word-break:keep-all}.pn-rv b{color:#1e3a5f}.pn-no{font-style:normal;color:#b0b5c3;font-size:14px}.pn-note{font-size:11.5px;color:#8a90a0;margin-top:4px;line-height:1.45}'+
  '.pn-bt{height:118px}.pn-bt b{font-size:19px}'+
  /* 12-28 형 「한 화면 안에 다 들어가게 · 스크롤 없게 — 학부형은 폰을 덜 만짐」 */
  '.pnew #out{padding-bottom:6px}.pn-today{padding:10px 12px;margin-bottom:8px}.pn-th{margin-bottom:6px}.pn-two div{font-size:16px;padding:8px 4px}'+
  '.pn-rows{display:grid;grid-template-columns:1fr;gap:6px;margin-top:6px}.pn-r{display:block;border:0;background:#f6f8fc;border-radius:10px;padding:5px 8px;min-width:0}'+
  '.pn-rk{display:block;width:auto;font-size:11.5px;color:#6b7280;padding:0}.pn-rv{display:block;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.35}.pn-no{font-size:13px}'+
  '.pn-big{gap:8px;margin-bottom:8px}.pn-bt{height:92px;padding:11px 12px;border-radius:18px}.pn-bt .ic{width:30px;height:30px;font-size:17px;border-radius:9px}.pn-bt b{font-size:17.5px}.pn-bt small{font-size:11.5px}'+
  '.pn-nav{display:flex;gap:4px;margin-left:6px}.pn-nav button{width:30px;height:28px;border:0;border-radius:8px;background:#eef3fb;color:#1e3a5f;font-size:18px;font-weight:800;line-height:1;cursor:pointer}.pn-nav button:disabled{opacity:.35}.pn-th{align-items:center}'+
  '.pn-sm{gap:7px;margin-bottom:4px}.pn-st{height:62px;border-radius:14px;gap:3px}.pn-st .ic{width:28px;height:28px;font-size:16px}.pn-st span:last-child{font-size:12px}';
 document.head.appendChild(st2);
 var E=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
 var wd='일월화수목금토';
 var click=function(id){var b=document.getElementById(id);if(b&&b.onclick)b.onclick();};

 /* ================= 학부모 ================= */
 var APPH=true,TD={},POFF=0,DAYC={};
 function homeBar(){var o=document.getElementById('out');if(!o||o.querySelector('.ah-homebar'))return;/* 12-28 형 「홈 바로 아래 처음으로 — 버튼 겹침」 → 새 화면은 안쪽 화면의 🏠 홈이 새 첫 화면으로 가니까 이 줄 안 띄움 */if(NEW)return;var d=document.createElement('div');d.className='ah-homebar';d.innerHTML='<button>🏠 처음으로</button>';d.firstChild.onclick=function(){APPH=true;H.s({PSUB:''});H.pMain();window.scrollTo(0,0);};o.insertBefore(d,o.firstChild);}
 function goSub(qm,sub){APPH=false;document.body.classList.remove('apph');H.s({QM:qm,PSUB:sub||'',PDOOR:qm==='pask'?'req':qm==='pstat'?'stat':'sv'});ORIG_P();homeBar();window.scrollTo(0,0);}
 function hwTxt(hw){if(!hw||!hw.length)return '';return hw.map(function(x){return '<b>'+E(x.book||'')+'</b> '+E(x.range||'')+(x.pct!=null&&x.pct!==''?' <span class="ah-pill" style="background:'+(+x.pct>=80?'#e3f4ea;color:#1e7e45':+x.pct>=50?'#fff4d6;color:#8a5a00':'#fde8e8;color:#c0392b')+'">'+E(x.pct)+'%</span>':'');}).join('<br>');}
 function renderHome(){
  var o=document.getElementById('out');if(!o)return;document.body.classList.add('apph');
  var v=V(),PCODES=v.PCODES||[],PCUR=v.PCUR,PCTX=v.PCTX;
  var kids=(PCODES||[]).length>1?'<div class="ah-kids">'+PCODES.map(function(x){return '<button class="ah-kid'+(x.c===PCUR?' on':'')+'" data-kid="'+E(x.c)+'">'+E(x.n||'아이')+'</button>';}).join('')+'</div>':'';
  var dd=new Date(),dstr=(dd.getMonth()+1)+'월 '+dd.getDate()+'일 ('+wd[dd.getDay()]+')';
  var t=TD[PCUR],d=(t&&t.day)||{},rows='';
  if(!t){rows='<div class="ah-row"><span class="ah-v" style="color:#8a90a0">오늘 기록 불러오는 중…</span></div>';}
  else{
   rows+='<div class="ah-row"><span class="ah-ic">🏫</span><span class="ah-k">출결</span><span class="ah-v">'+(d.arr?'<b>'+E(d.arr)+'</b> 등원'+(+d.late>0?' <span class="ah-pill" style="background:#fff4d6;color:#8a5a00">지각 '+E(d.late)+'분</span>':'')+(d.leave?' · <b>'+E(d.leave)+'</b> 하원':''):(d.att?E(d.att):'아직 등원 전이에요'))+'</span></div>';
   if(d.hw&&d.hw.length)rows+='<div class="ah-row"><span class="ah-ic">📚</span><span class="ah-k">숙제</span><span class="ah-v">'+hwTxt(d.hw)+'</span></div>';
   if(d.study)rows+='<div class="ah-row"><span class="ah-ic">⏱</span><span class="ah-k">공부</span><span class="ah-v"><b>'+E(Math.floor(d.study/60)?Math.floor(d.study/60)+'시간 ':'')+E(d.study%60?d.study%60+'분':'')+'</b></span></div>';
   var ts=(d.tests&&d.tests.length)?d.tests:null;if(ts||d.score)rows+='<div class="ah-row"><span class="ah-ic">📝</span><span class="ah-k">테스트</span><span class="ah-v">'+(ts?ts.map(function(x){return E(x.name||x.title||'')+' <b>'+E(x.score!=null?x.score:(x.s!=null?x.s:''))+'</b>';}).join('<br>'):E(d.score))+'</span></div>';
   var ln=t.last_note;if(ln&&ln.m){var ld=new Date(ln.d+'T00:00:00');rows+='<div class="ah-row" style="display:block"><div style="display:flex;gap:10px;align-items:center"><span class="ah-ic">✉️</span><span class="ah-v"><b>쌤 알림장</b> <span style="color:#8a90a0;font-size:13px">'+(ld.getMonth()+1)+'/'+ld.getDate()+(ln.who?' · '+E(ln.who)+' 쌤':'')+'</span></span></div><div class="ah-memo">'+E(ln.m)+'</div><button class="ah-more" data-go="alim">전체 보기 ›</button></div>';}
   if(d.arr||d.leave)rows+='<div class="ah-note">※ '+E(t.note||'')+'</div>';
  }
  var pay=t&&t.pay,payS=pay?(pay.paid?'이번 달 납부 완료 ✔':'이번 달 원비 '+(+pay.amt||0).toLocaleString('ko-KR')+'원'):'카드 · 계좌번호';
  var B=function(go,ic,tt,sm,bd,big){return '<button class="ah-btn'+(big?' big':'')+'" data-go="'+go+'"><span class="i">'+ic+'</span><span><b>'+tt+'</b><small>'+sm+'</small></span>'+(bd?'<span class="ah-bd">'+bd+'</span>':'')+'</button>';};
  var h=kids+'<div class="ah-card"><div class="ah-top"><span class="ah-name">'+E((t&&t.name)||(PCTX&&PCTX.name)||'')+'</span><span style="font-size:13.5px;color:#6b7280">'+E((PCTX&&PCTX.class_name)||'')+'</span><span class="ah-date">'+dstr+'</span></div>'+rows+'</div>'+
   '<div class="ah-grid">'+B('chat','💬','쌤이랑 대화','궁금한 것·전할 말',(t&&+t.chat_new)?t.chat_new:'',true)+
   B('alim','📒','알림장','매일 · 주간 · 월간')+B('stat','📈','학습 리포트','진도 · 숙제 · 시험')+
   B('ask','✉️','상담 요청','전화·방문 상담')+B('pay','💳','원비',payS,(pay&&!pay.paid)?'!':'')+
   B('tt','🗓','시간표','우리 아이 수업 시간')+B('nt','📢','공지·일정','학원 소식')+
   B('sv','📝','설문·동의','아이 설문 · 동의서')+B('ref','💌','친구 소개','아는 집에 보내기')+'</div>';
  if(NEW){document.body.classList.add('pnew');
   /* 12-28 형 「오늘 것 보이고, 조그만 좌우 버튼 — 왼쪽 = 전날, 오른쪽 = 다음 날(최근으로)」 */
   var pad=function(n){return ('0'+n).slice(-2);},ymdOf=function(x){return x.getFullYear()+'-'+pad(x.getMonth()+1)+'-'+pad(x.getDate());};
   if(POFF>0){var td2=new Date();td2.setDate(td2.getDate()-POFF);var yk=ymdOf(td2),ck=PCUR+'|'+yk;dstr=(td2.getMonth()+1)+'월 '+td2.getDate()+'일 ('+wd[td2.getDay()]+')';
    if(DAYC[ck]!==undefined)d=DAYC[ck]||{};else{d={};var mon=new Date(td2);mon.setDate(mon.getDate()-((mon.getDay()+6)%7));var c3=PCUR;try{H.prpc('par_alim_week',{p_code:c3,p_week_start:ymdOf(mon)}).then(function(r){var dd=(r&&r.data&&r.data.days)||[];for(var k=0;k<7;k++){var x=new Date(mon);x.setDate(x.getDate()+k);DAYC[c3+'|'+ymdOf(x)]=null;}dd.forEach(function(z){DAYC[c3+'|'+z.d]=z;});if(APPH&&V().PCUR===c3)renderHome();},function(){DAYC[ck]=null;if(APPH)renderHome();});}catch(e){DAYC[ck]=null;}}}
   var PAST=POFF>0,NAVB='<span class="pn-nav"><button data-dn="1" aria-label="전날">‹</button><button data-dn="-1" aria-label="다음 날"'+(POFF>0?'':' disabled')+'>›</button></span>';
   var lv=d.leave,ar=d.arr,G=t&&t.grade,EX=(t&&t.exams)||[];
   /* 12-28 형 「제일 위를 더 크게 — 매일 알림장을 대신하는 거니까 일일 기록에 떴던 것들(등원·하원·숙제…)을 넣어야지 · 쌤 한마디는 매일 쌤이 못 쓰니 빼」 */
   var R=function(ic,k,v){return '<div class="pn-r"><span class="pn-rk">'+ic+' '+k+'</span><span class="pn-rv">'+v+'</span></div>';},NO='<i class="pn-no">기록 없음</i>';
   var rws='';
   rws+=R('📖','진도',d.prog?E(d.prog):NO);
   rws+=R('📚','숙제',(d.hw&&d.hw.length)?d.hw.map(function(x){return E(x.book||'')+(x.pct!=null&&x.pct!==''?' <b>'+E(x.pct)+'%</b>':'');}).join(' · '):NO);
   /* 12-28 형 「교재 채점·그날 테스트·공부 시간·다음 숙제 다 필요 없어 — 알림장 보낼 때 받는 내용만」 → 출결·진도·숙제만 */
   var BT=function(go,ic,tt,sm,bg,fg,bd){return '<button class="pn-bt" data-go="'+go+'" style="background:'+bg+';color:'+fg+'"><span class="ic">'+ic+'</span><span><b>'+tt+'</b><small>'+sm+'</small></span>'+(bd?'<span class="pn-bd">'+bd+'</span>':'')+'</button>';};
   var ST=function(go,ic,tt,bg,soon){return '<button class="pn-st'+(soon?' soon':'')+'" data-go="'+go+'"><span class="ic" style="background:'+bg+'">'+ic+'</span><span>'+tt+'</span></button>';};
   h=kids+'<div class="pn-today"><div class="pn-th"><b>'+E((t&&t.name)||(PCTX&&PCTX.name)||'')+'</b><span>'+E((PCTX&&PCTX.class_name)||'')+'</span><i>'+(PAST?'':'오늘 · ')+dstr+'</i>'+NAVB+'</div>'+
    (!t&&!PAST?'<div style="color:#8a90a0;font-size:14px">오늘 기록 불러오는 중…</div>':
    '<div class="pn-two"><div style="background:'+(ar?'#bfe8d0;color:#1d5a3a':'#eef0f5;color:#8a90a0')+'">등원<small>'+(ar?E(ar)+(+d.late>0?' · 지각 '+E(d.late)+'분':''):(PAST?'—':'아직'))+'</small></div><div style="background:'+(lv?'#bfe8d0;color:#1d5a3a':'#fde2c2;color:#7a4a12')+'">하원<small>'+(lv?E(lv):(PAST?'—':'아직'))+'</small></div></div>'+'<div style="font-size:11.5px;color:#8a90a0;margin:-2px 2px 4px">※ 학원에서 버튼 누른 시각이라<br>실제 시간과 조금 다를 수 있어요</div>'+/* 12-29 형 「등원·하원 근처 어디든 실제 시간과 차이 있을 수 있다는 안내」 */
    '<div class="pn-rows">'+rws+'</div>')+'</div>'+
    '<div class="pn-big">'+BT('alim','📒','알림장','주간 · 월간','#d6e9fb','#1f4f86')+BT('chat','💬','톡방','쌤이랑 대화','#d4f0df','#24603f',(t&&+t.chat_new)?t.chat_new:'')+
    BT('stat','📈','학습 리포트','진도 · 숙제 · 시험','#e6defb','#4c3290')+BT('pay','💳','원비',payS,'#fdefc3','#7a5410',(pay&&!pay.paid)?'!':'')+'</div>'+
    '<div class="pn-sm">'+ST('tt','🗓','시간표','#fde3e3')+ST('nt','📢','공지·일정','#fdeccc')+ST('ask','✉️','상담 요청','#dbeafb')+ST('absent','📅','빠지는 날','#e2f4ea',1)+
    ST('sv','📝','설문·동의','#ece4fb')+ST('ref','💌','친구 소개','#fde3ee')+ST('push','🔔','알림 설정','#fdf3c8')+ST('help','❓','사용법','#e6ecf5')+'</div>';
  }else document.body.classList.remove('pnew');
  o.innerHTML=h;
  o.querySelectorAll('[data-dn]').forEach(function(b){b.onclick=function(){POFF=Math.max(0,POFF+(+b.getAttribute('data-dn')));renderHome();};});
  o.querySelectorAll('[data-kid]').forEach(function(b){b.onclick=function(){var c=b.getAttribute('data-kid');try{H.LS('bzp_cur',c);}catch(e){}H.s({PCUR:c,PMO:null,PSUB:''});delete TD[c];POFF=0;APPH=true;H.pLoad();};});
  o.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){var g=b.getAttribute('data-go');
   if(g==='chat')return click('chFab');if(g==='alim')return click('alFab');
   if(g==='absent'){try{H.toast?H.toast('📅 빠지는 날 신청은 곧 열려요'):alert('📅 빠지는 날 신청은 곧 열려요');}catch(e){}return;}
   if(g==='push'){var pb=document.getElementById('pushBar');try{sessionStorage.removeItem('bz_push_x2');}catch(e){}if(pb){pb.style.display='block';}return;}
   if(g==='help'){pHelp();return;}
   if(g==='stat')return goSub('pstat','');if(g==='ask')return goSub('pask','');
   if(g==='sv')return goSub('preg','');return goSub('preg',g);};});
  if(!t&&PCUR){var c=PCUR,pr;try{pr=H.prpc('par_today',{p_code:c});}catch(e){pr=Promise.reject(e);}pr.then(function(r){TD[c]=(r&&r.data)||{name:'',day:{}};if(APPH&&V().PCUR===c)renderHome();},function(){TD[c]={name:'',day:{}};if(APPH)renderHome();});}
 }
 /* 12-28 비서 형 「사용법이 학생 앱 기준·옛날 방식 — 새 학부모용 매뉴얼로」 → 새 화면 켠 학부모 폰은 ❓·사용법 = 이 화면 */
 function pHelp(){var o=document.getElementById('out');if(!o)return;APPH=false;document.body.classList.add('apph');
  var C=function(bg,t,items){return '<div style="background:'+bg+';border-radius:18px;padding:13px 15px;margin:0 0 10px"><b style="display:block;font-size:17px;color:#1e3a5f;margin-bottom:6px">'+t+'</b>'+items.map(function(x){return '<div style="display:flex;gap:8px;padding:5px 0;font-size:15px;line-height:1.5;color:#1c2033"><span style="flex:none;width:24px;text-align:center">'+x[0]+'</span><span><b>'+x[1]+'</b> — '+x[2]+'</span></div>';}).join('')+'</div>';};
  o.innerHTML='<div style="display:flex;align-items:center;gap:8px;margin:2px 2px 10px"><button id="pHlpBk" style="border:0;background:#eef3fb;color:#1e3a5f;border-radius:14px;padding:8px 14px;font:inherit;font-size:14.5px;font-weight:800">‹ 처음으로</button><b style="font-size:20px;color:#1e3a5f">❓ 사용법</b></div>'+
   C('#fff','첫 화면 맨 위 「오늘」',[['🏫','등원 · 하원','아이가 학원에 와서 누른 시각이에요 (실제 시간과 조금 다를 수 있어요)'],['📖','진도','그날 나간 진도'],['📚','숙제','지난 숙제를 얼마나 했는지 교재별 %'],['‹ ›','날짜 넘기기','왼쪽 = 전날, 오른쪽 = 다음 날']])+
   C('#eef6fd','큰 칸 4개',[['📒','알림장','주간 · 월간 알림장 모아 보기'],['💬','톡방','쌤에게 궁금한 것 · 전할 말 (수업 중엔 답이 늦을 수 있어요 · 급한 일은 학원 전화로)'],['📈','학습 리포트','진도 · 숙제 · 시험 흐름'],['💳','원비','이번 달 원비 · 카드 · 계좌번호']])+
   C('#fff','작은 칸',[['🗓','시간표','우리 아이 수업 시간'],['📢','공지·일정','휴원 · 보강 · 학원 소식'],['✉️','상담 요청','전화 · 방문 상담 신청'],['📅','빠지는 날','곧 열려요'],['📝','설문·동의','아이 설문 · 동의서'],['💌','친구 소개','아는 집에 보내기'],['🔔','알림 설정','앱 알림 켜기']])+
   C('#fdf6e3','처음 한 번만',[['📲','바탕화면에 깔기','아이폰 = 사파리 아래 공유 → 「홈 화면에 추가」 · 안드로이드 = 크롬 ⋮ → 「앱 설치」'],['🔔','알림 켜기','바탕화면 아이콘으로 열고 「알림 켜기」 → 「허용」 (아이폰은 깐 앱에서만 알림이 와요)']])+
   C('#fff','이럴 땐',[['👧','아이가 둘이에요','맨 위 이름 옆 버튼으로 바꿔요'],['🙅','다른 아이 이름이 떠요','맨 위 「아니에요」를 누르고 받은 링크로 다시 들어와요']])+
   '<button id="pHlpGo" style="width:100%;border:0;border-radius:16px;background:#1e3a5f;color:#fff;font:inherit;font-size:16px;font-weight:800;padding:14px;margin:4px 0 20px">🏠 처음으로</button>';
  window.scrollTo(0,0);document.getElementById('pHlpGo').onclick=document.getElementById('pHlpBk').onclick=function(){APPH=true;renderHome();window.scrollTo(0,0);};}
 /* 위 ❓ 단추도 새 화면 켠 학부모면 이 사용법 */
 document.addEventListener('click',function(e){if(!NEW||document.body.className.indexOf('parM')<0)return;var b=e.target&&e.target.closest&&e.target.closest('button');if(!b)return;if(b.id==='qHelp'||(b.closest('.top')&&b.textContent.trim()==='❓')){e.stopImmediatePropagation();e.preventDefault();pHelp();}},true);
 var ORIG_P=null;
 function hookP(){H.hook('pMain',function(o){ORIG_P=o;return function(){/* 12-28 비서 형 「안에 들어갔다 나오면 옛날 6칸으로 가」 → 새 화면 켠 폰은, 안쪽 화면에서 처음 메뉴(PSUB 없음)로 돌아오면 새 첫 화면으로 */if(NEW&&!APPH){var v0=V();if(!v0.PSUB&&!(v0.QM==='pask'||v0.QM==='pstat'||v0.QM==='pnote'))APPH=true;}if(APPH){renderHome();return;}document.body.classList.remove('apph');ORIG_P.apply(this,arguments);homeBar();};});}

 /* ================= 학생 ================= */
 var ORIG_L=null;
 function nowCard(){if(window.__BZSTU)return;/* 12-23: 학생 앱은 app_stu.js(아래 탭) 가 맡음 */var o=document.getElementById('out'),CTX=V().CTX;if(!o||!CTX)return;var box=o.querySelector('[data-fill]')||o;if(box.querySelector('.ah-now'))return;
  var m=CTX.mine||{},arr=m.arr&&(m.arr.at||m.arr===true),left=!!m.at_end,a;
  if(!arr)a=['arr','🏫','학원 도착했어요 — 눌러 주세요','누른 시간이 출결로 기록돼요'];
  else if(!left)a=['grade','✅','교재 채점하기','오늘 푼 쪽 ⭕❌ 채점'];
  else a=['me','🎉','오늘 수고했어요!','내 레벨·기록 보기'];
  var d=document.createElement('div');
  d.innerHTML='<button class="ah-now" data-now="'+a[0]+'"><span class="i">'+a[1]+'</span><span><b>'+a[2]+'</b><small>'+a[3]+'</small></span></button>'+
   '<div class="ah-sub">'+(arr&&!left?'<button data-now="end">🏠 하원 전 체크</button>':'')+'<button data-now="chat">💬 쌤이랑 대화</button></div>';
  var first=box.firstChild;var n1=d.children[0],n2=d.children[1];
  if(first&&first.nextSibling){box.insertBefore(n2,first.nextSibling);box.insertBefore(n1,n2);}else{box.appendChild(n1);box.appendChild(n2);}
  box.querySelectorAll('[data-now]').forEach(function(b){b.onclick=function(){var g=b.getAttribute('data-now');if(g==='chat')return click('chFab');document.body.classList.remove('apph');H.gGo(g);};});
  document.body.classList.add('apph');
 }
 function hookL(){H.hook('lobby',function(o){ORIG_L=o;return function(){ORIG_L.apply(this,arguments);try{nowCard();}catch(e){}};});}
 H=window.__BZH;if(!H)return;hookP();hookL();
 /* 이미 그려진 첫 화면이 있으면 한 번 다시(훅 걸리기 전에 그려졌을 때) */
 function again(){try{var o=document.getElementById('out'),v=V();if(!o)return;if(v.PCUR&&v.PCTX&&APPH&&!o.querySelector('.ah-card')&&!v.CODE&&document.body.className.indexOf('parM')>=0)H.pMain();else if(v.CTX&&!o.querySelector('.ah-now')&&o.querySelector('.lob'))nowCard();}catch(e){}}
 again();setTimeout(again,800);setTimeout(again,2000);
 /* 다른 화면으로 가면 apph 풀기(💬·📒 떠 있는 단추 다시 보이게) */
 document.addEventListener('click',function(e){var t=e.target&&e.target.closest&&e.target.closest('.lobt,[data-d]');if(t)document.body.classList.remove('apph');},true);
}catch(e){}})();
