
const trains=[
{no:"701",name:"সুবর্ণ এক্সপ্রেস",en:"Subarna Express",type:"Intercity",from:"ঢাকা",fromEn:"Dhaka",to:"চট্টগ্রাম",toEn:"Chattogram",dep:"১৬:৩০",arr:"২১:২৫",off:"সোমবার",offEn:"Monday"},
{no:"702",name:"সুবর্ণ এক্সপ্রেস",en:"Subarna Express",type:"Intercity",from:"চট্টগ্রাম",fromEn:"Chattogram",to:"ঢাকা",toEn:"Dhaka",dep:"০৭:০০",arr:"১১:৫৫",off:"সোমবার",offEn:"Monday"},
{no:"705",name:"একতা এক্সপ্রেস",en:"Ekota Express",type:"Intercity",from:"ঢাকা",fromEn:"Dhaka",to:"পঞ্চগড়",toEn:"Panchagarh",dep:"১০:১৫",arr:"২১:০০",off:"নেই",offEn:"No weekly off"},
{no:"707",name:"তিস্তা এক্সপ্রেস",en:"Tista Express",type:"Intercity",from:"ঢাকা",fromEn:"Dhaka",to:"দেওয়ানগঞ্জ",toEn:"Dewanganj",dep:"০৭:৩০",arr:"১২:৪০",off:"সোমবার",offEn:"Monday"},
{no:"709",name:"পারাবত এক্সপ্রেস",en:"Parabat Express",type:"Intercity",from:"ঢাকা",fromEn:"Dhaka",to:"সিলেট",toEn:"Sylhet",dep:"০৬:৩০",arr:"১৩:০০",off:"মঙ্গলবার",offEn:"Tuesday"},
{no:"719",name:"পাহাড়িকা এক্সপ্রেস",en:"Paharika Express",type:"Intercity",from:"চট্টগ্রাম",fromEn:"Chattogram",to:"সিলেট",toEn:"Sylhet",dep:"০৯:০০",arr:"১৭:৫০",off:"সোমবার",offEn:"Monday"},
{no:"1",name:"ঢাকা মেইল",en:"Dhaka Mail",type:"Mail",from:"চট্টগ্রাম",fromEn:"Chattogram",to:"ঢাকা",toEn:"Dhaka",dep:"২২:৩০",arr:"০৬:৫৫",off:"নেই",offEn:"No weekly off"},
{no:"33",name:"চট্টগ্রাম মেইল",en:"Chattogram Mail",type:"Mail",from:"ঢাকা",fromEn:"Dhaka",to:"চট্টগ্রাম",toEn:"Chattogram",dep:"২২:৩০",arr:"০৭:২৫",off:"নেই",offEn:"No weekly off"}
];

let lang="bn",type="all";

function render(){
const q=document.getElementById("searchInput").value.trim().toLowerCase();
let arr=trains.filter(x=>
(type==="all"||x.type===type)&&
[x.no,x.name,x.en,x.from,x.fromEn,x.to,x.toEn]
.join(" ").toLowerCase().includes(q)
);

if(document.getElementById("sortSelect").value==="number")
arr.sort((a,b)=>Number(a.no)-Number(b.no));
else
arr.sort((a,b)=>(lang==="en"?a.en:a.name).localeCompare(lang==="en"?b.en:b.name));

document.getElementById("resultCount").textContent=
lang==="en"?`${arr.length} sample records`:`${arr.length}টি উদাহরণ রেকর্ড`;

document.getElementById("trainGrid").innerHTML=arr.map(x=>`
<article class="train-card" data-no="${x.no}">
<div class="card-top">
<span class="train-no">${x.no}</span>
<span class="type">${x.type}</span>
</div>
<h3>${lang==="en"?x.en:x.name}</h3>
<div class="route">
<div class="station">
<b>${lang==="en"?x.fromEn:x.from}</b>
<small>${lang==="en"?"Departure":"যাত্রা শুরু"}</small>
</div>
<div class="route-line"></div>
<div class="station" style="text-align:right">
<b>${lang==="en"?x.toEn:x.to}</b>
<small>${lang==="en"?"Destination":"গন্তব্য"}</small>
</div>
</div>
<div class="times">
<span>◷ ${lang==="en"?"Dep":"ছাড়ে"} <b>${x.dep}</b></span>
<span>◷ ${lang==="en"?"Arr":"পৌঁছে"} <b>${x.arr}</b></span>
</div>
</article>`).join("");

document.getElementById("empty").hidden=arr.length>0;

document.querySelectorAll(".train-card").forEach(el=>{
el.onclick=()=>{
const x=trains.find(x=>x.no===el.dataset.no);
document.getElementById("detailContent").innerHTML=`
<h2>${lang==="en"?x.en:x.name}</h2>
<p>${x.from} → ${x.to}</p>
<p>Departure: ${x.dep}<br>Arrival: ${x.arr}<br>Off day: ${x.off}</p>`;
document.getElementById("detailDialog").showModal();
};
});
}

document.getElementById("searchInput").addEventListener("input",render);

document.getElementById("clearBtn").onclick=()=>{
document.getElementById("searchInput").value="";
render();
};

document.querySelectorAll(".filter").forEach(b=>{
b.onclick=()=>{
type=b.dataset.type;
document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));
render();
};
});

document.getElementById("sortSelect").onchange=render;

document.getElementById("langBtn").onclick=()=>{
lang=lang==="bn"?"en":"bn";
document.getElementById("langBtn").textContent=lang==="bn"?"EN":"বাংলা";
render();
};

document.getElementById("closeDialog").onclick=()=>{
document.getElementById("detailDialog").close();
};

document.getElementById("year").textContent=new Date().getFullYear();

render();
