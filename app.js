
const STORAGE='sportDashboardPremiumV1';
const defaults={
 meals:[false,false,false,false], water:0, workoutDone:false, batch:Array(10).fill(false),
 health:{sleep:'',rhr:'',vo2:'',energy:''}, journal:''
};
let state=load();
function load(){try{return Object.assign({},defaults,JSON.parse(localStorage.getItem(STORAGE)||'{}'))}catch{return structuredClone(defaults)}}
function save(){localStorage.setItem(STORAGE,JSON.stringify(state));render();}

const meals=[
 {icon:'🌅',name:'Petit-déjeuner',title:'Œufs, avoine et banane',time:'Vers 5 h 45',kcal:'≈ 560 kcal',accent:'var(--pink)',items:[['Œufs','3'],['Flocons d’avoine','80 g'],['Banane','1'],['Cuisson','Eau']],m:['30 g','64 g','20 g']},
 {icon:'🍚',name:'Déjeuner',title:'Riz, poulet et légumes',time:'Vers 13 h',kcal:'≈ 790 kcal',accent:'var(--green)',items:[['Riz basmati','290 g cuit'],['Poulet','180 g'],['Légumes','200 g'],["Huile d’olive",'10 g']],m:['54 g','86 g','18 g']},
 {icon:'🍞',name:'Avant sport',title:'Pain, yaourt et banane',time:'1 h 30 à 2 h avant',kcal:'≈ 550 kcal',accent:'var(--cyan)',items:[['Pain complet','3 tranches'],['Beurre de cacahuète','20 g'],['Yaourt grec 0 %','200 g'],['Banane','1']],m:['30 g','80 g','12 g']},
 {icon:'🌙',name:'Dîner',title:'Steak, lentilles et légumes',time:'Après entraînement',kcal:'≈ 700 kcal',accent:'var(--orange)',items:[['Steak haché 5 %','180 g'],['Lentilles','200 g cuites'],['Légumes','200 g'],['Fromage blanc 0 %','150 g']],m:['60 g','30 g','20 g']}
];
const schedule=[
 ['Lundi','Upper A','Musculation'],['Mardi','Footing facile','Running'],['Mercredi','Lower A','Musculation'],
 ['Jeudi','Run qualité progressif','Running'],['Vendredi','Upper B','Musculation'],['Samedi','Lower B','Musculation'],['Dimanche','Sortie facile','Running']
];
const batch=[
 ['Préparer le matériel','Sortir 14 boîtes, la balance, les casseroles et les étiquettes.'],
 ['Lancer le riz','Cuire 700 g de riz cru pour obtenir environ 2 kg de riz cuit.'],
 ['Cuire le poulet','Préparer environ 1,26 kg et répartir 7 portions de 180 g.'],
 ['Préparer les légumes','Cuire environ 2,8 kg pour les repas du midi et du soir.'],
 ['Préparer les lentilles','Prévoir 1,4 kg de lentilles déjà cuites.'],
 ['Cuire les steaks','Préparer 7 portions de 180 g, ou les cuire au fil de la semaine.'],
 ['Monter les boîtes du midi','290 g de riz cuit + 180 g de poulet + 200 g de légumes.'],
 ['Monter les boîtes du soir','180 g de steak + 200 g de lentilles + 200 g de légumes.'],
 ['Réfrigérer et congeler','Garder 3 à 4 jours au frais et congeler les portions suivantes.'],
 ['Nettoyer et vérifier','Étiqueter les boîtes et noter les portions disponibles.']
];

