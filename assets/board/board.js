/* The departures board: each row is a normal link to a country page (/de/, /cz/ ...). With this script, tapping a
   row shows that country's products on this page instead. The products are read from the country page itself, so
   when a country page is updated, the board follows by itself.
   To add a country: copy a .bd-row in index.html and fill in its data- values.
   Reading another page of the same site: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API */
(function(){
var D=document,$=function(s,c){return(c||D).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||D).querySelectorAll(s))};
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches,slim=matchMedia('(max-width:1000px)'),AZ='ABCDEFGHIJKLMNOPRSTUVWZ0123456789';
var board=$('.bd-board'),pane=$('.bd-pane'),main=$('.bd-main'),rows=$$('.bd-row'),cache={},now=null,at=0,run=0;
/* split-flap letters */
function flaps(el,text,n,wait){text=(text+'                ').slice(0,n);var c=$$('i',el),first=!c.length;if(first){for(var k=0;k<n;k++)el.appendChild(D.createElement('i'));c=$$('i',el)}
 c.forEach(function(i,k){i._to=text[k];if(calm){i.textContent=i._to;return}if(i._busy||(i.textContent===i._to&&!first))return;i._busy=1;
  var left=4+(k%4)+Math.floor(Math.random()*3);setTimeout(function(){i.classList.add('f');var t=setInterval(function(){if(--left<=0){clearInterval(t);i._busy=0;i.classList.remove('f');i.textContent=i._to}else i.textContent=AZ[Math.floor(Math.random()*AZ.length)]},55)},(wait||0)+k*14)})}
function clock(z){try{return new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:z}).format(new Date())}catch(e){return'--:--'}}
rows.forEach(function(r,i){var d=r.dataset;$('.c',r).textContent=$('.m',r).textContent='';r.setAttribute('aria-label',d.name+'. '+$('small',r).textContent+'. Prices in '+d.cur);
 flaps($('.t',r),clock(d.z),5,i*70);flaps($('.c',r),d.city,10,i*70);flaps($('.m',r),d.cur,3,i*70)});
setInterval(function(){rows.forEach(function(r){flaps($('.t',r),clock(r.dataset.z),5)})},15000);
/* read a country page's product cards */
function read(doc){var L=[];$$('article.card,a.gsr-card,a.mx-card,a.uae-card',doc).forEach(function(c){
  var a=c.tagName==='A'?c:$('h3 a',c),im=$('img',c);if(!a||!im)return;
  var pr=c.matches('article')?$('.price',c):c.matches('.gsr-card')?$('b',c):c.matches('.mx-card')?$('.mx-price',c):null,nm=c.matches('article')?a:c.matches('.gsr-card')?$('span',c):$('b',c);
  L.push({u:a.getAttribute('href'),r:a.getAttribute('rel')||'sponsored nofollow noopener',i:im.getAttribute('src'),n:nm.textContent.trim(),p:pr?pr.textContent.trim():''})});return L}
