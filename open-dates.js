/* 열리는 날짜 잠금(12월 16일 교사 결정): 수업 날 전에는 학생 화면에 '아직 열리지 않은 별' 안내만 보여요.
   까닭: 주소 끝 낱말을 바꿔 다음 차시 프로그램을 미리 열어 본 아이가 있었어요. QR 주소는 워크북에 인쇄되어 바꿀 수 없어요.
   날짜는 아래 OPEN 표 한 곳에서만 고쳐요. "2026-12-17 08:00"처럼 쓰면 그 시각부터, 시각 없이 "2026-12-17"만 쓰면 그날 0시부터 열려요.
   올해는 수업 날 오전 8시에 열어요(12월 16일 교사 결정: 주소를 적어 가서 0시에 집에서 미리 여는 일을 막으려고).
   null이면 언제나 열려 있어요. 날짜가 지나면 계속 열려 있어서 '내 기록 보기'로 다시 볼 수 있어요.
   선생님 화면(?teacher + 비밀번호), 내 컴퓨터 미리 보기, claude.ai 사본에서는 잠그지 않아요.
   날짜는 태블릿 시계를 따라요(태블릿 날짜를 바꾸면 열릴 수 있어요).
   다음 회차나 다른 반이 쓸 때는 날짜를 새로 적거나 모두 null로 바꾸면 돼요. */
(function(){
  var OPEN={
    pixel:null,
    baobab:null,
    sheep:"2026-12-17 08:00",   // 7~8차시 목요일
    feed:"2026-12-18 08:00",    // 9~10차시 금요일
    lamp:"2026-12-21 08:00",    // 12~13차시 다음 주 월요일
    "lamp-basic":"2026-12-21 08:00", // 12~13차시 예비: 고르기 방식 원본(12-20부터 lamp/는 블록 코딩 판)
    speech:"2026-12-22 08:00",  // 17~18차시 다음 주 화요일
    hire:"2026-12-23 08:00",    // 22차시 다음 주 수요일
    echo:"2026-12-28 08:00"     // 25차시 12월 마지막 주 월요일(12-21 교사 결정: 이번 주는 23~24차시까지라 25차시는 다음 주. 원래 12-24 목요일이라 연휴에 미리 열릴 수 있었음)
  };
  function when(s){
    var m=/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{2}))?$/.exec(s||"");
    return m?new Date(+m[1],+m[2]-1,+m[3],+(m[4]||0),+(m[5]||0)):null;
  }
  function text(d){
    var t=(d.getMonth()+1)+"월 "+d.getDate()+"일";
    if(d.getHours()||d.getMinutes()){var h=d.getHours();t+=" "+(h<12?"오전 ":"오후 ")+((h%12)||12)+"시"+(d.getMinutes()?" "+d.getMinutes()+"분":"");}
    return t;
  }
  /* 첫 화면(선생님 차시 목록)에서 열리는 날짜를 보여 줄 때 써요 */
  window.LP_OPEN_INFO=function(key){var d=when(OPEN[key]);return d&&Date.now()<d.getTime()?text(d):"";};

  var m=/\/([a-z0-9-]+)\/(?:index\.html)?$/.exec(location.pathname);
  var key=m&&m[1], d=key&&when(OPEN[key]);
  if(!d||Date.now()>=d.getTime())return;
  if(!/github\.io$/.test(location.hostname)||window.LP_TEACHER)return;

  var html=document.documentElement;html.classList.add("lp-closed");
  var st=document.createElement("style");
  st.textContent="html.lp-closed body>*:not(#lpClosed):not([role=dialog]){display:none!important}"
    +"#lpClosed{position:fixed;inset:0;z-index:9998;display:flex;align-items:center;justify-content:center;padding:24px;background:var(--bg,#efe8d8);color:var(--ink,#2f3a2c);font-family:var(--body,sans-serif)}"
    +"#lpClosed .box{max-width:420px;width:100%;background:var(--paper,#fbf7ee);border:1px solid var(--line,#d8ceb6);border-radius:18px;padding:28px 24px;text-align:center;display:flex;flex-direction:column;gap:12px;line-height:1.6;word-break:keep-all}"
    +"#lpClosed .star{font-size:3rem;line-height:1;color:#e0a92a}"
    +"#lpClosed h1{margin:0;font-family:var(--display,cursive);font-size:2rem;line-height:1.2}"
    +"#lpClosed p{margin:0;font-size:1.05rem}#lpClosed .day{font-weight:bold;font-size:1.2rem}#lpClosed .sub{color:var(--muted,#6c7462);font-size:.95rem}";
  (document.head||html).appendChild(st);
  /* 잠긴 화면에서는 새로 고침 경고가 뜨지 않게 해요(이 파일이 프로그램보다 먼저 읽혀서, 프로그램의 경고보다 먼저 막을 수 있어요) */
  window.addEventListener("beforeunload",function(e){e.stopImmediatePropagation();},true);
  function show(){
    if(document.getElementById("lpClosed"))return;
    var c=document.createElement("div");c.id="lpClosed";
    c.innerHTML='<div class="box"><div class="star" aria-hidden="true">✦</div><h1>아직 열리지 않은 별이에요</h1>'
      +'<p>이 별은 <span class="day"></span>에 열려요.</p>'
      +'<p class="sub">그날 수업 시간에 친구들과 함께 처음 만나요. 조금만 기다려 주세요!</p></div>';
    c.querySelector(".day").textContent=text(d);
    document.body.appendChild(c);
  }
  if(document.body)show();else document.addEventListener("DOMContentLoaded",show);
  /* 열리는 시각이 되면 저절로 다시 불러와요 */
  var t=setInterval(function(){if(Date.now()>=d.getTime()){clearInterval(t);location.reload();}},30000);
})();
