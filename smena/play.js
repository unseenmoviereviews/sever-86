const labels=['Безопасность','Доверие','Бюджет']
const symbols=['M12 1L2 5v7q1 7 10 11 9-4 10-11V5ZM12 5v14Q6 16 6 11V8Z','M12 21L2 11Q-2 0 8 3L12 6 16 3Q26 0 22 11Z','M2 6Q12 -2 22 6V9Q12 15 2 9ZM2 11Q12 17 22 11V15Q12 21 2 15ZM2 17Q12 23 22 17V20Q12 26 2 20Z']
function shuffle(list){
for(let i=list.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}
return list
}
function fresh(){
let groups=topics.map((_,k)=>shuffle(pool.map((d,i)=>i).filter(i=>pool[i].topic===k)))
let order=[]
for(let r=0;r<9;r++){
let round=shuffle([0,1,2,3,4,5])
if(order.length&&pool[order.at(-1)].topic===round[0])round.push(round.shift())
for(let t of round.slice(0,r===8?2:6))order.push(groups[t].pop())
}
return {order,v:[58,58,58],history:[]}
}
function apply(s,side){
let n=s.history.length,d=pool[s.order[n]],a=d.effects[side],lag=event(n)
let before=s.v.slice(),delta=a.map((x,k)=>x+(lag?lag[3][k]:0))
s.v=before.map((x,k)=>Math.max(0,Math.min(100,x+delta[k])))
s.history.push({side,before,delta,q:d.q,after:s.v.slice()})
}
const $=x=>document.getElementById(x),key='sever.head.v50',modal=$('modal')
let state=fresh(),locked=false,drag=null,stored=true
try{let data=JSON.parse(localStorage.getItem(key));if(data?.order?.length===50&&data.history?.length<=50&&data.v?.length===3)state=data}catch{stored=false}
let deck=state.order.map(i=>pool[i])
const ended=()=>state.v.includes(0)||state.history.length===50
const signed=x=>x>0?'+'+x:String(x)
function dif(a){return a.map((x,k)=>x?labels[k]+' '+signed(x):'').filter(Boolean).join(' · ')}
function event(i){let j=i-3,e=follow[state.order[j]];return e&&state.history[j]?.side===e[0]?[j,...e]:null}
function person(i){let d=deck[i];return d.topic===3&&d.who===9?['Кандидат','Собеседование']:people[d.who]}
function render(){
locked=false;drag=null
let h=state.history,n=h.length,last=h[n-1]
$('meters').innerHTML=state.v.map((x,k)=>'<div class="meter"><div><svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="'+symbols[k]+'"/></svg><span>'+labels[k]+'</span><b class="'+(x<20?'risk':'')+'">'+x+'</b></div><div class="bar"><i style="width:'+x+'%;'+(x<20?'background:#ff785f':'')+'"></i></div></div>').join('')
if(ended())return finalScreen()
let d=deck[n],[name,role]=person(n)
$('field').innerHTML='<div class="chapter">'+(n+1)+' / 50 &nbsp; ◆ &nbsp; '+topics[d.topic]+'</div><p class="quote">'+d.q+'</p><div class="stage"><div id="card">'+portrait(d.who,state.order[n])+'<div class="name">'+name+'</div><div class="role">'+role+'</div><div id="choice"></div></div></div><div class="opts"><button onclick="pick(0)"><span>‹</span> '+d.answers[0]+'</button><button onclick="pick(1)">'+d.answers[1]+' <span>›</span></button></div><div id="notice" aria-live="polite">'+(last?'Ход '+n+' · '+dif(last.delta):'Вы начальник отдела экономической безопасности. Смахните карту или нажмите на ответ. Не дайте ни одному показателю упасть до нуля.')+(stored?'':' • Сохранение недоступно')+'</div>'
let c=$('card')
c.onpointerdown=e=>{if(locked||drag||e.button!==0)return;c.setPointerCapture(e.pointerId);drag={x:e.clientX,id:e.pointerId,dx:0};c.style.transition='none'}
c.onpointermove=e=>{if(!drag||drag.id!==e.pointerId)return;let x=drag.dx=e.clientX-drag.x;c.style.transform='translateX('+x*.55+'px) rotate('+x*.09+'deg)';$('choice').style.display=Math.abs(x)>12?'block':'none';$('choice').textContent=d.answers[+(x>0)]}
c.onpointerup=e=>{if(!drag||drag.id!==e.pointerId)return;let dx=e.clientX-drag.x;if(Math.abs(dx)>Math.min(66,c.offsetWidth*.23)){drag=null;pick(+(dx>0))}else resetCard()}
function resetCard(){drag=null;c.style.transition='transform .18s';c.style.transform='';$('choice').style.display='none'}
c.onpointercancel=resetCard
}
function pick(side){
if(locked||ended()||modal.open)return;locked=true
let c=$('card'),i=state.history.length
c.style.transition='transform .21s ease-in,opacity .2s';c.style.transform='translateX('+(side?110:-110)+'%) rotate('+(side?25:-25)+'deg)';c.style.opacity=0
apply(state,side)
try{localStorage.setItem(key,JSON.stringify(state))}catch{stored=false}
setTimeout(()=>{render();let e=event(i);if(e&&!ended())show('Последствия решения №'+(e[0]+1),'<p>«'+deck[e[0]].answers[e[1]]+'»</p><p>'+e[2]+'</p><b>'+dif(e[3])+'</b>');window.scrollTo(0,0)},215)}
function show(title,html){modal.innerHTML='<div class="nav"><h2>'+title+'</h2><button onclick="modal.close()">Закрыть</button></div>'+html;modal.showModal();modal.scrollTop=0}
function rules(){if(locked)return;show('Правила','<p>Вы начальник отдела экономической безопасности. В каждой партии 50 ситуаций из 100. По каждой из шести тем выпадет восемь или девять разных карточек. Чтобы закончить игру, удержите все три показателя выше нуля.</p><p>Безопасность отражает способность отдела защищать людей, имущество и доказательства. Доверие определяет готовность сотрудников сотрудничать. Бюджет оплачивает работу отдела и экстренные меры.</p><p>Потяните портрет влево или вправо, чтобы увидеть ответ. Отпустите за порогом четверти ширины карты, чтобы выбрать. Можно нажать на кнопку или стрелку клавиатуры.</p><p>Последствия некоторых решений проявятся через несколько ходов. Журнал хранится в этом браузере. После победы или поражения вы получите оценку за ходы, профессиональную добросовестность, противодействие коррупции, независимость, уважение прав сотрудников и баланс показателей. Баллы за отдельные решения появятся в журнале после завершения игры.</p><button class="action" onclick="restart()">Начать заново</button>')}
function restart(){modal.close();show('Новая попытка','<p>Текущий журнал будет заменён. Сохраните результат перед перезапуском.</p><button onclick="download()">Скачать журнал</button> <button class="action" onclick="reset()">Начать сначала</button>')}
function reset(){modal.close();state=fresh();deck=state.order.map(i=>pool[i]);try{localStorage.setItem(key,JSON.stringify(state))}catch{}render();window.scrollTo(0,0)}
// Индивидуальные оценки вариантов слева и справа по шкале 0–4 в порядке карточек.
const rubric=`д41 д24 п43 п42 д40 д34 д14 д42 д41 к14 п14 д42 н42 д24 д43 д43 д42
н40 н14 н40 н41 н04 п40 п40 н42 н04 н24 п40 н41 н14 п24 н41 к04 п04
к14 д41 п43 п34 д42 к41 п43 п24 к14 д14 д14 п34 п43 к44 п34 д14 д43
п42 д42 п43 д14 п34 д43 д44 п43 к04 п42 п40 п43 д34 п44 п41 н42 д42
п34 п14 п04 п04 п42 д04 п14 п42 п43 н04 п04 п04 п14 д44 п34 д24
д14 к04 д40 к41 к40 д24 к43 д24 п04 д14 к40 д14 д34 д44 к04 д24`.split(/\s+/)
const criteria=['Пройденные ходы','Добросовестность','Противодействие коррупции','Независимость','Права сотрудников','Баланс показателей']
const limits=[20,20,15,15,15,15]
function mark(i){
const code=rubric[state.order[i]]
return {group:1+'дкнп'.indexOf(code[0]),value:+code[state.history[i].side+1]}
}
function assessment(){
const n=state.history.length, counts=[0,0,0,0,0],sum=counts.slice()
for(let i=0;i<n;i++){let m=mark(i);counts[m.group]++;sum[m.group]+=m.value}
let points=[Math.round(n*20/50)]
for(let k=1;k<=4;k++)points.push(Math.round(limits[k]*sum[k]/(4*Math.max(5,counts[k]))))
points.push(state.v.reduce((a,x)=>a+Math.min(5,Math.floor(x/10)),0))
const score=points.reduce((a,b)=>a+b,0),grade=score>=85?5:score>=70?4:score>=50?3:2
const lines=points.map((x,i)=>criteria[i]+' — '+x+' / '+limits[i])
return {score,grade,lines,points}
}
function scoreView(){
let {score,grade,lines}=assessment()
return '<div class="boxscore"><h2>Оценка '+grade+' · '+score+' / 100</h2>'+lines.map(x=>'<div class="line">'+x+'</div>').join('')+'<details><summary>Как рассчитана оценка</summary><p>За 50 ходов можно получить 20 баллов пропорционально числу принятых решений. Каждый выбор по одному из четырёх этических критериев даёт от 0 до 4. Средний результат по критерию переводится в его долю от 100 баллов. Если ответов меньше пяти, сумма делится на пять. За каждые 10 оставшихся единиц каждого показателя начисляется 1 балл, максимум 5 за показатель.</p><p>85–100 — отлично, 70–84 — хорошо, 50–69 — удовлетворительно, до 50 — неудовлетворительно. Это игровая оценка. Подробные баллы за решения доступны в журнале.</p></details></div>'
}
function gradeText(){
let a=assessment()
return '\nОценка '+a.grade+' · '+a.score+' / 100\n'+a.lines.join('\n')
}
function entry(i){let row=state.history[i],e=event(i);return '№'+(i+1)+' • '+person(i)[0]+'\n'+row.q+'\nВаше решение — '+deck[i].answers[row.side]+'\n'+dif(deck[i].effects[row.side])+(e?'\nИз-за хода '+(e[0]+1)+'. '+e[2]+' '+dif(e[3]):'')+(ended()?'\n'+criteria[mark(i).group]+' — '+mark(i).value+' / 4':'')+'\nОсталось • '+row.after.join(' / ')}
function logbook(){if(locked)return;show('Журнал • '+state.history.length,'<p><button class="action" onclick="download()">Скачать TXT</button></p>'+state.history.map((_,i)=>'<div class="log">'+entry(i).replaceAll('\n','<br>')+'</div>').reverse().join(''))}
function reason(){return ['Отдел не смог контролировать операции. Руководство передало проверки внешним аудиторам.','Сотрудники отказались давать показания и работать с вашим отделом. Коллектив потребовал вашей отставки.','На охрану и расследования не осталось средств. Совет распустил ваш отдел.']}
function summary(){let h=state.history,n=h.length,failed=state.v.map((x,i)=>x===0?i:-1).filter(i=>i>=0)
return (failed.length?'Поражение на ходу '+n:ended()?'Вы прошли 50 ходов':'Ходов пройдено — '+n)+'\n'+failed.map(k=>labels[k]+' — 0. '+reason()[k]).join('\n')+'\n'+labels.map((l,k)=>l+' '+state.v[k]).join(' • ')}
function download(){let a=document.createElement('a');a.download='Отдел — '+state.history.length+' ходов.txt';a.href=URL.createObjectURL(new Blob(['\ufeff',summary(),ended()?gradeText():'','\n\n',state.history.map((_,i)=>entry(i)).join('\n\n')],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function finalScreen(){
let h=state.history,n=h.length,k=state.v.indexOf(0),last=h[n-1],e=event(n-1)
let details=''
state.v.forEach((x,m)=>{if(x)return;details+='<p class="danger">'+labels[m]+' • '+last.before[m]+' → 0</p><p>'+reason()[m]+'</p><b>Что подорвало показатель</b>'
let losses=h.map((r,i)=>[i,r.delta[m]]).filter(a=>a[1]<0).slice(-4).reverse()
for(let [i,num] of losses)details+='<div class="line"><span>№'+(i+1)+' · '+deck[i].answers[h[i].side]+(event(i)?'<br><small>'+event(i)[2]+'</small>':'')+'</span><b class="danger">'+num+'</b></div>'
})
$('field').innerHTML='<section class="panel"><div class="chapter">Отдел &nbsp; / &nbsp; '+n+' из 50</div><h1>'+(k>=0?'Вы проиграли':'Вы выдержали 50 ходов')+'</h1>'+scoreView()+'<p>Последнее решение — «'+deck[n-1].answers[last.side]+'».</p>'+(k<0?'<p>Отдел сохранил полномочия. Самый низкий показатель — '+labels[state.v.indexOf(Math.min(...state.v))].toLowerCase()+' ('+Math.min(...state.v)+').</p><b>Разбор партии</b>'+topics.map((t,j)=>'<div class="line">'+t+'<b>'+deck.filter(d=>d.topic===j).length+'</b></div>').join(''):details)+'<button class="action" onclick="download()">Скачать результат и решения</button><button onclick="restart()">Играть ещё раз</button></section>'
}
document.addEventListener('keydown',e=>{if(!e.repeat&&!modal.open&&!drag&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();pick(+(e.key==='ArrowRight'))}})
try{localStorage.setItem(key,JSON.stringify(state))}catch{stored=false}
render()

