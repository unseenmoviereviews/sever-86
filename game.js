const $=id=>document.getElementById(id),app=$('app'),pop=$('pop'),url='https://script.google.com/macros/s/AKfycbxHSxfW5ZcPv5pB4iRo40wVdBgt6f9JwU9ixeyprTiuWHcknBJWrQEahiGJVfJVeYIjUA/exec',names=['Аноним','Система'],keys=['Добросовестность','Доверие','Карьера','Завод']
let s,db,slot,tab=0,home=true,active=0,lastEdit=0,prev='',pending='',busy=false
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(label,act,cls='')=>`<button class="${cls}" onclick="${act}">${label}</button>`
function plant(){
let c=$('plant'),g=c.getContext('2d'),seed=86,random=()=>((seed=seed*16807%2147483647)/2147483647),rect=(x,y,w,h,col='#ffb344')=>{g.fillStyle=col;g.fillRect(x|0,y|0,w,h)}
for(let i=0;i<130;i++)rect(random()*280,random()*66,1,1)
for(let i=-21;i<=21;i++){let a=Math.sqrt(441-i*i)|0;if(i<4||i%3)rect(214-a,34+i,2*a,1)}
for(let x=0;x<280;x+=7)rect(x,63-random()*19,8,40,'#744415')
for(let x of [32,54,154,165,254]){
let h=x==54?12:x==154?19:32
rect(x,h,6,60,'#ab601d');for(let j=h;j<62;j+=10)rect(x,j,6,3)
for(let i=0;i<230;i++){let d=random()*60;rect(x+2+d,h-3-Math.sqrt(d)*1.8+random()*d/4,2,1,'#9c5e20')}}
for(let x=0;x<280;x+=28){let h=54+random()*16;for(let j=0;j<28;j++){rect(x+j,h-j*.34,1,45,'#301c0a');rect(x+j,h-j*.34,1,1)}
for(let k=0;k<2;k++)for(let j=3;j<26;j+=4)rect(x+j,h+4+k*7,3,4,random()>.38?'#ffbe59':'#7c4917')}
for(let i=0;i<3;i++){let x=4+i*100;rect(x,40,2,49);for(let j=0;j<100;j++)rect(x+j,40+Math.sin(j*.0314)*8,1,1,'#fcc16b')}
rect(0,87,280,15,'#160e05');for(let i=0;i<170;i++)rect(random()*280,89+random()*12,random()*10,1,random()>.8?'#f6ad47':'#733d0d')
}
function start(){home=true;$('clock').textContent='PC XT • 01';app.innerHTML=`<div class="grid"><section><h3>Профессиональная этика / 38.05.01</h3><h1>ДЕЛО №86<span class="blink">_</span></h1><canvas width="280" height="102" id="plant" aria-label="Ночная смена завода Север"></canvas><div class="row"><strong>ЗАВОД «СЕВЕР»</strong><small>03 НОЯ 1998 • 07:40</small></div><p>«Проверьте вторую рампу. Если мастер увидит это письмо, он сразу поймёт, кто вам написал».</p></section>
<section><fieldset><legend>ВХОД В ТЕРМИНАЛ</legend><form id="login"><label>Фамилия, имя и отчество<input required id="fio" maxlength="90" minlength="5" autocomplete="off"></label><label>Учебная группа<input required id="group" maxlength="32" minlength="2" autocomplete="off"></label><button class="wide go">ENTER &nbsp; Войти / продолжить</button><div id="warn"></div></form></fieldset><small>Вход по тем же данным на этом устройстве продолжит игру. После каждой части в закрытый журнал преподавателя отправляются ФИО, группа, ответы, время, скорость ввода и статистика вставок. Черновик хранится в этом браузере.</small></section></div><hr>
<div class="row"><b>А:\\01 &nbsp; АНОНИМ &nbsp; · 75 мин</b><b>В:\\02 &nbsp; СИСТЕМА &nbsp; · 75 мин</b>${btn('F1 Помощь','help()')}</div>`;plant()
$('login').onsubmit=e=>{e.preventDefault();let name=$('fio').value.trim().replace(/\s+/g,' '),group=$('group').value.trim();if(!/^\p{L}[\p{L} .’-]+ \p{L}[\p{L} .’-]*$/u.test(name)||group.length<2)return $('warn').textContent='Проверьте имя и группу.'
slot='sever86:'+JSON.stringify([name,group]).toLowerCase()
try{s=JSON.parse(localStorage.getItem(slot))||{name,group,v:crypto.getRandomValues(new Uint8Array(1))[0]%4,id:crypto.randomUUID(),i:0,rows:[],seconds:[0,0],sent:[],reports:[],stats:[50,50,50,50],credits:3,phase:'brief',memo:''}}catch{return $('warn').textContent='Разрешите локальное хранение и откройте игру по HTTPS.'}
db=story(s.v);home=false;tab=0;active=Date.now();draw()}}
function save(){try{localStorage.setItem(slot,JSON.stringify(s));$('save').textContent='▣ НА ДИСКЕ'}catch{$('save').textContent='ОШИБКА СОХРАНЕНИЯ'}}
function modal(t){pop.innerHTML=btn('Закрыть ×','pop.close()','go')+t;pop.showModal();pop.scrollTop=0}
function help(){modal(`<h2>Справка</h2><p>Два занятия по 75 минут. В каждом отведите 5 минут на вводную, по 10 минут на первые пять эпизодов, 15 минут на заключение и 5 минут на разбор.</p><p>В каждом эпизоде изучите три файла. На шесть эпизодов есть три дополнительных запроса. Выберите действие и обоснуйте его конкретными фактами. После подписи исправить решение нельзя. Журнал хранит прочитанные документы и записи обеих частей.</p><p>За решения можно получить 30 баллов за игру. Ещё до 30 выставляет преподаватель за анализ фактов, аргументацию и предложенные действия. Показатели карьеры и доверия влияют на сюжет.</p><p>F2 — журнал, F3 — блокнот, F4 — показатели, F10 — выход. На телефоне доступны те же кнопки. Время учитывается в открытой вкладке при активности. Перерывы разрешены. Сохраните отчёт после каждой части. Все лица и документы вымышлены.</p>`)}
function journal(){modal('<h2>Журнал</h2>'+s.rows.map((a,i)=>`<details><summary>${i+1}. ${db[i].title}</summary>${db[i].docs.slice(0,a.extra?4:3).map(([k,t])=>`<p><b>${k}</b> • ${t}</p>`).join('')}<div class="paper">${esc(a.text)}</div></details>`).join('')+(s.rows.length?'':'Нет записей.'))}
function memo(){modal(`<h2>Блокнот</h2>Личные записи на этом устройстве<textarea maxlength="8000" oninput="s.memo=this.value;save()">${esc(s.memo)}</textarea>`)}
function profile(){modal('<h2>Личное дело</h2>'+keys.map((k,i)=>`<p>${k} • ${s.stats[i]}<br>${'█'.repeat(Math.round(s.stats[i]/5))}</p>`).join('')+'Шкала от 0 до 100. Это последствия ваших решений, а не учебная оценка.')}
function exitGame(){save();s=null;start()}
function part(){return s.i<6?0:1}
function time(p){let n=s.seconds[p];return Math.floor(n/60)+' мин '+n%60+' с'}
function draw(){
save();let i=s.i,p=part(),e=db[i],a=s.d
$('clock').textContent=time(p)
app.innerHTML=`<div class="row"><b>${p+1} / ${names[p].toUpperCase()} &nbsp; [${'АБВГ'[s.v]}]</b><small>${esc(s.name)} • ${esc(s.group)}</small></div><nav>${btn('F1 Справка','help()')+btn('F2 Журнал','journal()')+btn('F3 Блокнот','memo()')+btn('F4 Статус','profile()')+btn('F10 Выход','exitGame()')}</nav><hr><section id="screen"></section>`
let out=$('screen');window.scrollTo(0,0)
if(s.phase=='brief'){out.innerHTML=`<h3>Диск ${p?'B':'A'} &nbsp; / &nbsp; 6 эпизодов • 75 минут</h3><h2>${p?'И. о. начальника отдела':'Стажёр службы безопасности'}</h2><p>${p?'Вы отвечаете за отдел, который проверит вашу первую работу. Откройте журнал и восстановите ход расследования.':'Ваша задача — проверить сообщение о недостаче редукторов и подготовить заключение к заседанию комиссии. Считайте суммы в рублях.'}</p><p>Изучайте по три документа, выбирайте действия и обосновывайте их письменно. У вас всего три дополнительных запроса на шесть эпизодов. Сохраняйте расчёты в блокноте.</p><p>На первые пять эпизодов отведите по 10 минут, на последний — 15. Ещё по 5 минут оставьте на вводную и разбор.</p>${btn('Начать смену','begin()','go')}`;return}
if(s.phase=='done')return finish(out,p)
if(s.phase=='result'){let row=s.rows[i];out.innerHTML=`<h3>Запись № ${i+1} • подписано</h3><h2>${e.title}</h2><p>${e.opts[row.pick].label}</p><div class="box">${e.opts[row.pick].result}</div><p>${keys.map((k,j)=>k+' '+s.stats[j]).join(' · ')}</p>${btn(i%6==5?'Завершить и отправить работу':'Следующий эпизод','advance()','go')}`;return}
let back=p?`<details class="tag" open><summary>Из ноябрьского дела • ${db[i-6].title}</summary>${db[i-6].opts[s.rows[i-6].pick].result} ${consequence(i-6,s.rows[i-6].pick)}</details>`:''
out.innerHTML=`<div class="row"><small>${e.date} • 1998</small><small>ЭПИЗОД 0${i%6+1}/06 &nbsp; ${'█'.repeat(i%6+1)+'░'.repeat(5-i%6)}</small></div><h2>${e.title}</h2><p>${e.intro}</p>${back}<div id="files"></div><h3>Ваше распоряжение</h3>${a.order.map((j,k)=>btn((a.pick===j?'[×] ':'[ ] ')+(k+1)+'. '+e.opts[j].label,'choose('+j+')','wide '+(a.pick===j?'on':''))).join('')}<fieldset><legend>СЛУЖЕБНАЯ ЗАПИСКА</legend><label>${e.task}<textarea id="answer" maxlength="2600" spellcheck="true">${esc(a.value)}</textarea></label><div class="row"><small id="count"></small><small id="typing"></small></div></fieldset><div id="warn" role="alert"></div>${btn('Подписать решение','sign()','go')}`
files();track()
}
function consequence(j,k){return [
['Дежурный отказывается от новой встречи.','Источник согласен на встречу через секретаря.','Мастер оспаривает дату сигнала.'],
['Издержки часовой остановки внесены в вашу служебную характеристику.','Совет проверяет также вашу визу на оплату.','Финансовый отдел просит уточнить основание частичной задержки.'],
['Комиссия требует явки Громовой. Вам придётся объяснить данное обещание.','Письменных показаний нет. Громова просит новую встречу.','Исправленная запись осталась в закрытой части дела.'],
['Власов просит заменить вас на беседе.','Рудина готова провести опрос вместо вас.','Третий участник впервые предлагает дать показания.'],
['У вас сохранилась расписка о передаче акта.','Седов грозит обнародовать совместную встречу.','Редактору попала копия ресторанного счёта.'],
['Вам предстоит пересмотреть собственную подпись под обвинением.','Совет просит объяснить задержку заключения.','Теперь совет требует проверить вашу альтернативную версию.']
][j][k]}
function begin(){s.phase='work';tab=0;lastEdit=0;s.d={order:[0,1,2].map(j=>(j+s.v+s.i)%3),seen:[true],value:'',typed:0,ms:0,pastes:0,chars:0,max:0,jumps:0,burst:0};draw()}
function files(){let a=s.d,d=db[s.i].docs;$('files').innerHTML=`<nav>${d.map(([k],j)=>btn(j===3&&!a.extra?'Доп. запрос ('+s.credits+')':(a.seen[j]?'√ ':'')+k,'openFile('+j+')',j===tab?'on':'')).join('')}</nav><fieldset><legend>${d[tab][0]} / 0${s.i+1}</legend><div class="paper">${d[tab][1]}</div></fieldset>`}
function openFile(j){if(j===3&&!s.d.extra){if(!s.credits)return modal('<p>Запросы исчерпаны. Основные документы доступны.</p>');return modal('<h2>Запрос</h2>Осталось '+s.credits+' из 3. Дополнительный материал — '+db[s.i].docs[3][0]+'.'+btn('Потратить один запрос','pop.close();s.credits--;s.d.extra=true;openFile(3)','wide go'))}tab=j;s.d.seen[j]=true;files();save()}
function choose(j){s.d.pick=j;document.querySelectorAll('#screen>button.wide').forEach((b,k)=>{let on=s.d.order[k]===j;b.classList.toggle('on',on);b.textContent=(on?'[×] ':'[ ] ')+b.textContent.slice(4)});save()}
function speed(a){return a.ms>=3000?Math.round(a.typed*60000/a.ms):'—'}
function min(){return s.i%6===5?550:180}
function count(){let a=s.d;$('count').textContent=a.value.trim().length+' / минимум '+min();$('typing').textContent=speed(a)+' зн/мин • вставок '+a.pastes+' ('+a.chars+' зн.)'}
function track(){
let x=$('answer'),a=s.d;pending='';prev=x.value;count()
let selection=0
x.onpaste=()=>{pending='paste';setTimeout(()=>pending='',150)}
x.onbeforeinput=()=>{selection=x.selectionEnd-x.selectionStart}
x.oninput=e=>{
let now=Date.now(),n=Math.max(0,x.value.length-prev.length+selection),kind=e.inputType||''
if(pending||kind.startsWith('insertFromPaste')){a.pastes++;a.chars+=n;a.max=Math.max(a.max,n);lastEdit=0}
else if(n>=15||kind==='insertFromDrop'){a.jumps++;a.burst=Math.max(a.burst,n);lastEdit=0}
else if(n&&kind==='insertText'&&!e.isComposing){if(lastEdit&&now-lastEdit<5000){a.ms+=now-lastEdit;a.typed+=n}lastEdit=now}
else lastEdit=0
pending='';selection=0;prev=a.value=x.value;count();save()
}}
function sign(){let a=s.d,w=$('warn')
if(!a.seen[1]||!a.seen[2])return w.textContent='Откройте все три основных документа.'
if(a.pick==null)return w.textContent='Выберите распоряжение.'
if(a.value.trim().length<min())return w.textContent='Дополните записку до '+min()+' знаков.'
modal('<h2>Подтвердить подпись?</h2><p>'+db[s.i].opts[a.pick].label+'</p><p>Изменить эту запись после подписи не получится.</p>'+btn('Подписать','pop.close();commit()','go'))}
const effects=[
[[-8,-12,6,3],[7,7,-2,2],[1,2,3,-2]],
[[6,-3,-2,7],[-6,3,6,-8],[2,0,1,-3]],
[[-9,-8,5,1],[2,5,-2,-2],[6,9,1,2]],
[[-4,-4,4,0],[6,3,-3,5],[-8,2,6,-7]],
[[7,1,-5,5],[-3,-2,4,3],[-8,-6,8,4]],
[[-10,-9,8,-6],[1,0,-5,-4],[8,5,-2,8]],
[[7,5,-4,4],[2,-3,4,0],[-9,-5,9,-6]],
[[-6,-4,1,-6],[7,4,1,6],[1,0,4,-2]],
[[-7,-9,3,1],[2,-3,2,1],[7,9,-2,3]],
[[7,6,0,4],[-9,-8,5,-4],[1,-3,2,-3]],
[[0,2,6,-6],[7,8,-3,6],[-8,-7,-5,-4]],
[[7,7,-1,8],[0,-3,1,-5],[-9,-9,3,-7]]]
function metrics(a){return 'Вставок '+a.pastes+' / '+a.chars+' зн., макс. '+a.max+' • '+speed(a)+' зн/мин • скачков '+a.jumps+' (макс. '+a.burst+')'}
function commit(){
let i=s.i,a=s.d,e=db[i],o=e.opts[a.pick]
s.stats=s.stats.map((x,j)=>Math.min(100,Math.max(0,x+effects[i][a.pick][j])))
a.text=[e.title+' • '+o.n+'/5 • доп. запрос '+(a.extra?'да':'нет'),metrics(a),o.label,e.task,a.value.trim(),o.result].join('\n')
s.rows.push(a);s.d=null;s.phase='result';draw()}
function report(p){
let rows=s.rows.slice(6*p,6*p+6),score=rows.reduce((t,a,i)=>t+db[i+6*p].opts[a.pick].n,0),[h,t,c,f]=s.stats
let end=p?(s.rows[11].pick===2?'Коллективная жалоба':s.rows[11].pick===1?'Отложенное дело':h>=70&&t>=60?'Открытая ревизия':c>70?'Назначение под проверкой':f<45?'Цена простоя':'Внешнее управление'):(score>=25?'Мандат доверия':c>=65?'Поддержка директора':'Испытательный срок')
let total=k=>rows.reduce((n,a)=>n+a[k],0)
return {part:p,name:s.name,group:s.group,id:s.id+p,variant:'АБВГ'[s.v],minutes:+(s.seconds[p]/60).toFixed(1),score,end,stats:(total('pastes')?'ВСТАВКА ×'+total('pastes')+' / '+total('chars')+' зн.':'Без вставок')+' • '+speed({ms:total('ms'),typed:total('typed')})+' зн/мин • скачков '+total('jumps')+' • '+keys.map((k,j)=>k+' '+s.stats[j]).join(', '),rows:rows.map(a=>a.text)}
}
function advance(){let p=part();if(s.i%6===5){s.phase='done';s.reports[p]=report(p);draw();send(p)}else{s.i++;begin()}}
let endings={'Мандат доверия':'Совет поручает вам временное руководство. Работники готовы вновь дать показания.','Поддержка директора':'Директор рекомендует вас на место Зорина. Комиссия хочет знать, насколько вы независимы.','Испытательный срок':'Вы принимаете отдел под надзором совета. Первым делом придётся объяснить свои решения.','Коллективная жалоба':'Смена оспорила ваше заключение. Совет передал дело другой комиссии.','Отложенное дело':'Срок пересмотра не определён. Кадровая служба продолжает пользоваться прежними выводами.','Открытая ревизия':'Совет утвердил вас начальником. Сведения о недостаче исправлены, проверка услуги продолжается.','Назначение под проверкой':'Директор подписал приказ о назначении. Совет поручил отдельно проверить вашу независимость.','Цена простоя':'Совет согласовал ревизию, но запросил отчёт о потерях производства и сменил руководство отдела.','Внешнее управление':'Вы передали дела внешнему ревизору. Проверку продолжат без вашего участия.'}
function finish(out,p){
let d=s.reports[p];out.innerHTML=`<h3>Смена завершена • ${time(p)}</h3><h2>${d.end}</h2><p>${endings[d.end]}</p><p>Решения • ${d.score}/30. Письменный анализ проверяет преподаватель отдельно.</p><div id="status" class="box" aria-live="polite"></div>${btn('Скачать отчёт TXT','download('+p+')')} ${p?btn('Отчёт первой пары','download(0)'):btn('Вставить диск B • Система','second()','go')}<hr><h3>Разбор решений</h3>${d.rows.map((t,j)=>`<details><summary>${esc(t.split('\n')[0])}</summary><div class="paper">${esc(t)}</div></details>`).join('')}${p?'<p>Конец дела №86. Для выхода нажмите F10.</p>':''}`;statusBox()}
function statusBox(){if(!$('status'))return;$('status').innerHTML=s.reports.map((d,j)=>'<div>'+names[j]+' • '+(s.sent[j]?'Получено преподавателем':busy?'Отправка…':btn('Повторить отправку','send('+j+')')+' Нет подтверждения. Сохраните отчёт.')+'</div>').join('')}
function second(){s.phase='brief';s.i=6;s.credits=3;draw()}
async function send(p){if(busy||s.sent[p])return;let session=s,d=s.reports[p];busy=true;statusBox()
let controller=new AbortController(),timer=setTimeout(()=>controller.abort(),30000)
try{let res=await fetch(url,{method:'POST',body:JSON.stringify(d),signal:controller.signal});if((await res.text()).trim()===d.id&&s===session){s.sent[p]=true;save()}}catch{}finally{clearTimeout(timer);busy=false;if(s)statusBox()}}
function download(p){let d=s.reports[p],a=document.createElement('a');a.download='Дело86-'+names[p]+'.txt';a.href=URL.createObjectURL(new Blob(['\uFEFF',[d.name,d.group,names[p],d.variant,d.id,d.minutes+' мин',d.end,d.score+'/30',d.stats,...d.rows].join('\n\n')],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
for(let evt of ['pointerdown','input','keydown','scroll'])document.addEventListener(evt,()=>active=Date.now(),{passive:true})
document.addEventListener('keydown',e=>{if(pop.open)return;let f=({F1:help,F2:journal,F3:memo,F4:profile,F10:exitGame})[e.key];if(f&&(!home||e.key==='F1')){e.preventDefault();f()}})
setInterval(()=>{if(!home&&!document.hidden&&s.phase!=='done'&&Date.now()-active<180000){let p=part();s.seconds[p]++;$('clock').textContent=time(p);if(s.seconds[p]%10===0)save()}},1000)
start()
