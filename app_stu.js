/* 학생 앱 v1 (12-23 본부) — 형 「QR 등원보다 예전 아이콘 출결이 더 좋더라」 · 「채널 입력은 그대로 살리고 새로운 걸 · 하이브리드」
   · 「채널보다 진화된 방식 · 채팅도 · 퀄리티 높게」 · 「카톡처럼 아래 탭」 · 「팔 수 있게」 · 「학원(지점)별로」
   ⭐ window.BZAPP(홈 화면 앱 또는 &app=1) + 학생 코드일 때만. 카톡 채널·웹 화면은 그대로(📂 전체 메뉴로 언제든 옛 화면).
   아래 탭 3개: 오늘(아이콘 등원 → 목표 → 숙제% → 채점 → 오답 → 하원) · 대화(쌤 1:1 + 단톡방 자리) · 기록(출결·숙제·테스트)
   저장 = 웹과 같은 rpc stu_submit(같은 칸: arr{late,at} · hwc[{book,range,pct}] · at_start) → 데일리·학부모 알림이 웹과 똑같이.
   목표·채점·오답·하원·시험지는 웹에 있던 화면(hmGo/gGo) 그대로. 학원 이름·색·문구 = BZCFG(app_config.js) — 여기엔 학원 이름을 박지 않음. */
