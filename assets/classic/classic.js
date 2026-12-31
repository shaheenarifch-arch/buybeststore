/* The visitor's location decides which storefront opens.
   1. A choice the visitor made before wins. 2. Otherwise the clock setting gives an instant first guess.
   3. Cloudflare then tells us the country of the connection (/cdn-cgi/trace, no personal data kept) and the page switches if the guess was wrong.
   Countries without their own storefront open "Europe". To add one, copy a link in .cy and fill in its data- values.
   Help: https://developers.cloudflare.com/fundamentals/reference/cdn-cgi-endpoint/ */
(function(){var D=document,$=function(s,c){return(c||D).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||D).querySelectorAll(s))};
D.documentElement.classList.remove('nojs');
function read(doc){var L=[];$$('article.card,a.gsr-card,a.mx-card,a.uae-card',doc).forEach(function(c){
  var a=c.tagName==='A'?c:$('h3 a',c),im=$('img',c);if(!a||!im)return;
  var pr=c.matches('article')?$('.price',c):c.matches('.gsr-card')?$('b',c):c.matches('.mx-card')?$('.mx-price',c):null,nm=c.matches('article')?a:c.matches('.gsr-card')?$('span',c):$('b',c);
  L.push({u:a.getAttribute('href'),r:a.getAttribute('rel')||'sponsored nofollow noopener',i:im.getAttribute('src'),n:nm.textContent.trim(),p:pr?pr.textContent.trim():''})});return L}

var T=$$('.cy a'),pr=$('.pr'),hero=$('.hero'),cache={eu:Promise.resolve(read($('#store-eu').content))},run=0,now=null;
function load(a){var k=a.dataset.k,u=a.getAttribute('href');return cache[k]=cache[k]||fetch(u).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){var L=read(new DOMParser().parseFromString(t,'text/html'));return k==='de'?read($('#bd-de').content).concat(L):L}).catch(function(){delete cache[k];return[]})}
function show(a,how){var me=++run,d=a.dataset;now=a;T.forEach(function(x){x.removeAttribute('aria-current')});a.setAttribute('aria-current','true');
 if(!a._bg){a._bg=bbs.pic(a);hero.insertBefore(a._bg,hero.firstChild)}void a._bg.offsetWidth;$$('.bg').forEach(function(g){g.classList.toggle('on',g===a._bg)});
 $('.hi').textContent=d.hi;$('.hi').lang=d.l||'en';var n=$('.nm');n.textContent=d.c;n.classList.toggle('lg',d.c.length>8);
 var c=a.parentNode;if(c.scrollWidth>c.clientWidth)c.scrollTo({left:a.offsetLeft-60,behavior:how==='tap'?'smooth':'auto'});
 $('.at').textContent=how==='tap'||how==='choice'||how==='link'?'Your storefront: '+a.textContent+'.':d.k==='eu'?'':'Opened for '+d.land+', from your location.';$('.nx').textContent=d.note;var st=$('.nt a');st.hidden=!d.store;if(d.store){st.href=d.store;st.textContent='Go to '+d.shop}
 load(a).then(function(L){if(me!==run)return;$$('.p,.wt',pr).forEach(function(x){x.remove()});var go=$('.go');go.href=a.getAttribute('href');$('span',go).textContent=d.go;$('span',go).lang=d.l||'en';$('small',go).textContent=d.k==='eu'?'Shops across borders':L.length?L.length+' picks':a.textContent;
  if(!L.length){var w=D.createElement('p');w.className='wt';w.textContent=d.wait?'We are still choosing products for Slovakia. The whole Lunzo shop is one tap away.':'Open the page to see today’s products.';pr.insertBefore(w,go)}
  L.slice(0,4).forEach(function(o){var e=D.createElement('a');e.className='p';e.href=o.u;e.target='_blank';e.rel=o.r;var i=new Image();i.src=/cdn\.shopify/.test(o.i)?o.i.replace(/([?&])width=\d+/,'$1width=360'):o.i;i.alt=o.n;i.width=i.height=300;var t=D.createElement('div'),b=D.createElement('b'),s=D.createElement('span');b.textContent=o.n;s.textContent=/\d/.test(o.p)?o.p:'';t.append(b,s);e.append(i,t);pr.insertBefore(e,go)});pr.style.setProperty('--n',Math.min(4,Math.max(2,L.length||4)));pr.classList.remove('in');void pr.offsetWidth;pr.classList.add('in')})}
T.forEach(function(a){a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();try{localStorage.setItem('bbsStore',a.dataset.k)}catch(x){}bbs.why='choice';show(a,'tap')})});
show(bbs.first,bbs.why);
if(bbs.why==='guess')fetch('/cdn-cgi/trace').then(function(r){return r.ok?r.text():''}).then(function(t){var c=(/^loc=([A-Z]{2})/m.exec(t)||[])[1];if(!c||bbs.why!=='guess')return;var a=T.filter(function(x){return x.dataset.cc===c})[0]||T[0];if(a!==now)show(a,'guess')}).catch(function(){});
/* ranges that ship across borders */
var N=$$('.nms button'),P=$$('.rg'),phone=matchMedia('(max-width:640px)');
P.forEach(function(p){var g=$$('.g',p),m=$('.more',p),lim=phone.matches?6:8,op=false;function f(){g.forEach(function(x,i){x.hidden=!op&&i>=lim});m.hidden=g.length<=lim;m.textContent=op?'Show fewer':'Show all '+g.length}m.onclick=function(){op=!op;f()};f()});
function tab(i,fo){N.forEach(function(b,k){b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1});P.forEach(function(p,k){p.toggleAttribute('data-off',k!==i)});if(fo)N[i].focus()}
N.forEach(function(b,i){b.onclick=function(){tab(i)};b.onkeydown=function(e){var k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();tab((i+k+N.length)%N.length,1)}}});tab(0);
function hash(){var i=P.map(function(p){return p.id}).indexOf(location.hash.slice(1));if(i>=0){tab(i);P[i].scrollIntoView()}}hash();addEventListener('hashchange',hash);
$('.mb').onclick=function(){var o=$('header nav').classList.toggle('open');this.setAttribute('aria-expanded',o);this.textContent=o?'Close':'Menu'};
var ck=$('#cookie');try{if(localStorage.getItem('bbsCookie')==='dismissed'){ck.remove();ck=null}}catch(e){}if(ck)$('#cookie-ok').onclick=function(){try{localStorage.setItem('bbsCookie','dismissed')}catch(e){}ck.remove()}})();
