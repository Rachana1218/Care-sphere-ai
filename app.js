const T={
en:{role:"Elderly user",meds:"Today's medicines",readings:"Health readings",appts:"Appointments",mood:"How are you feeling?",timeline:"Wellbeing timeline",share:"Share with caregiver",rx:"Prescription explainer",explain:"Explain",taken:"Mark taken",
 bp:"Blood pressure",sugar:"Blood sugar",hr:"Heart rate",steps:"Steps",
 s:["Medicines","Readings","Mood","Appointments"],
 rxText:"Metformin 500 mg helps control blood sugar. Take 1 tablet in the morning and 1 at night, after food. (Demo only. Follow your doctor's advice.)"},
te:{role:"వృద్ధ వినియోగదారు",meds:"ఈ రోజు మందులు",readings:"ఆరోగ్య కొలతలు",appts:"అపాయింట్‌మెంట్లు",mood:"మీకు ఎలా ఉంది?",timeline:"శ్రేయస్సు టైమ్‌లైన్",share:"సంరక్షకునితో పంచుకోండి",rx:"ప్రిస్క్రిప్షన్ వివరణ",explain:"వివరించండి",taken:"తీసుకున్నాను",
 bp:"రక్తపోటు",sugar:"రక్తంలో చక్కెర",hr:"హృదయ స్పందన",steps:"అడుగులు",
 s:["మందులు","కొలతలు","మానసిక స్థితి","అపాయింట్‌మెంట్లు"],
 rxText:"మెట్‌ఫార్మిన్ 500 mg రక్తంలో చక్కెరను అదుపులో ఉంచుతుంది. ఉదయం 1, రాత్రి 1 మాత్ర, భోజనం తర్వాత వేసుకోండి. (డెమో మాత్రమే. డాక్టర్ సలహా పాటించండి.)"},
hi:{role:"बुज़ुर्ग उपयोगकर्ता",meds:"आज की दवाइयाँ",readings:"स्वास्थ्य रीडिंग",appts:"अपॉइंटमेंट",mood:"आप कैसा महसूस कर रहे हैं?",timeline:"कल्याण टाइमलाइन",share:"देखभालकर्ता के साथ साझा करें",rx:"पर्चे की व्याख्या",explain:"समझाएँ",taken:"ले ली",
 bp:"रक्तचाप",sugar:"ब्लड शुगर",hr:"हृदय गति",steps:"क़दम",
 s:["दवाइयाँ","रीडिंग","मूड","अपॉइंटमेंट"],
 rxText:"मेटफॉर्मिन 500 mg ब्लड शुगर को नियंत्रित रखती है। सुबह 1 और रात को 1 गोली, खाने के बाद लें। (केवल डेमो। डॉक्टर की सलाह मानें।)"}};
let L="en";
const meds=[{n:"Metformin 500 mg",t:"8:00 AM",d:0},{n:"Amlodipine 5 mg",t:"1:00 PM",d:0},{n:"Vitamin D",t:"8:00 PM",d:0}];
const appts=[{n:"Dr. Rao (General)",t:"Mon 10:30 AM"},{n:"Eye check-up",t:"Fri 4:00 PM"}];
const read=[["bp","128/82"],["sugar","104 mg/dL"],["hr","72 bpm"],["steps","3,420"]];
const moods=["😄","🙂","😐","😟","😢"];let mood=1;
const share=[0,1,2,3].map(i=>({i,on:i<3}));
const log=[];const $=id=>document.getElementById(id);
function render(){const t=T[L];
 document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t[e.dataset.t]);
 document.documentElement.lang=L;
 $("meds").innerHTML="";meds.forEach((m,i)=>{const li=document.createElement("li");li.className="row"+(m.d?" done":"");
  li.innerHTML=`<span><b>${m.n}</b><br>${m.t}</span>`;
  if(!m.d){const b=document.createElement("button");b.textContent=t.taken;b.onclick=()=>{m.d=1;log.unshift(`${m.t} · ${m.n} ✓`);render()};li.append(b)}else li.append("✓");
  $("meds").append(li)});
 $("readings").innerHTML=read.map(([k,v])=>`<div class="card">${t[k]}<b>${v}</b></div>`).join("");
 $("appts").innerHTML=appts.map(a=>`<li class="row"><b>${a.n}</b><span>${a.t}</span></li>`).join("");
 $("moods").innerHTML="";moods.forEach((m,i)=>{const b=document.createElement("button");b.textContent=m;b.className=i===mood?"on":"";
  b.setAttribute("aria-pressed",i===mood);b.onclick=()=>{mood=i;log.unshift(`Mood ${m}`);render()};$("moods").append(b)});
 $("timeline").innerHTML=(log.length?log:["Welcome to CareSphere 💙"]).slice(0,6).map(x=>`<li>${x}</li>`).join("");
 $("share").innerHTML=share.map(s=>`<label class="share"><span>${t.s[s.i]}</span><input type="checkbox" ${s.on?"checked":""} data-i="${s.i}"></label>`).join("");
 $("share").querySelectorAll("input").forEach(c=>c.onchange=()=>share[c.dataset.i].on=c.checked);
 document.querySelectorAll(".lang button").forEach(b=>b.classList.toggle("on",b.dataset.l===L));
}
document.querySelectorAll(".lang button").forEach(b=>b.onclick=()=>{L=b.dataset.l;$("rxout").textContent="";render()});
$("explain").onclick=()=>$("rxout").textContent=T[L].rxText;
render();
