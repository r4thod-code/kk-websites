{
const P=[
 {id:'lm',n:'Lemon Myrtle',d:'Bright, zesty, clean',f:'Fresh',p:39,c:'#e8d36a',t:'Bestseller',top:'Lemon myrtle, lime peel',mid:'Green tea',base:'Cedar'},
 {id:'eu',n:'Eucalyptus Rain',d:'Green, cool, earthy',f:'Fresh',p:39,c:'#9fb4a0',top:'Eucalyptus, mint',mid:'Wet stone',base:'Vetiver'},
 {id:'ss',n:'Sea Salt and Sage',d:'Coastal, light, herbal',f:'Fresh',p:42,c:'#b9d3d8',top:'Sea salt',mid:'Sage, rosemary',base:'Driftwood'},
 {id:'wt',n:'Golden Wattle',d:'Honeyed, soft, floral',f:'Floral',p:42,c:'#f0b93a',t:'New',top:'Wattle blossom',mid:'Honey',base:'Vanilla'},
 {id:'bo',n:'Boronia Bloom',d:'Sweet, fruity, floral',f:'Floral',p:44,c:'#d79bb0',top:'Blackcurrant',mid:'Boronia',base:'Musk'},
 {id:'sw',n:'Sandalwood Dusk',d:'Warm, creamy, woody',f:'Woody',p:46,c:'#b98b62',top:'Cardamom',mid:'Sandalwood',base:'Amber'},
 {id:'cf',n:'Campfire Night',d:'Smoky, cedar, spice',f:'Woody',p:46,c:'#7d5a45',top:'Clove',mid:'Smoked cedar',base:'Leather'},
 {id:'gs',n:'Gift set of three',d:'Three mini candles, boxed',f:'Gifts',p:65,c:'#c4633f',t:'Gift',top:'Lemon Myrtle',mid:'Golden Wattle',base:'Sandalwood Dusk'}
];
const SIZES=[['Large 300g',0,'About 50 hours'],['Mini 120g',-17,'About 20 hours']];
const $=i=>document.getElementById(i);
const money=n=>'$'+n.toFixed(2).replace(/\.00$/,'');
const jar=c=>`<svg viewBox="0 0 260 260" aria-hidden="true"><ellipse cx="130" cy="222" rx="70" ry="10" fill="#0002"/><rect x="72" y="96" width="116" height="124" rx="18" fill="#8a4424"/><rect x="150" y="96" width="38" height="124" rx="18" fill="#6e3418"/><rect x="66" y="84" width="128" height="20" rx="7" fill="#5a2a14"/><rect x="88" y="132" width="84" height="50" rx="6" fill="#f3f2ef"/><rect x="100" y="146" width="60" height="6" fill="#1e1e1c"/><rect x="108" y="160" width="44" height="5" fill="${c}"/><circle cx="196" cy="60" r="24" fill="${c}" opacity=".9"/><circle cx="60" cy="54" r="12" fill="${c}" opacity=".6"/></svg>`;
// cart lines keyed "id|size"
let cart={};
try{cart=JSON.parse(localStorage.getItem('saltbush-cart2'))||{}}catch(e){}
const save=()=>{try{localStorage.setItem('saltbush-cart2',JSON.stringify(cart))}catch(e){}};
const lines=()=>Object.keys(cart).filter(k=>cart[k]>0).map(k=>{const[id,s]=k.split('|');const p=P.find(x=>x.id===id);if(!p)return null;const sz=SIZES[+s]||SIZES[0];return{k,p,name:p.n+(p.id==='gs'?'':', '+sz[0]),each:p.p+sz[1],q:cart[k]}}).filter(Boolean);
const subtotal=()=>lines().reduce((a,l)=>a+l.each*l.q,0);
const add=(id,s=0,q=1)=>{const k=id+'|'+s;cart[k]=(cart[k]||0)+q;save();draw();open(true)};

// drawer
document.body.insertAdjacentHTML('beforeend',`<div id="shade" hidden></div><aside id="drawer" hidden aria-label="Shopping cart"><header><h3 style="margin:0">Your cart</h3><button id="close" aria-label="Close cart">&times;</button></header><div id="lines"></div><div class="ship"><span id="shipTxt"></span><div class="meter"><i id="meter"></i></div></div><div class="tot"><span>Subtotal</span><span id="total">$0</span></div><a class="btn" id="checkout" href="checkout.html" style="margin:14px 20px 20px">Checkout</a></aside>`);
const lineHtml=l=>`<div class="ln">${jar(l.p.c)}<div><b>${l.name}</b><div class="q"><button data-q="${l.k}" data-d="-1" aria-label="One less">&minus;</button><span>${l.q}</span><button data-q="${l.k}" data-d="1" aria-label="One more">+</button></div></div><b>${money(l.each*l.q)}</b></div>`;
function draw(){
 const ls=lines(),sum=subtotal();
 if($('count'))$('count').textContent=ls.reduce((a,l)=>a+l.q,0);
 $('lines').innerHTML=ls.length?ls.map(lineHtml).join(''):'<p>Your cart is empty.</p>';
 $('total').textContent=money(sum);
 const left=80-sum;$('shipTxt').textContent=left>0?`Add ${money(left)} more for free shipping`:'You get free shipping';
 $('meter').style.width=Math.min(100,sum/80*100)+'%';
 $('checkout').style.display=ls.length?'':'none';
 if(window.onCart)window.onCart();
}
function open(o){$('drawer').hidden=$('shade').hidden=!o;if(o)$('close').focus()}
document.addEventListener('click',e=>{const k=e.target.dataset&&e.target.dataset.q;if(k){cart[k]=Math.max(0,cart[k]+ +e.target.dataset.d);if(!cart[k])delete cart[k];save();draw()}});
if($('cartBtn'))$('cartBtn').onclick=()=>open(true);
$('close').onclick=()=>open(false);$('shade').onclick=()=>open(false);
addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});

