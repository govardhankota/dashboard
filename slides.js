let cur=0;
const slides=document.querySelectorAll('.slide');
const dots=document.querySelectorAll('.nd');
const drawn={};

function go(n){
  slides[cur].classList.remove('active');
  dots[cur].classList.remove('on');
  cur=Math.max(0,Math.min(n,3));
  slides[cur].classList.add('active');
  dots[cur].classList.add('on');
  document.getElementById('ctr').textContent=(cur+1)+' / 4';
  if(!drawn[cur]){ drawn[cur]=true; ({1:drawS2,3:drawS4}[cur]?.()); }
}
function next(){go(cur+1);}
function prev(){go(cur-1);}
document.addEventListener('keydown',e=>{
  if(['ArrowRight','ArrowDown'].includes(e.key)) next();
  if(['ArrowLeft','ArrowUp'].includes(e.key))   prev();
});

const DO={
  responsive:true, maintainAspectRatio:false,
  plugins:{legend:{display:false}},
  scales:{
    y:{grid:{color:'rgba(255,255,255,.05)'},ticks:{color:'rgba(255,255,255,.28)',font:{size:8.5}}},
    x:{grid:{display:false},ticks:{color:'rgba(255,255,255,.28)',font:{size:8.5}}}
  }
};

function drawS2(){
  /* Charts removed from slide 2 — replaced by descriptive text cards matching screenshot */
}

function drawS4(){
  const leg={display:true,labels:{color:'rgba(255,255,255,.4)',font:{size:8.5},boxWidth:8,padding:6}};

  new Chart(document.getElementById('ch_sc'),{type:'bar',data:{
    labels:['Sync OK','Failures'],
    datasets:[
      {label:'AS-IS',data:[46489,3511],backgroundColor:'rgba(239,68,68,.5)',borderRadius:4},
      {label:'TO-BE',data:[49600, 400],backgroundColor:'rgba(34,197,94,.65)',borderRadius:4}
    ]
  },options:{...DO,plugins:{legend:leg},scales:{
    y:{beginAtZero:true,grid:{color:'rgba(255,255,255,.05)'},ticks:{color:'rgba(255,255,255,.28)',font:{size:8}}},
    x:{grid:{display:false},ticks:{color:'rgba(255,255,255,.28)',font:{size:8}}}
  }}});

  new Chart(document.getElementById('ch_ac'),{type:'bar',data:{
    labels:['Approved\n(Wrongful)','Pending','Rejected'],
    datasets:[
      {label:'AS-IS',data:[261,318,337],backgroundColor:'rgba(239,68,68,.5)',borderRadius:4},
      {label:'TO-BE',data:[ 64, 80,772],backgroundColor:'rgba(34,197,94,.65)',borderRadius:4}
    ]
  },options:{...DO,plugins:{legend:leg},scales:{
    y:{beginAtZero:true,grid:{color:'rgba(255,255,255,.05)'},ticks:{color:'rgba(255,255,255,.28)',font:{size:8}}},
    x:{grid:{display:false},ticks:{color:'rgba(255,255,255,.28)',font:{size:8}}}
  }}});

  new Chart(document.getElementById('ch_rc'),{type:'bar',data:{
    labels:['Levied','Collected','Uncollected'],
    datasets:[
      {label:'AS-IS',data:[647,539,108],backgroundColor:'rgba(239,68,68,.5)',borderRadius:4},
      {label:'TO-BE',data:[647,625, 22],backgroundColor:'rgba(34,197,94,.65)',borderRadius:4}
    ]
  },options:{...DO,plugins:{legend:leg},scales:{
    y:{beginAtZero:true,grid:{color:'rgba(255,255,255,.05)'},ticks:{color:'rgba(255,255,255,.28)',font:{size:8},callback:v=>'$'+v+'K'}},
    x:{grid:{display:false},ticks:{color:'rgba(255,255,255,.28)',font:{size:8}}}
  }}});
}