function load(k,url){if(!cache[k])cache[k]=fetch(url).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){return read(new DOMParser().parseFromString(t,'text/html'))}).catch(function(){delete cache[k];return null});return cache[k]}
var own=$('#bd-de');cache.de=Promise.resolve(read(own.content||own));
function el(t,c,x){var e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function small(u){return/cdn\.shopify\.com/.test(u)?u.replace(/([?&])width=\d+/,'$1width=360'):u}
function page(L,d){var g=$('.bd-goods');g.textContent='';g.classList.remove('go');void g.offsetWidth;g.classList.add('go');
 if(!L||!L.length)g.appendChild(el('p','bd-empty',d.wait||'Open the '+d.name+' page to see what is on it today.'));
 else L.slice(at,at+4).forEach(function(o){var a=el('a','bd-it'),i=new Image();a.href=o.u;a.target='_blank';a.rel=o.r;i.src=small(o.i);i.alt='';i.width=i.height=300;i.decoding='async';a.append(i,el('b','',o.n));var s=el('span','',/\d/.test(o.p)?o.p:'');s.appendChild(el('em','',/\d/.test(o.p)?'Go to shop':o.p||'See the price'));a.appendChild(s);g.appendChild(a)});
 var b=$$('.bd-turn button');b[0].disabled=at<=0;b[1].disabled=!L||at+4>=L.length;b[0].parentNode.style.visibility=L&&L.length>4?'':'hidden'}
function pick(r,by){var d=r.dataset,me=++run;now=r;at=0;rows.forEach(function(x){var on=x===r;x.setAttribute('aria-current',on);flaps($('.c',x),on?d.local:x.dataset.city,10)});
 $('.bd-ph h2').textContent=d.hello;$('.bd-ph p').textContent=d.line;var go=$('.bd-btn',pane);go.href=r.getAttribute('href');go.textContent='Open the '+d.name+' page';
 var st=$('.bd-store');st.hidden=!d.store;if(d.store){st.href=d.store;st.textContent='Go to '+d.shop}
 $('.bd-small').textContent=d.note;place(r);
 load(d.k,r.getAttribute('href')).then(function(L){if(me!==run)return;r._l=L;page(L,d);if(by&&slim.matches){var y=r.getBoundingClientRect().top;if(y<0||y>innerHeight*.35)scrollTo({top:scrollY+y-8,behavior:calm?'auto':'smooth'})}});
 try{if(by)sessionStorage.setItem('bbsBoard',d.k)}catch(e){}}
function place(r){if(slim.matches)r.parentNode.after(pane.closest('li')||wrap());else if(pane.parentNode!==main){var w=pane.closest('li');main.appendChild(pane);if(w)w.remove()}}
function wrap(){var li=el('li');li.appendChild(pane);return li}
rows.forEach(function(r,i){r.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();pick(r,1)});
 r.addEventListener('pointerenter',function(){load(r.dataset.k,r.getAttribute('href'))});
 r.addEventListener('keydown',function(e){var k={ArrowDown:1,ArrowUp:-1}[e.key];if(k){e.preventDefault();var n=rows[(i+k+rows.length)%rows.length];n.focus();pick(n)}else if(e.key===' '){e.preventDefault();pick(r,1)}})});
$$('.bd-turn button').forEach(function(b,i){b.onclick=function(){at=Math.max(0,at+(i?4:-4));page(now._l,now.dataset)}});
slim.addEventListener('change',function(){place(now)});
/* start with the visitor's own city if it is on the board */
var z='',k='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||'';k=sessionStorage.getItem('bbsBoard')||''}catch(e){}
var mine=rows.filter(function(r){return r.dataset.k===k})[0]||rows.filter(function(r){return r.dataset.z===z})[0]||(/^America\//.test(z)&&rows.filter(function(r){return r.dataset.k==='us'})[0])||rows[0];
if(slim.matches&&mine!==rows[0])board.prepend(mine.parentNode);pick(mine);
/* the train */
var line=$('.tr-line'),cars=$$('.car'),idx=$$('.tr-idx button'),tn=$$('.tr-nav button');
function to(x){line.scrollTo({left:x,behavior:calm?'auto':'smooth'})}
idx.forEach(function(b,i){b.onclick=function(){to(i?cars[i].offsetLeft-30:0)}});tn.forEach(function(b,i){b.onclick=function(){to(line.scrollLeft+(i?1:-1)*line.clientWidth*.8)}});
function see(){var x=line.scrollLeft+line.clientWidth*.3,i=0,end=line.scrollLeft>=line.scrollWidth-line.clientWidth-4;cars.forEach(function(c,n){if(c.offsetLeft<=x)i=n});if(end)i=cars.length-1;idx.forEach(function(b,n){var on=n===i;if((b.getAttribute('aria-pressed')==='true')!==on){b.setAttribute('aria-pressed',on);if(on){var p=b.parentNode;if(p.scrollWidth>p.clientWidth)p.scrollTo({left:b.offsetLeft-40,behavior:'smooth'})}}});tn[0].disabled=line.scrollLeft<4;tn[1].disabled=end}
line.addEventListener('scroll',see,{passive:true});addEventListener('resize',see);see();
$('.bd-menu').onclick=function(){var o=$('.bd-head nav').classList.toggle('open');this.setAttribute('aria-expanded',o);this.textContent=o?'Close':'Menu'};$('.bd-head nav').addEventListener('click',function(e){if(e.target.closest('a')&&this.classList.contains('open'))$('.bd-menu').click()});
var ck=$('#cookie');try{if(localStorage.getItem('bbsCookie')==='dismissed'){ck.remove();ck=null}}catch(e){}if(ck)$('#cookie-ok').onclick=function(){try{localStorage.setItem('bbsCookie','dismissed')}catch(e){}ck.remove()};
})();