(function(){try{
 if(!window.BZAPP||!window.BZUI)return;
 var U=window.BZUI,C=U.cfg,B=C.brand||{},E=U.esc,hm=U.hm,md=U.md,toast=U.toast,NV=B.color||'#1e3a5f',AC=B.accent||'#f2b21b',BL=B.blue||'#2f5a8f',FN=B.font||'sans-serif';
 var H=function(){return window.__BZH;},V=function(){var h=H();return h?h.g():{};};
 /* ===== 12-23 본부 · 형 확정 캔버스(Main.dc 04:36판) = 학생 앱 한 화면 — 형 「심플한 게 제일 좋아 · 복잡할수록 별로」 · 「늘 스크롤이면 걸려」
   출석·하원 → (하원 때 빠진 게 있으면 노란 칸 / 없으면 수업 태도 하나 고르면 하원) → 숙제 얼마나 했어요?(아래서 올라오는 창) → 교재 채점·교재 오답 → 시험지 풀기·시험지 오답 → 학원 빠지는 날.
   저장 = 웹과 같은 stu_submit 칸(arr · hwc · at_start · at_end/leave_at/self/selfs). 채널·웹 화면은 그대로. features.studentHome=false 면 옛 동작(기존 화면 + 💬). */
 if(!(C.features&&C.features.studentTabs)){
  window.__BZSTU={off:true};
  var on=function(){var v=V();return !!(v.CODE&&v.CTX&&!(v.PCUR&&!v.CODE));};
  var fab=function(show){var f=document.getElementById('chFab');if(f)f.style.display=show?'block':'none';};
  if(C.features&&C.features.studentHome===false){var tick=function(){if(on())fab(true);};setTimeout(tick,1600);setInterval(tick,4000);return;}
  var R=function(n,a){return H().prpc(n,a);},NV2='#1e3a5f',YL='#f2b21b';
  var css=document.createElement('style');
  css.textContent='.sh{font-family:"Jua",var(--bzF,sans-serif);color:#1b2430;background:#f4f6f9;margin:-2px -2px 0;min-height:calc(100dvh - 70px)}.sh button{font-family:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}.sh button:active{transform:scale(.98)}'+
   '.sh-hd{background:'+NV2+';color:#fff;padding:16px 16px 14px;display:flex;align-items:center;justify-content:space-between;border-radius:0 0 16px 16px}.sh-hd .a{display:flex;flex-direction:column;gap:2px}.sh-hd .a b{font-weight:400;font-size:22px}.sh-hd .a span{font-size:14px;color:#c9d6e8}'+
   '.sh-hd button{border:0;background:'+YL+';color:#1b2430;border-radius:14px;padding:10px 14px;font-size:16px;display:flex;align-items:center;gap:6px}.sh-hd button i{font-style:normal;background:#e5484d;color:#fff;border-radius:10px;padding:0 7px;font-size:13px}'+
   '.sh-bd{padding:14px;display:flex;flex-direction:column;gap:12px}.sh-c{background:#fff;border-radius:16px;padding:14px;display:flex;gap:10px}.sh-c button{flex:1;min-height:64px;border:none;border-radius:12px;font-size:20px;background:#eef2f7;color:'+NV2+'}.sh-c button.dn{background:'+NV2+';color:#fff;font-size:17px}'+
   '.sh-ms{background:#fff7e0;border:2px solid '+YL+';border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:8px}.sh-ms span{font-size:16px}.sh-ms button{min-height:44px;border:1px solid #e6c46a;border-radius:10px;background:#fff;color:#1b2430;font-size:15px;text-align:left;padding:0 12px}'+
   '.sh-lv{background:#fff;border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:8px}.sh-lv span{font-size:15px;color:'+NV2+'}.sh-lv div{display:flex;flex-wrap:wrap;gap:6px}.sh-lv button{min-height:44px;padding:0 12px;border-radius:22px;border:1px solid #d5dce6;background:#fff;color:#1b2430;font-size:14px}/* 12-24 비서 형 「하원 누르면 뜨는 수업 태도 고르기 정돈 안 됨」 → 3칸 격자로 줄 맞춤 */.sh-lv .sh-t{font-size:15px;font-weight:700;margin-top:4px}.sh-lv .sh-t small{font-weight:400;font-size:12.5px;color:#7a8394;margin-left:4px}.sh-lv div.sh-g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.sh-lv .sh-g3 button{padding:6px 4px;border-radius:14px;word-break:keep-all;line-height:1.25}.sh-lv .sh-g9 button{min-height:62px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:13.5px}.sh-lv .sh-g9 button i{font-style:normal;font-size:22px;line-height:1}'+
   '.sh-hw{min-height:48px;border:none;border-radius:12px;font-size:16px;display:flex;flex-direction:row;align-items:center;justify-content:center;gap:2px;background:#fff;color:#1b2430;width:100%}.sh-hw small{font-size:13px;color:#6b7684;margin-left:6px}'+
   '.sh-g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.sh-g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.sh-g2 button{min-height:44px;border:none;border-radius:12px;font-size:15px;background:#eef2f7;color:#3d4a5c}.sh-g button{min-height:52px;padding:4px 2px;line-height:1.2;word-break:keep-all;border:none;border-radius:12px;font-size:14.5px;background:#fff;color:#1b2430}.sh-g button.nv{background:'+NV2+';color:#fff}.sh-g button.sk{grid-column:span 2;min-height:48px;border-radius:12px;background:#eef2f7;color:#3d4a5c;font-size:15px}'+
   '.sh-bg{position:fixed;inset:0;background:rgba(15,25,40,.45);z-index:80;display:flex;flex-direction:column;justify-content:flex-end;align-items:center}.sh-sh{width:100%;max-width:560px;box-sizing:border-box;background:#fff;border-radius:20px 20px 0 0;padding:16px 14px calc(22px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:12px;font-family:"Jua",var(--bzF,sans-serif);color:#1b2430}'+
   '.sh-sh .t{display:flex;justify-content:space-between;align-items:center}.sh-sh .t span{font-size:18px;color:'+NV2+'}.sh-sh .t button{min-height:40px;padding:0 14px;border:none;border-radius:10px;background:'+NV2+';color:#fff;font-size:15px;font-family:inherit}'+
   '.sh-tb{display:flex;background:#eef2f7;border-radius:12px;padding:4px;gap:4px}.sh-tb button{flex:1;min-width:0;white-space:nowrap;min-height:40px;border:none;border-radius:9px;background:transparent;color:#3d4a5c;font-size:14px;font-family:inherit}.sh-tb button.on{background:'+NV2+';color:#fff}.sh-tb button:disabled{color:#a7b0bc}'+
   '.sh-b{display:flex;flex-direction:column;gap:6px}.sh-b>span{font-size:15px}.sh-b>span small{color:#6b7684;font-size:13px}.sh-b div{display:flex;gap:6px}.sh-b div button{flex:1;min-height:44px;border-radius:10px;border:1px solid #d5dce6;background:#fff;color:#1b2430;font-size:15px;font-family:inherit}.sh-b div button.on{background:'+NV2+';color:#fff;border-color:'+NV2+'}'+
   '.sh-e{color:#6b7684;font-size:14px;text-align:center;padding:10px 0}'+
   /* 형 12-23 05:03 「위 오늘 줄·이름/반/종/노란 톡방 다 빼고 파란 띠 조금 길게 — 날짜·이름 · 순위(누르면 퀘스트) / 종·톡방·게임은 맨 아래 아이콘 셋」 */
   /* 형 05:20~05:21 「시그니처 띠(남색·노란 줄)에 날짜·이름 · Lv·순위는 띠 밑에 따로 한 줄」 */'body.shH #cn{display:none!important}body.shH #chFab{display:none!important}/* 형 12-24 05:23 「날짜 크게 왼쪽 · 이름 크게 가운데 · 시험대비 땐 오른쪽 D-day」 */body.shH #hTtl{display:flex;align-items:center;gap:8px;flex:1 1 auto;min-width:0;line-height:1.1}body.shH #hTtl .hd{flex:none;font-size:15px;font-weight:800;color:#ffd34d;white-space:nowrap}body.shH #hTtl .hn{flex:1;min-width:0;text-align:left;padding-left:6px;font-size:23px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}body.shH .top .sp{margin-left:0}'+
   '.sh-lvr{display:flex;align-items:center;justify-content:space-between;width:calc(100% - 28px);margin:10px 14px 0;border:1.5px solid '+YL+';background:#fff;border-radius:12px;padding:8px 12px;font-size:15px;color:#1c2163;font-family:inherit}.sh-lvr b{font-weight:400;color:#e0a100}'+
   '.sh-hd2{background:'+NV2+';color:#fff;padding:calc(14px + env(safe-area-inset-top)) 16px 12px;border-radius:0 0 18px 18px;position:relative}.sh-hd2 .d{font-size:14px;color:#c9d6e8}.sh-hd2 .n{font-size:24px;margin-top:2px}'+
   '.sh-hd2 .lv{display:inline-flex;align-items:center;gap:6px;margin-top:8px;border:0;background:rgba(255,255,255,.14);color:#fff;border-radius:12px;padding:7px 12px;font-size:14px;font-family:inherit}.sh-hd2 .lv b{font-weight:400;color:'+YL+'}'+
   '.sh-hd2 .q{position:absolute;right:12px;top:calc(12px + env(safe-area-inset-top));display:flex;gap:6px}.sh-hd2 .q button{width:34px;height:34px;border:0;border-radius:10px;background:rgba(255,255,255,.14);color:#fff;font-size:16px;padding:0}'+
   '.sh-ic{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.sh-ic button{position:relative;min-height:58px;border:none;border-radius:12px;background:#fff;color:#1b2430;font-size:13px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-family:inherit}.sh-ic button span{font-size:22px;line-height:1}'+
   '.sh-ic i{position:absolute;top:6px;left:calc(50% + 8px);font-style:normal;background:#e5484d;color:#fff;border-radius:10px;padding:0 6px;font-size:12px;line-height:18px;min-width:18px;text-align:center}.sh-ic i.dot{min-width:0;width:9px;height:9px;padding:0;line-height:0}';
  document.head.appendChild(css);
  /* 12-23 형 「다듬어 봐 · 팔 수 있게 있어 보이게」 — 선 아이콘 한 세트(남색 선 · 노랑 포인트) */
  var IC=function(k){var N='#1c2163',Y='#f2b21b',P={
   arr:'<rect x="5" y="3" width="11" height="18" rx="2"/><path d="M16 12H9m3-3-3 3 3 3"/><circle cx="19" cy="6" r="2.2" fill="'+Y+'" stroke="none"/>',
   lv:'<path d="M4 20V11h5v9"/><path d="M10 20V5h5v15"/><path d="M16 20v-6h4v6" stroke="'+Y+'"/>',
   hw:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9z"/><path d="m9 13 2 2 4-4" stroke="'+Y+'"/>',
   gr:'<path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="m9 10 2 2 4-4" stroke="'+Y+'"/>',
   wr:'<path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="m9.5 7.5 5 5m0-5-5 5" stroke="'+Y+'"/>',
   ex:'<path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4"/><path d="M10 12h6M10 16h4"/><path d="m13 19 5-5" stroke="'+Y+'"/>',
   ew:'<path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4"/><path d="m10.5 11.5 5 5m0-5-5 5" stroke="'+Y+'"/>',
   me:'<path d="M4 20h16"/><path d="M6 20v-6M10 20V9M14 20v-4M18 20V6"/><circle cx="18" cy="5" r="1.6" fill="'+Y+'" stroke="none"/>',
   sch:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/><path d="M9.5 15h5" stroke="'+Y+'"/>',
   nt:'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0" stroke="'+Y+'"/>',
   ch:'<path d="M4 6a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H6a2 2 0 0 1-2-2z"/><path d="M19 9h1a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-1v2.5L16 17h-4" stroke="'+Y+'"/>',
   gm:'<rect x="3" y="8" width="18" height="10" rx="5"/><path d="M8 11v4M6 13h4"/><circle cx="15.5" cy="12" r="1.1" fill="'+Y+'" stroke="none"/><circle cx="17.5" cy="14.5" r="1.1" fill="'+Y+'" stroke="none"/>',
   home:'<path d="M4 11 12 4l8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5" stroke="'+Y+'"/>'}[k]||'';
   return '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="'+N+'" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+P+'</svg>';};
  var css2=document.createElement('style');css2.textContent=
   '.ap{font-family:"Jua",var(--bzF,sans-serif);color:#1c2163;padding:12px 14px 10px;display:flex;flex-direction:column;gap:10px;box-sizing:border-box}.ap button{font-family:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .12s ease,box-shadow .12s ease}.ap button:active{transform:scale(.97)}'+
   '.ap-k{background:#fff;border:1px solid #e3e7f1;border-radius:16px;box-shadow:0 2px 8px rgba(28,33,99,.06);color:#1c2163}'+
   '.ap-lv{display:flex;align-items:center;gap:10px;padding:9px 14px;font-size:15px;border-left:4px solid #f2b21b}.ap-lv .i{width:22px;height:22px;flex:none}.ap-lv span{flex:1;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ap-lv b{font-weight:400;color:#c58b00}'+
   '.ap-at{display:grid;grid-template-columns:1fr 1fr;gap:10px}.ap-at button{min-height:clamp(92px,15vh,132px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:21px;padding:8px}.ap-at .i{width:30px;height:30px}.ap-at small{font-size:13px;color:#7a82a6}'+
   '.ap-at button.on{background:#1c2163;border-color:#1c2163;color:#fff}.ap-at button.on small{color:#cfd6ea}.ap-at button.on svg{stroke:#fff}.ap-at button.dn{border:2.5px solid #f2b21b}'+
   '.ap-hw{display:flex;align-items:center;gap:10px;padding:11px 14px;font-size:17px}.ap-hw .i{width:24px;height:24px;flex:none}.ap-hw span{flex:1;text-align:left}.ap-hw small{font-size:13px;color:#7a82a6}.ap-hw b{font-weight:400;color:#c58b00}'+
   '.ap-g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.ap-g button{min-height:clamp(78px,12vh,104px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;font-size:14px;padding:6px 2px;word-break:keep-all;line-height:1.15}.ap-g .i{width:28px;height:28px}'+
   '.ap-g2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ap-g2 button{min-height:clamp(50px,7.5vh,64px);display:flex;align-items:center;justify-content:center;gap:8px;font-size:15px}.ap-g2 .i{width:22px;height:22px}'+
   '.ap-ic{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.ap-ic button{position:relative;min-height:clamp(62px,9vh,80px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font-size:13.5px;background:#f7f8fc;border-color:#e8ebf4;box-shadow:none}.ap-ic .i{width:24px;height:24px}.ap-me{display:flex;gap:8px;align-items:stretch}.ap-me .ap-lv{flex:1;min-width:0}.ap-ani{flex:none;width:46px;border-radius:14px;border:2px solid #fff;box-shadow:0 2px 8px rgba(28,33,99,.12);font-size:26px;display:flex;align-items:center;justify-content:center;padding:0}.ap-st{color:#e0621b!important;margin-right:4px;font-size:14px}.ap em{font-style:normal;font-size:26px;line-height:1}.ap-ic em{font-size:22px}.ap-g4 button{min-height:clamp(64px,10vh,88px)}.ap-ic4{grid-template-columns:repeat(4,minmax(0,1fr))}.ap .c1{background:#EEEDFE;border-color:#d9d6fb;color:#3C3489}.ap .c2{background:#FAECE7;border-color:#f3d3c7;color:#712B13}.ap .c3{background:#E6F1FB;border-color:#cfe3f6;color:#0C447C}.ap .c4{background:#FBEAF0;border-color:#f3cfdc;color:#72243E}.ap .c5{background:#FAEEDA;border-color:#f3dcb4;color:#633806}.ap .c6{background:#E1F5EE;border-color:#bfe8d9;color:#085041}.ap .c7{background:#EAF3DE;border-color:#d3e6bb;color:#27500A}.ap .c8{background:#FFF6D6;border-color:#f3e2a6;color:#6b5300}'+
   '/* 형 12-24 05:35 「A(파스텔 귀여운 풍)가 제일 화사」 → 견본 A 색으로 */body.shH #out{background:transparent!important;overflow:hidden!important;overscroll-behavior:none!important}/* 형 12-24 05:50 「홈은 스크롤 막아 — 움직여서 별로」 · 안쪽 화면은 스크롤 그대로 */.ap .ap-k{border:0;border-radius:20px;box-shadow:0 0 0 2px #ffffffd9,0 3px 0 rgba(60,40,20,.10)}.ap-lv{border-left:0!important}/* 형 05:39 「동물 아이콘은 기존 게 이뻐」 → 동물 칸은 원래 모양 그대로 */.ap-at #shArr{background:#c9f0dc;color:#1f6b45}.ap-at #shArr svg{stroke:#1f6b45}.ap-at #shArr.on{background:#9fe0bf;color:#14533a}.ap-at #shArr.on small{color:#2f6f50}.ap-at #shLv{background:#ffe7c2;color:#9a5a14}.ap-at #shLv svg{stroke:#9a5a14}.ap-at #shLv.dn{border:0;box-shadow:inset 0 0 0 3px #f2b21b}.ap .ap-hw{background:#fff}.ap .c1{background:#d7ecff;color:#2b5e9e}.ap .c2{background:#ffdcdc;color:#a33a3a}.ap .c3{background:#e6dcff;color:#5b45c9}.ap .c4{background:#ffeec2;color:#9a6a0c}.ap .c5{background:#ffe0ec;color:#b0386a}.ap .c6{background:#d8f3ec;color:#1f7a63}.ap .c7{background:#e8e2ff;color:#5b45c9}.ap .c8{background:#fff0cf;color:#9a6a0c}.ap .ap-ic button{background:#fff;box-shadow:0 2px 0 #f1e4d3}'+
  '/* 형 12-24 05:38 견본 A 확정 — 위 큰 칸 4개(2×2, 남는 공간 채움) + 아래 같은 크기 8칸(4×2) */.ap .ap-g:not(.ap-g4){grid-template-columns:1fr 1fr;flex:1 1 0;min-height:0;grid-auto-rows:minmax(0,1fr)}.ap .ap-g:not(.ap-g4) button{min-height:58px;height:100%;flex-direction:column;align-items:flex-start;justify-content:space-between;padding:12px 14px;font-size:19px}.ap .ap-g:not(.ap-g4) em{width:38px;height:38px;border-radius:12px;background:#ffffffaa;display:flex;align-items:center;justify-content:center;font-size:22px}.ap .ap-g4,.ap .ap-ic4{grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}#shHome>*{flex:none}#shHome>.ap-g:not(.ap-g4){flex:1 1 0}.ap .ap-at button{min-height:62px!important;height:62px;flex-direction:row!important;gap:8px!important;font-size:20px!important;padding:0 10px!important;white-space:nowrap}.ap .ap-at .i{width:24px!important;height:24px!important}.ap .ap-at small{font-size:13px!important}.ap .ap-g4 button,.ap .ap-ic4 button{min-height:clamp(64px,8.5vh,88px);background:#fff!important;color:#3b3550!important;font-size:14px;gap:6px;box-shadow:0 2px 0 #f1e4d3}.ap .ap-g4 em,.ap .ap-ic4 em{width:40px;height:40px;border-radius:13px;display:flex;align-items:center;justify-content:center;font-size:22px}.ap .c5 em{background:#ffe0ec}.ap .c6 em{background:#d8f3ec}.ap .c7 em{background:#e8e2ff}.ap .c8 em{background:#fff0cf}.ap .c9 em{background:#ffe3da}.ap .c10 em{background:#fff0cf}.ap .c11 em{background:#dcecff}.ap .c12 em{background:#ece3ff}.ap .ap-ic4 i{left:auto;right:8px;top:6px}'+
  '/* 형 12-24 05:39 「기본은 A 파스텔, 퀘스트로 연 내 색 고르면 색 바뀜」 — 내 색 고른 학생만 위 띠·바탕이 그 색 *//* 형 12-24 05:43 「안에 들어가면 예전 화면」 → 앱 전체(안쪽 화면 포함) 견본 A 톤: 크림 바탕 · 테 없는 둥근 카드 */:root{--bg:#fff8ef}/* 형 12-24 05:50 「학교 자료 탭 색이 위 띠랑 같은 남색 → 파스텔로」 · 앱 전체 칩·큰 버튼 */body .pc{border:0;background:#fff;border-radius:16px;box-shadow:0 2px 0 #f1e4d3}body .pc.on{background:#6c5ce7;border-color:#6c5ce7;color:#fff}body .pc.z.on{background:#e5484d;border-color:#e5484d}body [data-dk]{box-shadow:0 2px 0 #f1e4d3}body [data-dk="시험 범위"]{background:#ffe3da}body [data-dk="수행평가"]{background:#dcecff}body [data-dk="시험에 잘 나온대"]{background:#fff0cf}body [data-dk="기타"]{background:#e8e2ff}body [data-dk].on{background:#6c5ce7;color:#fff}body .bkc{border:0;box-shadow:0 2px 0 #f1e4d3}body .bkc.on{background:#6c5ce7;color:#fff}body .card .send{background:#5b8def;box-shadow:0 4px 0 #c9d9ff;border-radius:18px}/* 형 12-24 05:51 「빠지는 날 안도 옛 진한 남색 → 파스텔 · 흰 바탕 카드도 살짝 파스텔 · 공지도 색 살짝」 — 앱 안 화면 어디든 남색 칠(고른 것·강조) = 진한 보라로, 카드 = 순서대로 연한 파스텔 4색 */#out [style*="background:#1c2163"],#out [style*="background: #1c2163"],#out [style*="background:var(--navy)"],#out [style*="background:#1e3a5f"]{background:#6c5ce7!important;border-color:#6c5ce7!important}#out .card:nth-of-type(4n+1){background:#f1f6ff}#out .card:nth-of-type(4n+2){background:#fff2f5}#out .card:nth-of-type(4n+3){background:#f1faf4}#out .card:nth-of-type(4n){background:#f7f2ff}#out .ap .card{background:#fff}/* 형 12-24 05:48 「남색보다 약간 더 푸른빛 — 학원 색」 */body .top{background:#1f3d8f!important}body{background:#fff8ef}#out{background:transparent}/* 형 05:45 「색 바꾸면 실시간으로 바뀌어야」 — 바탕은 내 색(gApply)이 칠함, 가운데 판은 비워 보이게 */body .card{border-color:transparent;border-radius:20px;box-shadow:0 2px 0 #f1e4d3}body.apc .top{background:var(--apc)!important}body.apc,body.apc #out{background:color-mix(in srgb,var(--apc) 9%,#fffdf8)!important}'+
  '.ap-ic i{position:absolute;top:7px;left:calc(50% + 9px);font-style:normal;background:#e5484d;color:#fff;border-radius:10px;padding:0 6px;font-size:12px;line-height:18px;min-width:18px;text-align:center}.ap-ic i.dot{min-width:0;width:9px;height:9px;padding:0;line-height:0}'+
   '.ap .sh-lv,.ap .sh-ms{margin:0}body.shH .top{padding-left:14px!important}';
  document.head.appendChild(css2);
  var mn=function(){var X=V().CTX;if(!X)return {};X.mine=X.mine||{};return X.mine;};
  var sv=function(data,ok,btn){var d=Object.assign({},data);try{var dv=H().LS('bzs_dev');if(dv)d.dev=dv;}catch(e){}if(btn)btn.disabled=true;
   R('stu_submit',{p_code:V().CODE,p_data:d}).then(function(r){if(btn)btn.disabled=false;if(r.error||r.data!==true){toast('저장이 안 됐어요 — 다시 눌러 주세요');return;}var m=mn();Object.keys(data).forEach(function(k){m[k]=data[k];});ok&&ok();},function(){if(btn)btn.disabled=false;toast('인터넷이 안 돼요 — 다시 눌러 주세요');});};
  var arrd=function(){var a=mn().arr;return !!(a&&a.at&&!(+a.late<0));};
  var lateTxt=function(a){return (+a.late>0)?(+a.late)+'분 늦음':'정시';};
  var ot=function(){return document.getElementById('out');};
  var books=function(){var L=[];try{L=H().hwPrev().filter(function(i){return i&&i.book;});}catch(e){}return L.map(function(i){return {book:i.book,range:i.range||'',g:H().grp(i.book)};});};
  var exOn=function(){var X=V().CTX||{};return !!(X.exm&&(X.exm.b1||X.exm.b2));};
  var hwN=function(){var n=0;(mn().hwc||[]).forEach(function(x){if(x&&(x.pct!=null||x.nohw))n++;});return n;};
  /* 쌤 대화 안 읽은 수 = 이 폰에서 마지막으로 연 뒤 쌤이 보낸 말 */
  var UNR=0,seenK=function(){return 'bzst_chat_seen_'+(V().CODE||'');};
  var U1=0,UR=0,RMS=null,ushow=function(){UNR=U1+UR;var e=document.getElementById('shUn');if(e){e.textContent=UNR;e.style.display=UNR?'':'none';}};
  var unr=function(){R('fam_chat',{p_role:'student',p_code:V().CODE}).then(function(x){var d=x&&x.data;if(!d)return;var s0='';try{s0=localStorage.getItem(seenK())||'';}catch(e){}U1=(d.msgs||[]).filter(function(m){return !m.me&&String(m.t||'')>s0;}).length;ushow();},function(){});
   /* 단톡방 안 읽은 수 — 표(stu_rooms)가 아직 없으면 조용히 0 */R('stu_rooms',{p_code:V().CODE}).then(function(x){if(!x||x.error||!Array.isArray(x.data)){RMS=null;UR=0;ushow();return;}RMS=x.data;UR=0;RMS.forEach(function(r){UR+=(+r.unread||0);});ushow();},function(){});};
  /* 💬 톡방 — 형 12-23 04:5x 「톡방이 제목이고 들어가면 제일 위에 쌤과의 대화 · 그 밑에 단톡방」 · 방은 쌤만 만들고 학생은 들어가서 대화만(만들기·초대 없음) */
  var KAV={'반':'🏫','팀':'🏆','학교':'🎒'};
  function talkTop(){document.body.classList.remove('shH');fab(false);try{var t=document.getElementById('hTtl');if(t)t.textContent='💬 톡방';var hb=document.getElementById('hBack');if(hb){hb.style.display='inline-block';hb.textContent='🏠 홈';hb.onclick=function(){home();};}window.dispatchEvent(new Event('resize'));}catch(e){}}
  function talk(){var o=ot();if(!o)return;talkTop();var one=null;
   var draw=function(){var L=(one&&one.msgs)||[],l=L.length?L[L.length-1]:null;
    var sec=[{items:[{k:'one',av:'💬',name:'쌤과의 대화',last:l?(l.me?'나: ':(l.who||'쌤')+': ')+l.b:'궁금한 것·전할 말을 남겨요',t:l&&l.t,unread:U1}]}];
    if(RMS)sec.push({name:'단톡방',empty:'쌤이 단톡방을 만들어 넣어 주면 여기 보여요',items:RMS.map(function(r){return {k:'r'+r.id,av:KAV[r.kind]||'👥',avBg:'#2f5a8f',name:r.name,tag:(+r.n||0)+'명',last:r.last||'',t:r.t,unread:+r.unread||0};})});
    U.listView(o,{title:'톡방',sec:sec,onOpen:function(k){if(k==='one')talk1();else{var id=+k.slice(1),rm=(RMS||[]).filter(function(x){return x.id===id;})[0];talkR(id,rm);}}});};
   draw();
   R('fam_chat',{p_role:'student',p_code:V().CODE}).then(function(x){one=x&&x.data;if(ot()===o&&o.querySelector('.bzu'))draw();},function(){});
   R('stu_rooms',{p_code:V().CODE}).then(function(x){RMS=(x&&!x.error&&Array.isArray(x.data))?x.data:null;if(ot()===o&&o.querySelector('.bzu-in'))draw();},function(){});}
  function talk1(){var o=ot();if(!o)return;talkTop();try{localStorage.setItem(seenK(),new Date().toISOString());}catch(e){}U1=0;ushow();
   U.roomView(o,{title:'쌤과의 대화',load:function(){return R('fam_chat',{p_role:'student',p_code:V().CODE}).then(function(r){return r&&r.data;});},send:function(t){return R('fam_chat_send',{p_role:'student',p_code:V().CODE,p_body:t}).then(function(r){return !!(r&&r.data===true);});},back:talk,empty:'궁금한 것·전할 말을 남겨요\n쌤이 보고 답해 줘요'});}
  function talkR(id,rm){var o=ot();if(!o)return;talkTop();
   U.roomView(o,{title:(rm&&rm.name)||'단톡방',sub:rm&&rm.n?rm.n+'명':'',load:function(){return R('stu_room_msgs',{p_code:V().CODE,p_room:id}).then(function(r){return r&&!r.error?r.data:null;});},send:function(t){return R('stu_room_send',{p_code:V().CODE,p_room:id,p_body:t}).then(function(r){return !!(r&&r.data===true);});},back:talk,empty:'아직 대화가 없어요'});}
  var openChat=function(){try{localStorage.setItem(seenK(),new Date().toISOString());}catch(e){}UNR=0;var f=document.getElementById('chFab');if(f)f.click();var e=document.getElementById('shUn');if(e)e.style.display='none';};
  var ST={miss:null,lv:false};var GMC=function(){var g=null,C={};try{g=H().gm();C=H().gcol()||{};}catch(e){}if(!g){try{H().gLoad();}catch(e){}}var hc=!!(g&&g.color&&C[g.color]);return {a:(g&&g.animal)||'🙂',c:hc?C[g.color]:'#f2b21b',st:g?(+g.streak||0):0,hc:hc};};var apTheme=function(){try{var m=GMC();/* 형 12-24 05:44 「파스텔이 기존 색으로 덮여 버렸어」 — 지금 8색은 퀘스트 없이 다 고를 수 있어서 누구나 덮임 → 퀘스트로 여는 색 생기기 전까진 끔(늘 A 파스텔) */if(false&&m.hc){document.body.classList.add('apc');document.body.style.setProperty('--apc',m.c);}else document.body.classList.remove('apc');}catch(e){}};
  /* 형 04:46 「내 현황 쪽 항목(레벨·퀘스트·순위표·목표·내 공부 현황·내 진도 현황·학원 일정·공지) 빼는 것 없이 진짜 쓰게 · 화면 하나에」 — 기존 rpc 그대로(stu_game·stu_rank·stu_notice) */
  var LVT='',NDOT=0,NSIG='',ntK=function(){return 'bzst_nt_seen_'+(V().CODE||'');},TLT=0;
  var topLoad=function(){if(Date.now()-TLT<60000)return;TLT=Date.now();var lv='',rk='';var put=function(){LVT=(lv?lv:'Lv.')+(rk?' · 이번 주 '+rk+'위':'');if(!lv&&!rk)return;var e=document.querySelector('#shLvR span:not(.i)');if(e)e.textContent=LVT;};
    R('stu_game',{p_code:V().CODE,p_claim:false}).then(function(r){var g=(r&&r.data)||{};var T=H().tier(g.xp);lv=(g.lv!=null?'Lv.'+g.lv:'Lv.')+(T&&T.nm?' '+T.nm:'');put();},function(){});
    R('stu_rank',{p_code:V().CODE}).then(function(r){var d=(r&&r.data)||{};if(d.me&&d.me.rk)rk=d.me.rk;put();},function(){});
    R('stu_notice',{p_code:V().CODE}).then(function(r){var D=r&&r.data;if(!D||D.error)return;NSIG=(D.notices||[]).map(function(x){return x.title||'';}).join('|');var s0='';try{s0=localStorage.getItem(ntK())||'';}catch(e){}NDOT=(NSIG&&NSIG!==s0)?1:0;var e=document.getElementById('shNd');if(e)e.style.display=NDOT?'block':'none';},function(){});};
  /* 넘어가는 화면(레벨·순위 / 내 현황 / 공지) — 맨 위 ← 뒤로(교재 채점과 같은 모양) + 묶음 안 전환 칩 */
  var GG=['퀘스트·순위',[['game','퀘스트·시즌'],['rank','순위표']]],GM2=['내 기록',[['stat','공부 현황'],['book','진도 현황'],['log','채점 기록']]],WK2=['약점 연습',[['note','실수 노트'],['req','문제 요청']]],GRP={game:GG,rank:GG,goal:['목표',[]],stat:GM2,book:GM2,log:GM2,notice:['공지·학원 일정',[]],note:WK2,req:WK2};
  var meBar=function(){var o=ot(),q=String(V().QM||''),PX=/^wr_(note|req)$/.test(q)?'wr_':'me_',k=PX==='wr_'?q.slice(3):q.replace(/^me_?/,'');if(!o||(PX==='me_'&&q.indexOf('me')!==0)||!GRP[k]||o.querySelector('#shMeBar'))return;var g=GRP[k];
    var d=document.createElement('div');d.id='shMeBar';d.style.cssText='flex:none';d.innerHTML='<div class="card" style="margin-bottom:8px;padding:8px 10px"><div style="display:flex;gap:8px;align-items:center">'+(g[1].length?'<div class="sh-tb" style="flex:1;min-width:0;margin:0;font-family:\'Jua\',var(--bzF,sans-serif)">'+g[1].map(function(x){return '<button data-mk="'+x[0]+'"'+(x[0]===k?' class="on"':'')+'>'+x[1]+'</button>';}).join('')+'</div>':'<div class="big" style="flex:1;font-size:17px">'+g[0]+'</div>')+'</div></div>';
    /* 형 12-23 05:04 「퀘스트·순위 틀이 깨지고 스크롤이 막혀 밑이 안 보임」 — 들어가는 화면은 늘 위아래 스크롤(첫 화면만 막음) */
    o.insertBefore(d,o.firstChild);if(g===GM2&&!o.querySelector('#shMeFt')){var ft=document.createElement('div');ft.id='shMeFt';ft.style.cssText='text-align:center;font-size:13px;color:#8a90a0;padding:14px 0 24px';ft.innerHTML='<a href="#" data-ft="ty">📝 나 소개</a> · <a href="#" data-ft="fb">💡 불편해요</a> · <a href="#" data-ft="hp">❓ 사용법</a>';o.appendChild(ft);ft.querySelectorAll('[data-ft]').forEach(function(a){a.onclick=function(e){e.preventDefault();var t=a.getAttribute('data-ft');if(t==='ty')H().svy();else{var x=document.getElementById(t==='fb'?'qFb':'qHelp');if(x)x.click();}};});}d.querySelectorAll('[data-mk]').forEach(function(b){b.onclick=function(){var nk=b.getAttribute('data-mk');if(nk!==k)H().gGo(PX+nk);};});
    if(PX==='wr_')return;/* 약점 연습은 웹 뒤로 버튼 그대로(전 단계로) */var hb=document.getElementById('hBack');if(hb){hb.style.display='inline-block';hb.textContent='🏠 홈';hb.onclick=function(){home();};}};
  function home(){var o=ot();if(!o||!on())return false;document.body.classList.remove('apph');fab(false);
   try{var t=document.getElementById('hTtl');if(t)t.textContent='🏠 오늘';var hb=document.getElementById('hBack');if(hb)hb.style.display='none';}catch(e){}
   var X=V().CTX||{},m=mn(),d=new Date(),wd='일월화수목금토'[d.getDay()],a=m.arr,n=hwN(),S9=H().self9();
   var I=function(k){return '<span class="i">'+IC(k)+'</span>';};
   var h='<div class="ap" id="shHome"><div class="ap-me"><button class="ap-ani" id="shAni" style="background:'+GMC().c+'" title="내 동물·내 색 바꾸기">'+GMC().a+'</button><button class="ap-k ap-lv" id="shLvR"><span>'+(LVT?E(LVT):'레벨 · 이번 주 순위')+'</span>'+(GMC().st?'<b class="ap-st">🔥'+GMC().st+'일</b>':'')+'<b>›</b></button></div>'+
    '<div class="ap-at"><button class="ap-k'+(arrd()?' on':'')+'" id="shArr">'+I('arr')+'출석'+(arrd()?'<small>'+hm(a.at)+' · '+lateTxt(a)+'</small>':'')+'</button><button class="ap-k'+(m.at_end?' dn':'')+'" id="shLv">'+I('home')+'하원'+(m.at_end?'<small>'+hm(m.at_end)+' ✓</small>':'')+'</button></div>';
   /* 12-24 비서 형 「출석 누르면 뜨는 오늘 학교에서(없어·시험·수행) 빼」 → 뺌 */
   if(ST.miss&&ST.miss.length&&!m.at_end)h+='<div class="sh-ms"><span>잠깐! 오늘 아직 안 넣은 게 있어요</span>'+ST.miss.map(function(x){return '<button data-ms="'+x[0]+'">· '+E(x[2])+'</button>';}).join('')+'</div>';
   else if(ST.lv&&!m.at_end)h+='<div class="sh-lv"><span class="sh-t">남아서 할 거 있어요?</span><div class="sh-g3">'+[['','없음'],['hw','숙제 마무리'],['wr','오답 마무리']].map(function(a){var SY=Array.isArray(m.stay)?m.stay:(m.stay?String(m.stay).split(','):[]),on=a[0]?SY.indexOf(a[0])>=0:!SY.length;return '<button data-sy="'+a[0]+'"'+(on?' style="background:#1e3a5f;color:#fff;border-color:#1e3a5f"':'')+'>'+a[1]+'</button>';}).join('')+'</div><span class="sh-t">오늘 수업 태도 <small>하나 고르면 하원</small></span><div class="sh-g3 sh-g9">'+S9.map(function(s9){return '<button data-sf="'+s9[0]+'"><i>'+s9[1]+'</i>'+E(s9[2])+'</button>';}).join('')+'</div></div>';
   h+='<button class="ap-k ap-hw" id="shHw">'+I('hw')+'<span>숙제 얼마나 했어요?'+(n?' <small>· '+n+'권 넣음</small>':'')+'</span><b>›</b></button>'+
    '<div class="ap-g"><button class="ap-k c1" data-g="gr"><em>✅</em>교재 채점</button><button class="ap-k c2" data-g="wr" style="position:relative"><em>📕</em>교재 오답'+(window.__WRN?'<i class="wrn" style="position:absolute;top:6px;right:8px;min-width:20px;height:20px;padding:0 5px;border-radius:10px;background:#e24b4a;color:#fff;font:700 12px/20px sans-serif;font-style:normal;text-align:center">'+window.__WRN+'</i>':'')+'</button><button class="ap-k c3" data-g="wr_solve"><em>✏️</em>시험지 풀기</button><button class="ap-k c4" data-g="wr_exam"><em>📄</em>시험지 오답</button></div>'+
    '<div class="ap-g ap-g4"><button class="ap-k c5" data-me="me"><em>🎯</em>목표</button><button class="ap-k c6" data-g="me_stat"><em>📊</em>내 기록</button><button class="ap-k c7" data-g="wr_note"><em>🧩</em>약점 연습</button><button class="ap-k c8" data-g="wr_doc"><em>📸</em>학교 자료</button></div>'+/* 12-24 비서 형 「예전 것 하나도 안 빠뜨리고 바깥으로 · 내 현황 = 목표 · 합친 건 안에서 탭」 */
    '<div class="ap-ic ap-ic4"><button class="ap-k c9" data-g="sch"><em>📅</em>빠지는 날</button><button class="ap-k c10" id="shNt"><em>📢</em>공지<i id="shNd" class="dot"'+(NDOT?'':' style="display:none"')+'></i></button><button class="ap-k c11" id="shCh"><em>💬</em>톡방<i id="shUn"'+(UNR?'':' style="display:none"')+'>'+UNR+'</i></button><button class="ap-k c12" id="shGm"><em>🎮</em>게임</button></div></div>';
   o.className='';o.innerHTML=h;window.scrollTo(0,0);document.body.classList.add('shH');apTheme();/* 형 12-24 05:41 「내 폰에선 스크롤 생김」 → 홈을 화면 높이에 딱 맞춤, 큰 칸 4개가 줄어들며 맞춤 */if(!window.__hmLock){window.__hmLock=1;document.addEventListener('touchmove',function(e){if(document.body.classList.contains('shH')&&document.getElementById('shHome')&&!(e.target.closest&&e.target.closest('.bzModal,#gModal,[data-scroll]')))e.preventDefault();},{passive:false});}if(!window.__gmOn){window.__gmOn=1;window.addEventListener('bzgm',function(){if(document.getElementById('shHome'))home();});}var apFit=function(){var sh=document.getElementById('shHome');if(!sh)return;var t=sh.getBoundingClientRect().top+window.scrollY,H0=(window.visualViewport?window.visualViewport.height:window.innerHeight);sh.style.height=Math.max(420,Math.floor(H0-t-4))+'px';sh.style.overflow='hidden';};apFit();setTimeout(apFit,120);setTimeout(apFit,600);if(!window.__apFitOn){window.__apFitOn=1;window.addEventListener('resize',function(){setTimeout(apFit,60);});}try{window.dispatchEvent(new Event('resize'));}catch(e){}
   o.querySelector('#shCh').onclick=function(){talk();};
   o.querySelector('#shGm').onclick=function(){ST.miss=null;ST.lv=false;H().gGo('wr_game');};
   try{var tt=document.getElementById('hTtl');if(tt)tt.innerHTML='<span class="hd">'+(d.getMonth()+1)+'/'+d.getDate()+' ('+wd+')</span><span class="hn">'+E(X.name||'')+'</span>';try{H().dd&&H().dd();}catch(e){}window.dispatchEvent(new Event('resize'));}catch(e){}
   var doArr=function(btn){if(arrd()){toast('출석 '+hm(mn().arr.at)+' · '+lateTxt(mn().arr));return;}var st=H().sched(),nw=new Date(),nm=nw.getHours()*60+nw.getMinutes(),late=(st!=null&&nm>st)?Math.min(180,nm-st):0,ar={late:late,at:nw.toISOString(),src:'app'};
    sv({arr:ar},function(){toast('출석 '+hm(ar.at)+' · '+lateTxt(ar));if(ST.miss)ST.miss=ST.miss.filter(function(x){return x[0]!=='arr';});home();},btn);};
   o.querySelector('#shArr').onclick=function(){doArr(this);};
   o.querySelector('#shLv').onclick=function(){if(mn().at_end){toast('하원 '+hm(mn().at_end)+' ✓');return;}if(ST.lv||(ST.miss&&ST.miss.length)){ST.lv=false;ST.miss=null;home();return;}var b=this;b.disabled=true;H().miss(function(L){b.disabled=false;ST.miss=L.length?L:null;ST.lv=!L.length;home();});};
   o.querySelectorAll('[data-ms]').forEach(function(b){b.onclick=function(){var k=b.getAttribute('data-ms');if(k==='arr')doArr(b);else if(k==='hw'||k==='hwt')hwSheet();else{ST.miss=null;H().hmGo(k);}};});
   o.querySelectorAll('[data-sf]').forEach(function(b){b.onclick=function(){var k=b.getAttribute('data-sf'),now=new Date().toISOString(),learn=[],hw=[];
    try{H().plan().forEach(function(x){var to=function(v){var q=parseInt(String(v).replace(/[^0-9~\-]/g,'').split(/[~\-]/).pop(),10);return isNaN(q)?null:q;};if(x.learn){var it={book:x.book,range:String(x.learn)+(/쪽/.test(x.learn)?'':'쪽')};if(to(x.learn)!=null)it.to=to(x.learn);learn.push(it);}if(x.hw){var i2={book:x.book,range:String(x.hw)+(/쪽/.test(x.hw)?'':'쪽')};if(to(x.hw)!=null)i2.to=to(x.hw);hw.push(i2);}});}catch(e){}
    var dd={at_end:now,leave_at:now,learn:learn,hw:hw,self:k,selfs:[k],self_auto:false};if(!learn.length&&!hw.length)dd.no_prog=true;
    H().miss(function(L){if(L.length){ST.lv=false;ST.miss=L;home();return;}sv(dd,function(){ST.lv=false;toast('하원 '+hm(now)+' · 조심히 가요');home();},b);});};});
   o.querySelector('#shHw').onclick=function(){hwSheet();};
   o.querySelectorAll('[data-sc]').forEach(function(b){b.onclick=function(){var v=b.getAttribute('data-sc');sv({school:[v]},function(){ST.schX=1;toast('저장했어요');home();},b);};});
   o.querySelectorAll('[data-sy]').forEach(function(b){b.onclick=function(){var k=b.getAttribute('data-sy'),SY=Array.isArray(mn().stay)?mn().stay.slice():(mn().stay?String(mn().stay).split(','):[]),v=k?SY:[];if(k){var ix=v.indexOf(k);if(ix>=0)v.splice(ix,1);else v.push(k);}sv({stay:v},function(){home();},b);};});
   o.querySelector('#shNt').onclick=function(){NDOT=0;try{localStorage.setItem(ntK(),NSIG);}catch(e){}H().gGo('me_notice');};
   o.querySelector('#shLvR').onclick=function(){H().gGo('me_game');};o.querySelector('#shAni').onclick=function(){try{H().gPick();}catch(e){}};
   o.querySelector('[data-me]').onclick=function(){H().gGo('me_goal');};/* 12-24 비서 형 「내 현황 누르니 옛 목록」 → 옛 6칸 말고 바로 목표·공부 현황·진도 현황·채점 기록 칩 화면 */
   o.querySelectorAll('[data-g]').forEach(function(b){b.onclick=function(){var g=b.getAttribute('data-g'),h0=H();ST.miss=null;ST.lv=false;if(g==='gr'||g==='wr')h0.hmGo(g);else h0.gGo(g);};});
   unr();topLoad();return true;}
  /* 숙제 얼마나 했어요? — 형 04:45 「밑에서 올라오는 창 말고 교재 채점·오답처럼 화면 전환으로 통일」
     ← 뒤로(교재 채점과 같은 자리·모양) · 탭(시험대비[시험 기간 아니면 꺼짐]·진도1·진도2) · 책마다 % · 숙제 시간(웹 숙제 화면과 같은 칸 study_min) · 저장 → 첫 화면 */
  function hwSheet(){var o=ot();if(!o)return;fab(true);var BK=books(),m=mn(),old={};(m.hwc||[]).forEach(function(x){if(x)old[x.book]=x;});
   BK.forEach(function(x){var p=old[x.book];x.pct=(p&&!p.nohw&&p.pct!=null)?p.pct:null;x.nohw=!!(p&&p.nohw);});
   var TM=(m.study_min!=null)?+m.study_min:null,TMS=[[30,'30분'],[60,'1시간'],[90,'1시간 반'],[120,'2시간'],[150,'2시간+']];
   var inT=function(x,g){return g==='t0'?(x.g!=='ex'&&x.g!=='t1'):x.g===g;},TB=[['ex','시험대비'],['t0','진도1'],['t1','진도2']],cur=(BK.filter(function(x){return x.pct==null&&!x.nohw;})[0]||BK[0]||{g:'t0'}).g;if(cur!=='ex'&&cur!=='t1')cur='t0';if(cur==='ex'&&!exOn())cur='t0';
   try{var t=document.getElementById('hTtl');if(t)t.textContent='📌 숙제 얼마나 했어요?';var hb=document.getElementById('hBack');if(hb){hb.style.display='inline-block';hb.textContent='🏠 홈';hb.onclick=function(){bye();};}}catch(e){}
   /* 형 12-23 04:59 「저장 버튼들 다 빼고 실시간으로」 — 누르고 1.5초 뒤 저장(stu_submit = 오늘 기록 한 줄 덮어쓰기 · 학부모 알림 줄도 같은 줄을 고쳐 씀 → 여러 번 불려도 안 쌓임) · ← 뒤로·앱 숨길 때 한 번 더 · 실패 = 자동 다시 */
   var AT=null,AB=0,AD=0,ST2=function(t){var e=document.getElementById('hwSt');if(e)e.textContent=t||'';};
   var auto=function(){AD=1;clearTimeout(AT);ST2('저장 중…');AT=setTimeout(function(){save();},1500);};
   var flush=function(){if(AD){clearTimeout(AT);save();}};
   var vh=function(){if(document.visibilityState==='hidden')flush();};document.addEventListener('visibilitychange',vh);
   var bye=function(){flush();document.removeEventListener('visibilitychange',vh);home();};
   var save=function(n){var P=BK.filter(function(x){return x.pct!=null||x.nohw;});if(!P.length&&TM==null){AD=0;return;}if(AB){AD=1;return;}var dd={};
     if(P.length)dd.hwc=(m.hwc||[]).filter(function(x){return x&&!BK.some(function(y){return y.book===x.book;});}).concat(P.map(function(y){var r={book:y.book,range:y.range,pct:y.pct};if(y.nohw){r.pct=null;r.nohw=true;}return r;}));
     if(TM!=null)dd.study_min=TM;if(!m.at_start)dd.at_start=new Date().toISOString();
     AD=0;AB=1;var d2=Object.assign({},dd);try{var dv=H().LS('bzs_dev');if(dv)d2.dev=dv;}catch(e){}
     R('stu_submit',{p_code:V().CODE,p_data:d2}).then(function(r){AB=0;if(r.error||r.data!==true)throw 0;Object.keys(dd).forEach(function(k){m[k]=dd[k];});if(ST.miss)ST.miss=null;ST2(AD?'저장 중…':'저장됨 ✓');if(AD)save();},function(){return Promise.reject();}).catch(function(){AB=0;AD=1;n=(n||0)+1;ST2('저장 안 됨 — 다시 하는 중');if(n<=8)AT=setTimeout(function(){save(n);},Math.min(30000,2000*n));});};
   var draw=function(){var L=BK.filter(function(x){return inT(x,cur);}).slice(0,3);
    o.innerHTML='<div class="sh" id="shHw2" style="min-height:0;background:transparent">'+
     '<div class="sh-sh" style="border-radius:16px;animation:none;max-width:none;padding:14px;margin:0 0 12px"><div class="sh-tb">'+TB.map(function(t){var off=t[0]==='ex'&&!exOn();return '<button data-t="'+t[0]+'"'+(cur===t[0]?' class="on"':'')+(off?' disabled':'')+'>'+t[1]+(off?'<small style="font-size:11px"> (시험 기간)</small>':'')+'</button>';}).join('')+'</div>'+
     (L.length?L.map(function(x){var i=BK.indexOf(x);return '<div class="sh-b"><span>'+E(x.book)+' <small>'+E(x.range)+'</small></span><div>'+[0,25,50,75,100].map(function(p){return '<button data-i="'+i+'" data-p="'+p+'"'+(!x.nohw&&x.pct===p?' class="on"':'')+'>'+p+'%</button>';}).join('')+'</div></div>';}).join(''):'<div class="sh-e">이 탭엔 숙제가 없어요</div>')+'</div>'+
     '<div class="sh-sh" style="border-radius:16px;animation:none;max-width:none;padding:14px;margin:0 0 12px"><div class="sh-b"><span>숙제하는 데 얼마나 걸렸어요?</span><div>'+TMS.map(function(t){return '<button data-tm="'+t[0]+'"'+(TM===t[0]?' class="on"':'')+' style="font-size:13.5px;padding:0 2px">'+t[1]+'</button>';}).join('')+'</div></div></div>'+
     '<div id="hwSt" style="text-align:center;font-size:13px;color:#8a90a0;min-height:18px">누르면 바로 저장돼요</div></div>';
    /* 12-24 비서 형 「위에 🏠 홈 있는데 뒤로가 또 있어」 → 화면 안 ← 뒤로 뺌(위 🏠 홈이 같은 일: 저장하고 홈) */
    o.querySelectorAll('[data-tm]').forEach(function(b){b.onclick=function(){TM=+b.getAttribute('data-tm');draw();auto();};});
    o.querySelectorAll('[data-t]').forEach(function(b){b.onclick=function(){cur=b.getAttribute('data-t');draw();};});
    o.querySelectorAll('[data-p]').forEach(function(b){b.onclick=function(){var x=BK[+b.getAttribute('data-i')];x.nohw=false;x.pct=+b.getAttribute('data-p');var y=window.scrollY;draw();window.scrollTo(0,y);auto();};});};
   draw();window.scrollTo(0,0);}
  /* 붙이기 — 옛 첫 화면(lobby)이 그려질 때마다 이 화면으로 · 채점·오답·시험지에서 ← 돌아오면 다시 여기 */
  var h0=H();if(!h0)return;
  h0.hook('lobby',function(orig){return function(){if(!on())return orig.apply(this,arguments);if(!home())return orig.apply(this,arguments);};});
  var isOld=function(o){var q=String(V().QM||'');if(q!=='wrong'&&q!=='me'&&/^(me|wr|wrong|notice|exam|grade|ask)/.test(q))return false;/* 12-24: 옛 6칸(시험지·내 현황 첫 화면)으로 돌아오면 앱 홈 *//* 12-24 비서: 옛 시험지 6칸(wrong 첫 화면)은 앱에선 홈으로 *//* 내 현황 6칸(hmw)은 옛 화면 그대로 */return o&&!o.querySelector('#shHome')&&(o.classList.contains('hmw')||o.querySelector('.lob'))&&!o.querySelector('.bzu');};
  var ag=function(){try{var o=ot();if(o&&!o.querySelector('#shHome')&&document.body.classList.contains('shH')){document.body.classList.remove('shH');try{window.dispatchEvent(new Event('resize'));}catch(e){}}if(on()&&isOld(o))home();else if(o&&!o.querySelector('#shHome')&&on()){if(o.querySelector('.bzu'))fab(false);else fab(true);}try{var hb=document.getElementById('hBack');if(hb&&/현관/.test(hb.textContent))hb.textContent='🏠 홈';}catch(e){}/* 형 05:22 「옛 거 대비 항목이 너무 많이 빠졌어」 → 들어가는 화면은 웹 화면 그대로(앱 전용 머리줄 meBar 안 붙임) · 형 12-24 05:25 「약점 연습에 탭이 없어」 → 실수 노트·문제 요청만 탭 줄 붙임(웹에 탭이 없는 묶음) *//* 형 12-24 05:30 「약점 연습에서 거꾸로 나오면 탭 줄이 남고 전 단계로 안 감」 → 실수 노트·문제 요청 화면일 때만 붙이고, 아니면 뗌 */var tt0=(document.getElementById('hTtl')||{}).textContent||'';if(/^wr_(note|req)$/.test(String(V().QM||''))&&/실수 노트|문제 요청/.test(tt0))meBar();else{var mb=document.getElementById('shMeBar');if(mb&&mb.parentNode)mb.parentNode.removeChild(mb);}}catch(e){}};
  ag();setTimeout(ag,700);setTimeout(ag,1800);
  try{var MO=new MutationObserver(function(){if(MO._b)return;MO._b=1;setTimeout(function(){MO._b=0;ag();},30);});var o0=ot();if(o0)MO.observe(o0,{attributes:true,attributeFilter:['class'],childList:true});}catch(e){}
  setInterval(function(){if(document.getElementById('shHome'))unr();},30000);
  return;}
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
 function tapArr(btn){var a={late:0,at:new Date().toISOString(),src:'app'};save({arr:a},function(){if(btn){btn.classList.add('done');btn.innerHTML='<span class="ck">✓</span><b>'+hm(a.at)+' 출석 완료</b>';}
   toast('🏫 '+hm(a.at)+' 출석! 부모님께 알림이 가요');setTimeout(today,1100);},btn);}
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