function workoutToday(){
 const idx=(new Date().getDay()+6)%7; return schedule[idx][1];
}
function render(){
 document.getElementById('dateLabel').textContent=new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}).toUpperCase();
 document.getElementById('todayWorkout').textContent=workoutToday();
 document.getElementById('workoutMetric').textContent=state.workoutDone?'Terminé':'À faire';
 const done=state.meals.filter(Boolean).length;
 document.getElementById('mealMetric').textContent=`${done}/4`;
 document.getElementById('waterMetric').textContent=state.water.toFixed(2).replace('.',',')+' L';
 document.getElementById('waterValue').textContent=state.water.toFixed(2).replace('.',',');
 document.getElementById('sleepMetric').textContent=state.health.sleep?state.health.sleep.replace('.',',')+' h':'—';
 const mp=done/4*100, wp=Math.min(state.water/3*100,100), tp=state.workoutDone?100:0;
 document.getElementById('mealRing').style.setProperty('--p',mp);
 document.getElementById('waterRing').style.setProperty('--p',wp);
 document.getElementById('trainingRing').style.setProperty('--p',tp);
 document.getElementById('score').textContent=Math.round((mp+wp+tp)/3)+'%';

 const checklist=[
   ...meals.map((m,i)=>({label:m.name,sub:m.title,checked:state.meals[i],type:'meal',i})),
   {label:'Entraînement',sub:workoutToday(),checked:state.workoutDone,type:'workout'}
 ];
 document.getElementById('todayChecklist').innerHTML=checklist.map(x=>`
 <label class="card check-card ${x.checked?'done':''}"><input type="checkbox" ${x.checked?'checked':''} data-kind="${x.type}" data-i="${x.i??''}">
 <span><b>${x.label}</b><small>${x.sub}</small></span></label>`).join('');

 document.getElementById('mealCards').innerHTML=meals.map((m,i)=>`
 <article class="card meal-card" style="--accent:${m.accent}">
  <div class="meal-top"><div><span class="eyebrow">${m.icon} ${m.name.toUpperCase()}</span><h3>${m.title}</h3><div class="meal-time">${m.time}</div></div><div class="meal-kcal">${m.kcal}</div></div>
  <div class="ingredients">${m.items.map(v=>`<div class="ingredient"><span>${v[0]}</span><span>${v[1]}</span></div>`).join('')}</div>
  <div class="macro-row"><div class="macro"><b>${m.m[0]}</b><small>Protéines</small></div><div class="macro"><b>${m.m[1]}</b><small>Glucides</small></div><div class="macro"><b>${m.m[2]}</b><small>Lipides</small></div></div>
 </article>`).join('');

 document.getElementById('batchSteps').innerHTML=batch.map((b,i)=>`
 <article class="card batch-step"><header><span class="step-number">${i+1}</span><div><h3>${b[0]}</h3></div></header>
 <label class="check-card ${state.batch[i]?'done':''}" style="padding:0;background:none;border:0;box-shadow:none"><input type="checkbox" data-batch="${i}" ${state.batch[i]?'checked':''}><span><small>${b[1]}</small></span></label></article>`).join('');
 const bd=state.batch.filter(Boolean).length, bp=Math.round(bd/state.batch.length*100);
 document.getElementById('batchPercent').textContent=bp+'%';document.getElementById('batchBar').style.width=bp+'%';

 document.getElementById('trainingWeek').innerHTML=schedule.map((d,i)=>`<article class="card day-card"><div><b>${d[0]}</b><small>Jour ${i+1}</small></div><div><b>${d[1]}</b><small>${d[2]}</small></div><span class="sport-pill ${d[2]==='Running'?'run':''}">${d[2]}</span></article>`).join('');
 document.getElementById('sleepInput').value=state.health.sleep||'';document.getElementById('rhrInput').value=state.health.rhr||'';document.getElementById('vo2Input').value=state.health.vo2||'';document.getElementById('energyInput').value=state.health.energy||'';document.getElementById('journal').value=state.journal||'';
 bindDynamic();
}
function bindDynamic(){
 document.querySelectorAll('[data-kind]').forEach(el=>el.onchange=()=>{
  if(el.dataset.kind==='meal')state.meals[+el.dataset.i]=el.checked;else state.workoutDone=el.checked;save();
 });
 document.querySelectorAll('[data-batch]').forEach(el=>el.onchange=()=>{state.batch[+el.dataset.batch]=el.checked;save()});
}
document.querySelectorAll('.tabbar button').forEach(btn=>btn.onclick=()=>{
 document.querySelectorAll('.tabbar button').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
 document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.dataset.view===btn.dataset.target));scrollTo({top:0,behavior:'smooth'});
});
document.querySelectorAll('[data-water]').forEach(b=>b.onclick=()=>{state.water=Math.max(0,Math.min(5,state.water+parseFloat(b.dataset.water)));save()});
document.getElementById('resetToday').onclick=()=>{state.meals=[false,false,false,false];state.water=0;state.workoutDone=false;save();toast('Journée réinitialisée')};
document.getElementById('saveHealth').onclick=()=>{state.health={sleep:sleepInput.value,rhr:rhrInput.value,vo2:vo2Input.value,energy:energyInput.value};save();toast('Santé enregistrée')};
document.getElementById('saveJournal').onclick=()=>{state.journal=journal.value;save();toast('Note enregistrée')};
document.getElementById('exportBtn').onclick=()=>{
 const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='sport-dashboard-data.json';a.click();URL.revokeObjectURL(a.href);
};
document.getElementById('importInput').onchange=async e=>{try{state=Object.assign({},defaults,JSON.parse(await e.target.files[0].text()));save();toast('Données importées')}catch{toast('Fichier invalide')}};
document.getElementById('clearBtn').onclick=()=>{if(confirm('Effacer toutes les données locales ?')){state=structuredClone(defaults);save();toast('Données effacées')}};
let deferredPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;});
document.getElementById('installBtn').onclick=async()=>{if(deferredPrompt){deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null}else toast('Sur iPhone : Partager → Sur l’écran d’accueil')};
function toast(t){const el=document.getElementById('toast');el.textContent=t;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),1800)}
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js'));
render();