// shop grid
if($('grid')){
 const fams=['All','Fresh','Floral','Woody','Gifts'];let f='All';
 const chips=()=>{$('chips').innerHTML=fams.map(x=>`<button aria-pressed="${x===f}">${x}</button>`).join('')};
 const grid=()=>{$('grid').innerHTML=P.filter(p=>f==='All'||p.f===f).map(p=>`<article class="card"><a class="pic" href="product.html#${p.id}" aria-label="${p.n}">${p.t?`<span class="tag">${p.t}</span>`:''}${jar(p.c)}</a><h3><a href="product.html#${p.id}">${p.n}</a></h3><p>${p.d}</p><div class="ft"><span class="pr">${p.id==='gs'?'':'From '}${money(p.id==='gs'?p.p:p.p+SIZES[1][1])}</span><a class="add" href="product.html#${p.id}" style="text-decoration:none;display:inline-flex;align-items:center">View</a></div></article>`).join('')};
 $('chips').addEventListener('click',e=>{if(e.target.matches('button')){f=e.target.textContent;chips();grid()}});
 chips();grid();
}

// product page
if($('pd')){
 const render=()=>{
  const p=P.find(x=>x.id===location.hash.slice(1))||P[0];let s=0,q=1;
  document.title=p.n+' | Saltbush Candle Co.';
  const sizes=p.id==='gs'?[]:SIZES;
  const paint=()=>{$('pd').innerHTML=`<div class="pic">${jar(p.c)}</div><div><p class="crumb"><a href="./">Shop</a> / ${p.f}</p><h1>${p.n}</h1><div class="pr">${money(p.p+(sizes[s]?sizes[s][1]:0))}</div><p>${p.d}. Hand-poured soy wax with a cotton wick, in a reusable amber jar.</p>${sizes.length?`<b>Size</b><div class="opts" id="sz">${sizes.map((z,i)=>`<button data-s="${i}" aria-pressed="${i===s}">${z[0]}</button>`).join('')}</div>`:''}<div class="qty"><button id="qm" aria-label="One less">&minus;</button><span id="qv">${q}</span><button id="qp" aria-label="One more">+</button></div><button class="btn" id="addBtn">Add to cart</button><ul class="notes"><li><span>Top notes</span><b>${p.top}</b></li><li><span>Heart</span><b>${p.mid}</b></li><li><span>Base</span><b>${p.base}</b></li><li><span>Burn time</span><b>${sizes[s]?sizes[s][2]:'About 20 hours each'}</b></li></ul></div>`;
   if($('sz'))$('sz').onclick=e=>{if(e.target.dataset.s){s=+e.target.dataset.s;paint()}};
   $('qm').onclick=()=>{q=Math.max(1,q-1);$('qv').textContent=q};$('qp').onclick=()=>{q++;$('qv').textContent=q};
   $('addBtn').onclick=()=>add(p.id,s,q);};
  paint();
  $('more').innerHTML=P.filter(x=>x.id!==p.id&&x.f===p.f).concat(P.filter(x=>x.f!==p.f)).slice(0,3).map(x=>`<article class="card"><a class="pic" href="product.html#${x.id}">${jar(x.c)}</a><h3><a href="product.html#${x.id}">${x.n}</a></h3><p>${x.d}</p></article>`).join('');
  scrollTo(0,0);
 };
 addEventListener('hashchange',render);render();
}

