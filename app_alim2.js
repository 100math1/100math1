/* 학생폰 앱 — 📒 알림장 주간·월간 v1 (12-23 본부 견본)
   이미 DB 에 있는 사실만 모아 보여 줌(rpc par_alim_week / par_alim_month): 출석·지각·하원·공부 시간·숙제 %·테스트·쌤이 보낸 알림장 원문.
   AI 가 새로 쓰는 문구 없음(약속·칭찬 자동 생성 금지 규칙 그대로). 매일 칸은 원래 코드(index.html v1.40)가 그림. */
(function(){
  function boot(){
    var box=document.getElementById('alBox'),lst=document.getElementById('alList');
    if(!box||!lst){return setTimeout(boot,800);}
    var chips=box.querySelectorAll('div > span');
    var bar=null;Array.prototype.forEach.call(chips,function(s){if(/매일/.test(s.textContent))bar=s.parentNode;});
    if(!bar)return;
    var sp=bar.querySelectorAll('span');if(sp.length<3)return;
    var cD=sp[0],cW=sp[1],cM=sp[2];cW.textContent='주간';cM.textContent='월간';
    var ON='background:#1e3a5f;color:#fff;border-radius:16px;padding:6px 12px;font-size:14px;font-weight:700;cursor:pointer',
        OFF='background:#e3e6ee;color:#4b5263;border-radius:16px;padding:6px 12px;font-size:14px;cursor:pointer';
    var mode='d',off=0;lst.style.paddingBottom='calc(20px + env(safe-area-inset-bottom))';
    var HIDED=false;try{HIDED=localStorage.getItem('bz_pnew')==='1';}catch(e){}/* 12-28 형 「알림장엔 매일 알림장 빼고 주간·월간만 — 매일 건 첫 화면 오늘 칸이 대신」 (새 학부모 화면 켠 폰만) */
    function paint(){cD.style.cssText=mode==='d'?ON:OFF;cW.style.cssText=mode==='w'?ON:OFF;cM.style.cssText=mode==='m'?ON:OFF;if(HIDED)cD.style.display='none';}
    function g(k){try{return localStorage.getItem(k)}catch(e){return null}}
    function esc(t){return String(t==null?'':t).replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
    var WD='일월화수목금토';
    function ymd(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
    function base(){var t=new Date();if(mode==='w'){t.setDate(t.getDate()+off*7);}else{t=new Date(t.getFullYear(),t.getMonth()+off,1);}return ymd(t);}
    function md(s){var d=new Date(s+'T00:00:00');return (d.getMonth()+1)+'/'+d.getDate()+'('+WD[d.getDay()]+')';}
    function card(h){return '<div style="background:#fff;border-radius:14px;padding:12px 14px;margin:8px 0;box-shadow:0 1px 3px rgba(0,0,0,.07)">'+h+'</div>';}
    function stat(k,v,u){return '<div style="flex:1;min-width:72px;text-align:center;padding:6px 2px"><div style="font-size:22px;font-weight:800;color:#1e3a5f">'+(v==null?'–':esc(v))+'<span style="font-size:13px;font-weight:400">'+(v==null?'':u)+'</span></div><div style="font-size:12.5px;color:#6b7280">'+k+'</div></div>';}
    function hwline(hw){if(!hw||!hw.length)return '';var a=hw.filter(function(x){return !x.nohw});if(!a.length)return '<span style="color:#8a90a0">숙제 없음</span>';
      return a.map(function(x){return esc(x.book||'')+(x.range?' '+esc(x.range):'')+' <b>'+(x.pct==null?'–':esc(x.pct)+'%')+'</b>'}).join(' · ');}
    function draw(d){
      if(!d){lst.innerHTML=card('못 불러왔어요 — 잠시 뒤 다시');return;}
      var s=d.sum||{},h='';
      var nav='<div style="display:flex;align-items:center;justify-content:space-between;margin:6px 2px"><button data-mv="-1" style="border:0;background:#e3e6ee;border-radius:10px;padding:8px 12px;font-size:15px">◀</button><b style="color:#1e3a5f;font-size:15.5px">'+
        (mode==='w'?md(d.from)+' ~ '+md(d.to):(new Date(d.from+'T00:00:00').getFullYear())+'년 '+(new Date(d.from+'T00:00:00').getMonth()+1)+'월')+'</b><button data-mv="1" style="border:0;background:#e3e6ee;border-radius:10px;padding:8px 12px;font-size:15px"'+(off>=0?' disabled':'')+'>▶</button></div>';
      h+=nav;
      /* 12-28 비서 형 「쌤이 데일리에서 쓴 주간·월간 알림장이 금 20:00 · 월말 마지막 평일 20:00에 앱에 뜸」 → 그 기간 글을 맨 위에 */
      h+='<div id="apPost"></div>';
      (function(kind,from,to){var p=g('bzp_cur');if(!p||!window.SB)return;SB.rpc('par_alim_posts',{p_code:p,p_kind:kind}).then(function(r){var el=document.getElementById('apPost');if(!el)return;var L=(r&&r.data)||[],lo=kind==='week'?(function(){var t=new Date(to+'T00:00:00');t.setDate(t.getDate()-6);return t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2);})():from,x=L.filter(function(z){return z.s>=lo&&z.s<=to;})[0];
        if(x){el.innerHTML='<div style="background:#fff;border-radius:16px;padding:14px 15px;margin:8px 0;box-shadow:0 2px 8px rgba(30,58,95,.08);border-left:0"><div style="font-size:13px;color:#6b7280;margin-bottom:6px">📨 '+(kind==='week'?'주간':'월간')+' 알림장'+(x.who?' · '+esc(x.who)+' 쌤':'')+'</div><div style="white-space:pre-wrap;font-size:15.5px;line-height:1.7;color:#1c2033">'+esc(x.m)+'</div></div>';}
        else if(off===0)el.innerHTML='<div style="background:#fdf6e3;border-radius:14px;padding:12px 14px;margin:8px 0;font-size:14px;color:#7a5a12">'+(kind==='week'?'이번 주 알림장은 금요일 20:00에 올라와요':'이번 달 알림장은 그 달 마지막 평일 20:00에 올라와요')+'</div>';},function(){});})(mode==='w'?'week':'month',d.from,d.to);
      h+=card('<div style="display:flex;flex-wrap:wrap">'+stat('출석',s['출석'],'일')+stat('지각',s['지각'],'번')+stat('결석',s['결석'],'번')+stat('숙제 평균',s['숙제평균'],'%')+stat('공부 시간',s['공부분']==null?null:Math.round(s['공부분']/6)/10,'시간')+'</div><div style="font-size:12px;color:#8a90a0;margin-top:4px">출결 시각은 학원에 들어와서 버튼을 누르는 시간을 기준으로 하기 때문에 실제 시간과 차이가 있을 수 있습니다.</div>');
      var days=d.days||[];
      if(!days.length){h+=card('<div style="color:#8a90a0;text-align:center;padding:10px">이 기간 기록이 없어요</div>');}
      days.forEach(function(x){
        var line=[];
        if(x.arr)line.push('등원 '+esc(x.arr)+(x.late>0?' <span style="color:#c0392b">(지각 '+esc(x.late)+'분)</span>':''));
        if(x.leave)line.push('하원 '+esc(x.leave));
        if(x.att&&!x.arr)line.push(esc(x.att));
        if(x.study)line.push('공부 '+esc(x.study)+'분');
        var t='<div style="font-weight:800;color:#1e3a5f;font-size:15px">'+md(x.d)+'</div>';
        if(line.length)t+='<div style="font-size:14px;margin-top:3px">'+line.join(' · ')+'</div>';
        var hw=hwline(x.hw);if(hw)t+='<div style="font-size:14px;margin-top:3px">📚 '+hw+'</div>';
        if(x.tests&&x.tests.length)t+='<div style="font-size:14px;margin-top:3px">📝 '+x.tests.map(function(k){return esc(k.name||k.title||'')+' '+esc(k.score!=null?k.score:(k.pct!=null?k.pct+'%':''))}).join(' · ')+'</div>';
        if(x.score)t+='<div style="font-size:14px;margin-top:3px">📝 '+esc(x.score)+'</div>';
        if(x.m)t+='<div style="white-space:pre-wrap;font-size:14.5px;line-height:1.55;margin-top:6px;padding-top:6px;border-top:1px dashed #e3e6ee">'+esc(x.m)+(x.who?'<div style="font-size:12.5px;color:#8a90a0;margin-top:2px">— '+esc(x.who)+' 쌤</div>':'')+'</div>';
        h+=card(t);
      });
      lst.innerHTML=h;
      Array.prototype.forEach.call(lst.querySelectorAll('[data-mv]'),function(b){b.onclick=function(){if(b.disabled)return;off+=+b.getAttribute('data-mv');load();};});
    }
    function load(){
      var p=g('bzp_cur');if(!p||!window.SB){lst.innerHTML=card('학부모 코드로 들어와야 보여요');return;}
      lst.innerHTML='<div style="color:#8a90a0;padding:20px">불러오는 중…</div>';
      var f=mode==='w'?'par_alim_week':'par_alim_month',a={p_code:p};a[mode==='w'?'p_week_start':'p_month']=base();
      SB.rpc(f,a).then(function(r){draw(r&&r.data)},function(){draw(null)});
    }
    cW.onclick=function(){mode='w';off=0;paint();load();};
    cM.onclick=function(){mode='m';off=0;paint();load();};
    cD.onclick=function(){mode='d';paint();var f=document.getElementById('alFab');if(f&&f.onclick)f.onclick();};
    if(HIDED){paint();try{new MutationObserver(function(){if(box.style.display!=='none'&&mode==='d'){mode='w';off=0;paint();load();}}).observe(box,{attributes:true,attributeFilter:['style']});}catch(e){}}
    var fab=document.getElementById('alFab');if(fab){var o=fab.onclick;fab.onclick=function(){mode='d';paint();if(o)o.apply(this,arguments);};}
    paint();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else setTimeout(boot,300);
})();
