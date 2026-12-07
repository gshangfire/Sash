{
  const esc=v=>String(v).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));

  const ITEMS=[
    {c:"샷시 교체",n:"발코니 이중창",d:"거실·방 앞 발코니 바깥창을 이중창으로 교체합니다.",fit:"외풍과 결로가 심한 구축 아파트",t:"문의 많음"},
    {c:"샷시 교체",n:"거실·방 내창",d:"발코니 안쪽 창을 바꿔 단열과 방음을 한 번 더 잡습니다.",fit:"확장하지 않은 세대"},
    {c:"샷시 교체",n:"주방·욕실 소형창",d:"작은 창도 같은 날 함께 교체할 수 있습니다.",fit:"곰팡이가 잘 생기는 욕실"},
    {c:"발코니 확장",n:"확장 부위 창호",d:"확장한 거실·방의 외기창을 단열 성능 높은 창으로 시공합니다.",fit:"확장 공사와 창 교체를 함께 할 때"},
    {c:"발코니 확장",n:"터닝도어·폴딩도어",d:"발코니와 실내 사이를 넓게 열고 닫을 수 있는 문입니다.",fit:"발코니를 일부만 터서 쓸 때"},
    {c:"시스템 창호",n:"틸트앤턴 시스템창",d:"안쪽으로 젖혀 환기하고, 문처럼 열어 청소하는 방식입니다.",fit:"기밀과 방음을 가장 중시할 때"},
    {c:"시스템 창호",n:"리프트 슬라이딩 도어",d:"큰 창을 들어 올려 미는 방식으로 닫으면 밀착됩니다.",fit:"넓은 거실 전면창"},
    {c:"부분 교체",n:"유리만 교체",d:"프레임은 두고 복층·로이 유리로 바꿉니다.",fit:"프레임 상태가 괜찮을 때"},
    {c:"부분 교체",n:"방충망·롤러·손잡이",d:"찢어진 방충망, 뻑뻑한 롤러, 헛도는 잠금장치를 교체합니다.",fit:"창은 멀쩡하고 부속만 낡았을 때"}
  ];
  const CATS=["전체",...new Set(ITEMS.map(i=>i.c))];
  const tabs=document.getElementById("tabs"),items=document.getElementById("items");
  let cat="전체";
  function renderList(){
    tabs.innerHTML=CATS.map(c=>`<button class="tab" type="button" data-c="${esc(c)}" aria-pressed="${c===cat}">${esc(c)}</button>`).join("");
    items.innerHTML=ITEMS.filter(i=>cat==="전체"||i.c===cat).map(i=>`<article class="item"><h3>${esc(i.n)}${i.t?`<span class="tag">${esc(i.t)}</span>`:""}</h3><p>${esc(i.d)}</p><dl><dt>분류</dt><dd>${esc(i.c)}</dd><dt>추천</dt><dd>${esc(i.fit)}</dd></dl></article>`).join("");
  }
  tabs.addEventListener("click",e=>{const b=e.target.closest(".tab");if(!b)return;cat=b.dataset.c;renderList();const f=[...tabs.children].find(x=>x.dataset.c===cat);if(f)f.focus()});
  renderList();

  const live=document.getElementById("live"),dot=document.getElementById("dot");
  function tick(){const d=new Date(),h=d.getHours(),day=d.getDay();const on=day>=1&&day<=6&&h>=9&&h<18;live.textContent=on?"지금 상담 가능 · 18시까지":"상담 시간 외 · 문자 남겨 주세요";dot.style.background=on?"#2fae5b":"#9aa7ad"}
  tick();const timer=setInterval(tick,30000);
  document.getElementById("yr").textContent=new Date().getFullYear();

  const ns="http://www.w3.org/2000/svg";
  const tw=document.getElementById("towerwins");
  for(const [x0,y0] of [[40,200],[950,230]]){for(let r=0;r<7;r++){for(let c=0;c<4;c++){const u=document.createElementNS(ns,"use");u.setAttribute("href","#win");u.setAttribute("x",x0+c*56);u.setAttribute("y",y0+r*64);tw.appendChild(u)}}}
  const ticks=document.getElementById("ticks");
  for(let x=400;x<=806;x+=10){const l=document.createElementNS(ns,"line");l.setAttribute("x1",x);l.setAttribute("x2",x);l.setAttribute("y1",486);l.setAttribute("y2",x%50===0?498:492);ticks.appendChild(l)}

  const KINDS=["아파트","빌라","단독주택","상가·사무실"];
  const PARTS=["발코니 전체","거실 창","방 창","주방 창","욕실 창","방충망·부속만"];
  const SIGNS=["결로·곰팡이","외풍","소음","잘 안 열림·잠금 불량","유리 사이 김 서림","20년 가까이 교체 안 함"];
  const DEF={kind:"아파트",size:32,gu:"상록구",dong:"사동",parts:["발코니 전체","거실 창"],signs:["결로·곰팡이","외풍"],when:"1개월 안"};
  const KEY="dongyang-quote";
  let st=JSON.parse(JSON.stringify(DEF));
  try{const v=JSON.parse(localStorage.getItem(KEY)||"null");if(v&&typeof v==="object")st=Object.assign(st,v)}catch(e){}
  const $=id=>document.getElementById(id);
  const chip=(name,type,v,on)=>`<label><input type="${type}" name="${name}" value="${esc(v)}"${on?" checked":""}>${esc(v)}</label>`;
  function buildForm(){
    $("kind").innerHTML=KINDS.map(k=>chip("kind","radio",k,st.kind===k)).join("");
    $("parts").innerHTML=PARTS.map(k=>chip("parts","checkbox",k,st.parts.includes(k))).join("");
    $("signs").innerHTML=SIGNS.map(k=>chip("signs","checkbox",k,st.signs.includes(k))).join("");
    $("size").value=st.size;$("gu").value=st.gu;$("dong").value=st.dong;$("when").value=st.when;
  }
  function read(){
    const f=$("form");
    st.kind=(f.querySelector("input[name=kind]:checked")||{}).value||"";
    st.parts=[...f.querySelectorAll("input[name=parts]:checked")].map(i=>i.value);
    st.signs=[...f.querySelectorAll("input[name=signs]:checked")].map(i=>i.value);
    st.size=$("size").value;st.gu=$("gu").value;st.dong=$("dong").value.trim();st.when=$("when").value;
  }
  function out(){
    const n=st.signs.length;
    $("bar").style.width=Math.min(100,n/4*100)+"%";
    $("verdict").textContent=n>=3?"증상이 여러 개예요. 프레임과 유리를 함께 교체하는 쪽을 검토해 보세요.":n>=1?"실측 때 해당 부위를 먼저 확인해 드려요.":"증상이 없다면 부분 교체나 점검만으로 충분할 수 있어요.";
    const size=st.size?`${st.size}평`:"평형 미정";
    const lines=["[동양기업 창호 견적 문의]",`주거 형태: ${st.kind||"미선택"} ${size}`,`위치: 안산시 ${st.gu} ${st.dong||""}`.trim(),`교체 희망: ${st.parts.length?st.parts.join(", "):"상담 후 결정"}`,`현재 증상: ${n?st.signs.join(", "):"특별히 없음"}`,`희망 시기: ${st.when}`,"방문 실측 가능한 날짜를 알려 주세요."];
    $("out").textContent=lines.join("\n");
    try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}
  }
  $("form").addEventListener("input",()=>{read();out()});
  $("form").addEventListener("change",()=>{read();out()});
  $("form").addEventListener("submit",e=>e.preventDefault());
  $("reset").addEventListener("click",()=>{st=JSON.parse(JSON.stringify(DEF));buildForm();out();$("copied").textContent=""});
  $("copy").addEventListener("click",async()=>{
    const t=$("out").textContent;
    try{await navigator.clipboard.writeText(t);$("copied").textContent="복사했어요. 문자나 메신저에 붙여 넣어 보내 주세요."}
    catch(e){const r=document.createRange();r.selectNodeContents($("out"));const s=getSelection();s.removeAllRanges();s.addRange(r);$("copied").textContent="자동 복사가 막혀 있어요. 선택된 글을 길게 눌러 복사해 주세요."}
  });
  buildForm();out();
}