// checkout
if($('co')){
 let step=1,ship=9,order=null;
 const labels=['Cart','Details','Delivery and payment','Confirmed'];
 const sumHtml=()=>{const sub=subtotal(),sh=step>=3?(sub>=80?0:ship):null;return `<div class="sum"><h3>Order summary</h3>${lines().map(l=>`<div class="r"><span>${l.q} × ${l.name}</span><span>${money(l.each*l.q)}</span></div>`).join('')}<div class="r"><span>Subtotal</span><span>${money(sub)}</span></div><div class="r"><span>Shipping</span><span>${sh===null?'Next step':sh===0?'Free':money(sh)}</span></div><div class="r t"><span>Total</span><span>${money(sub+(sh||0))}</span></div></div>`};
 const bar=()=>`<ol class="steps">${labels.map((x,i)=>`<li class="${i+1===step?'on':i+1<step?'done':''}">${x}</li>`).join('')}</ol>`;
 const val=id=>$(id)?$(id).value:'';
 let info={};
 const paint=()=>{
  if(step===4){$('co').innerHTML=bar()+`<div class="ok"><div class="tick">&#10003;</div><h2>Thanks, ${info.fn||'friend'}!</h2><p>Demo order <b>${order}</b> is confirmed. In the real shop a receipt is emailed to ${info.em||'the customer'} and the shop owner gets an order notification.</p><a class="btn" href="./">Keep shopping</a></div>`;return}
  if(!lines().length){$('co').innerHTML=bar()+`<p>Your cart is empty.</p><a class="btn" href="./">Go to the shop</a>`;return}
  let main='';
  if(step===1)main=`<h2>Your cart</h2><div id="colines">${lines().map(lineHtml).join('')}</div><button class="btn" id="nx">Continue to details</button>`;
  if(step===2)main=`<h2>Your details</h2><form id="df" class="fg"><label>First name<input id="fn" required autocomplete="given-name" value="${info.fn||''}"></label><label>Last name<input id="ln" required autocomplete="family-name" value="${info.ln||''}"></label><label class="w">Email<input id="em" type="email" required autocomplete="email" value="${info.em||''}"></label><label class="w">Street address<input id="ad" required autocomplete="street-address" value="${info.ad||''}"></label><label>Suburb<input id="sb" required value="${info.sb||''}"></label><label>Postcode<input id="pc" required inputmode="numeric" value="${info.pc||''}"></label><div class="w"><button class="btn" type="submit">Continue to delivery</button> <button class="back" type="button" id="bk">Back to cart</button></div></form>`;
  if(step===3)main=`<h2>Delivery</h2><label class="ship-opt"><span><input type="radio" name="sh" value="9" ${ship===9?'checked':''}> Standard post, 3 to 6 days</span><b>${subtotal()>=80?'Free':'$9'}</b></label><label class="ship-opt"><span><input type="radio" name="sh" value="15" ${ship===15?'checked':''}> Express post, 1 to 2 days</span><b>${subtotal()>=80?'Free':'$15'}</b></label><h2 style="margin-top:28px">Payment</h2><div class="paybox"><b>Secure card payment goes here</b><br>In the real shop this box is Stripe or Shopify checkout, with card, Apple Pay, Google Pay or Afterpay. This demo takes no payment details.</div><button class="btn" id="nx">Place demo order</button> <button class="back" id="bk">Back to details</button>`;
  $('co').innerHTML=bar()+`<div class="co"><div>${main}</div>${sumHtml()}</div>`;
  if($('nx'))$('nx').onclick=()=>{if(step===3){order='SB-'+(1000+Math.floor(Math.random()*9000));cart={};save();draw()}step++;paint();scrollTo(0,0)};
  if($('bk'))$('bk').onclick=()=>{step--;paint()};
  if($('df'))$('df').onsubmit=e=>{e.preventDefault();info={fn:val('fn'),ln:val('ln'),em:val('em'),ad:val('ad'),sb:val('sb'),pc:val('pc')};step=3;paint();scrollTo(0,0)};
  document.querySelectorAll('input[name=sh]').forEach(r=>r.onchange=()=>{ship=+r.value;paint()});
 };
 window.onCart=()=>{if(step<4)paint()};
 paint();
}
draw();
}
