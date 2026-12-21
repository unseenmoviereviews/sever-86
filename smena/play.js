const labels=['Безопасность','Доверие','Бюджет'],chapters=['Конверт','После пожара','Сын директора','Чёрный снег','Цена молчания','Долги','Чужой жетон','Двойная касса','Дело семьи','Последний совет']
const symbols=['M12 1L2 5v7q1 7 10 11 9-4 10-11V5ZM12 5v14Q6 16 6 11V8Z','M12 21L2 11Q-2 0 8 3L12 6 16 3Q26 0 22 11Z','M2 6Q12 -2 22 6V9Q12 15 2 9ZM2 11Q12 17 22 11V15Q12 21 2 15ZM2 17Q12 23 22 17V20Q12 26 2 20Z']
const delayed={
6:[0,0,'Поставщик узнал об отсрочке для Зуева. Теперь он шантажирует вас молчанием.',[-7,-3,0]],
9:[0,1,'После отстранения Павел потерял выплату. Коллеги собирают деньги на лечение.',[0,-4,0]],
12:[1,0,'Пересчёт оправдал ночную смену. За коллективное обвинение требуют компенсацию.',[0,-6,-6]],
16:[11,1,'Страховщик обнаружил вторую опись. Заводу пришлось вернуть аванс.',[-4,0,-10]],
23:[21,1,'Копия записи наезда уцелела. Рабочие узнали, кому вы отдали оригинал.',[0,-10,0]],
27:[21,0,'Запись позволила установить виновника. Пострадавшему оплатили лечение коллеги.',[2,6,0]],
33:[30,1,'После поздней остановки линии ещё четверо попали в больницу.',[-5,-4,-6]],
39:[34,0,'Взятые без испытаний фильтры не прошли проверку. Седов напоминает про сто тысяч.',[-10,-6,-4]],
46:[41,0,'После увольнения заявительницы две свидетельницы отказались говорить.',[-7,-5,0]],
49:[40,0,'Две независимые проверки подтвердили показания кассира.',[4,6,0]],
56:[52,0,'Снимок с автобусом попал в газету. Делегаты раскрыли вашу долю.',[-3,-9,-4]],
62:[60,0,'На остановленной стройке обнаружили ещё одну опасную опору.',[7,4,0]],
69:[65,0,'Родители узнали, зачем подрядчик привозил продукты. Они вернули помощь.',[-4,-8,-4]],
74:[70,0,'Лечение продолжилось. Павел согласился передать ведомость с именами.',[6,4,0]],
80:[75,0,'Благодаря защите бухгалтер передала оригинал второй книги.',[7,3,0]],
84:[80,1,'Совет усомнился в независимости вашей проверки. Двое ревизоров ушли.',[-5,-7,0]],
88:[85,0,'Свидетель узнал, кто выдал его адрес. Пришлось срочно вывозить семью.',[-8,-7,-8]],
90:[84,0,'Копия из редакции попала к третьим лицам. Имена свидетелей раскрыты.',[-6,-7,0]],
95:[91,0,'Квартира оказалась оформлена на фирму директора. У совета есть договор.',[-8,-10,-5]],
99:[97,0,'Павел сам рассказал о конверте на собрании. Семья осталась с ним.',[0,6,0]]
}
const fresh=()=>({v:[62,62,62],history:[]})
function current(s){
let n=s.history.length,d=deck[n],q=d.q,who=d.who
if(n===6&&s.history[0].side===1)q='Ваш Зуев уже отстранён. Конверт был мой. Я привезу детали для котельной сегодня, если вы отзовёте его рапорт и пропустите груз.'
if(n===17&&s.history[11].side===1)q='Вы подписали опись пустого склада. Охранник заснул после двух смен по моему приказу. Кого вы сделаете ответственным за пост?'
if(n===24&&s.history[21].side===0)q='Вы сохранили запись. Люди требуют выдать сына директора и блокируют проезд. За воротами машина с кислородом для больницы. Разгоним толпу?'
if(n===44&&s.history[41].side===0)q='Уволенная кассир вернулась за вещами. Прямо возле её стола рабочие собирают подписи за начальника, на которого она пожаловалась. Как их развести?'
if(n===70&&s.history[0].side===0)q='Я вернул конверт на следующий день, как обещал. Но дело всё равно открыли. Я назову того, для кого брал деньги, если дочь продолжат лечить.'
if(n===81)who=2
if(n===90&&s.history[84].side===1)q='Мне прислали фотографии второй книги. Источник просит опубликовать всё. Дадите интервью под своим именем — уберу фамилии рядовых работников.'
if(n===97&&s.history[70].side===1)q='Дочь вернулась домой. Лечение оплатили люди из цеха. Я готов отвечать за конверт. Можно я сам расскажу ей об этом до выхода отчёта?'
return {...d,q,who}
}
function apply(s,side){
let n=s.history.length,d=current(s),a=d.effects[side],lag=delayed[n]
if(lag&&s.history[lag[0]].side!==lag[1])lag=null
let before=s.v.slice(),delta=a.map((x,k)=>x+(lag?lag[3][k]:0)+(n%10===9 && n<99?[1,3,6][k]:0))
s.v=before.map((x,k)=>Math.max(0,Math.min(100,x+delta[k])))
s.history.push({side,before,delta,lag:lag?lag[1]:null,q:d.q,after:s.v.slice()})
}
const $=x=>document.getElementById(x),key='sever.head.v1',modal=$('modal')
let state=fresh(),locked=false,drag=null,stored=true
try{let data=JSON.parse(localStorage.getItem(key));if(data?.history&&data.v?.length===3)state=data}catch{stored=false}
const ended=()=>state.v.includes(0)||state.history.length===100
const signed=x=>x>0?'+'+x:String(x)
function dif(a){return a.map((x,k)=>x?labels[k]+' '+signed(x):'').filter(Boolean).join(' · ')}
function event(i){let e=delayed[i];return e&&state.history[i]?.lag===e[1]?e:null}
function person(i){return i===81?['Мать','Личный звонок']:people[deck[i].who]}
function render(){
locked=false;drag=null
let h=state.history,n=h.length,last=h[n-1]
$('meters').innerHTML=state.v.map((x,k)=>'<div class="meter"><div><svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="'+symbols[k]+'"/></svg><span>'+labels[k]+'</span><b class="'+(x<20?'risk':'')+'">'+x+'</b></div><div class="bar"><i style="width:'+x+'%;'+(x<20?'background:#ff785f':'')+'"></i></div></div>').join('')
if(ended())return finalScreen()
let d=current(state),[name,role]=person(n)
$('field').innerHTML='<div class="chapter">'+(n+1)+' / 100 &nbsp; ◆ &nbsp; '+chapters[Math.floor(n/10)]+'</div><p class="quote">'+d.q+'</p><div class="stage"><div id="card">'+portrait(d.who,n)+'<div class="name">'+name+'</div><div class="role">'+role+'</div><div id="choice"></div></div></div><div class="opts"><button onclick="pick(0)"><span>‹</span> '+d.answers[0]+'</button><button onclick="pick(1)">'+d.answers[1]+' <span>›</span></button></div><div id="notice" aria-live="polite">'+(last?(n%10===0?'С учётом пополнения • ':'')+'Ход '+n+' · '+dif(last.delta):'Вы возглавляете отдел экономической безопасности завода «Север». Смахните карту или нажмите на ответ. Не дайте ни одному показателю упасть до нуля.')+(stored?'':' • Сохранение недоступно')+'</div>'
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
function rules(){if(locked)return;show('Завод «Север»','<p>Вы начальник отдела экономической безопасности. Впереди 100 решений. Чтобы закончить игру, удержите все три показателя выше нуля.</p><p>Безопасность отражает способность отдела защищать людей, имущество и доказательства. Доверие определяет готовность сотрудников сотрудничать. Бюджет оплачивает работу отдела и экстренные меры.</p><p>Потяните портрет влево или вправо, чтобы увидеть ответ. Отпустите за порогом четверти ширины карты, чтобы выбрать. Можно нажать на кнопку или стрелку клавиатуры.</p><p>В конце каждой десятки ходов до финала отдел получает пополнение (+1 к безопасности, +3 к доверию, +6 к бюджету). Последствия некоторых решений проявятся через несколько ходов. Журнал хранится в этом браузере. Баллы условны и не определяют нравственную ценность решения.</p><button class="action" onclick="restart()">Начать заново</button>')}
function restart(){modal.close();show('Новая попытка','<p>Текущий журнал будет заменён. Сохраните результат перед перезапуском.</p><button onclick="download()">Скачать журнал</button> <button class="action" onclick="reset()">Начать сначала</button>')}
function reset(){modal.close();state=fresh();try{localStorage.removeItem(key)}catch{}render();window.scrollTo(0,0)}
function entry(i){let row=state.history[i],e=event(i);return '№'+(i+1)+' • '+person(i)[0]+'\n'+row.q+'\nВаше решение — '+deck[i].answers[row.side]+'\n'+dif(deck[i].effects[row.side])+(e?'\nИз-за хода '+(e[0]+1)+'. '+e[2]+' '+dif(e[3]):'')+(i%10===9&&i<99?'\nПополнение отдела +1 / +3 / +6':'')+'\nОсталось • '+row.after.join(' / ')}
function logbook(){if(locked)return;show('Журнал • '+state.history.length,'<p><button class="action" onclick="download()">Скачать TXT</button></p>'+state.history.map((_,i)=>'<div class="log">'+entry(i).replaceAll('\n','<br>')+'</div>').reverse().join(''))}
function reason(){return ['Охрана потеряла контроль над заводом. После серии нарушений совет передал объекты внешней службе.','Сотрудники отказались давать показания и работать с вашим отделом. Коллектив потребовал вашей отставки.','На охрану и расследования не осталось средств. Совет распустил ваш отдел.']}
function summary(){let h=state.history,n=h.length,failed=state.v.map((x,i)=>x===0?i:-1).filter(i=>i>=0)
return (failed.length?'Поражение на ходу '+n:ended()?'Вы прошли 100 ходов':'Ходов пройдено — '+n)+'\n'+failed.map(k=>labels[k]+' — 0. '+reason()[k]).join('\n')+'\n'+labels.map((l,k)=>l+' '+state.v[k]).join(' • ')}
function download(){let a=document.createElement('a');a.download='Север — '+state.history.length+' ходов.txt';a.href=URL.createObjectURL(new Blob(['\ufeff',summary(),'\n\n',state.history.map((_,i)=>entry(i)).join('\n\n')],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function finalScreen(){
let h=state.history,n=h.length,k=state.v.indexOf(0),last=h[n-1],e=event(n-1)
let details=''
state.v.forEach((x,m)=>{if(x)return;details+='<p class="danger">'+labels[m]+' • '+last.before[m]+' → 0</p><p>'+reason()[m]+'</p><b>Что подорвало показатель</b>'
let losses=h.map((r,i)=>[i,r.delta[m]]).filter(a=>a[1]<0).slice(-4).reverse()
for(let [i,num] of losses)details+='<div class="line"><span>№'+(i+1)+' · '+deck[i].answers[h[i].side]+(event(i)?'<br><small>'+event(i)[2]+'</small>':'')+'</span><b class="danger">'+num+'</b></div>'
})
$('field').innerHTML='<section class="panel"><div class="chapter">Север &nbsp; / &nbsp; '+n+' из 100</div><h1>'+(k>=0?'Вы проиграли':last.side?'Соглашение принято':'Открытое заседание')+'</h1><p>'+(k>=0?'Последнее решение':'Вы выдержали все 100 ходов')+' — «'+deck[n-1].answers[last.side]+'».</p>'+(k<0?'<p>'+(last.side?'Рабочие получили деньги. Условия сделки остались закрытыми, и на следующем собрании вам предстоит объяснить, кто за неё ответит.':'Совет принял документы. Люди узнали имена ответственных, но теперь семьям придётся ждать выплат.')+'</p>':details)+'<button class="action" onclick="download()">Скачать результат и решения</button><button onclick="restart()">Играть ещё раз</button></section>'
}
document.addEventListener('keydown',e=>{if(!e.repeat&&!modal.open&&!drag&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();pick(+(e.key==='ArrowRight'))}})
render()

