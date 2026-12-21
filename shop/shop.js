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
let _u=0;
const mix=(h,t,k)=>{const n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,m=parseInt(t.slice(1),16),R=m>>16,G=m>>8&255,B=m&255;return'#'+[r+(R-r)*k,g+(G-g)*k,b+(B-b)*k].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('')};
// studio render of one jar. o.x,o.s place it inside a 400x500 scene; o.lit adds flame
const jarG=(c,name,o={})=>{const u='j'+(++_u),x=o.x??200,y=o.y??330,s=o.s??1,w=150*s,h=170*s,l=x-w/2,t=y-h;
 return `<defs><linearGradient id="${u}g" x1="0" x2="1"><stop offset="0" stop-color="#5a2a12"/><stop offset=".18" stop-color="#9c4f22"/><stop offset=".45" stop-color="#b8662f"/><stop offset=".8" stop-color="#7a3a17"/><stop offset="1" stop-color="#4a220f"/></linearGradient><radialGradient id="${u}f"><stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/><stop offset=".35" stop-color="#ffc56b" stop-opacity=".5"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient></defs>
 <ellipse cx="${x+18*s}" cy="${y+4*s}" rx="${w*.62}" ry="${10*s}" fill="#00000026"/>
 <ellipse cx="${x}" cy="${y}" rx="${w/2}" ry="${9*s}" fill="#3a1a0a"/>
 <path d="M${l} ${t+10*s}Q${l} ${t} ${l+10*s} ${t}H${l+w-10*s}Q${l+w} ${t} ${l+w} ${t+10*s}V${y}H${l}Z" fill="url(#${u}g)"/>
 <ellipse cx="${x}" cy="${t+2*s}" rx="${w/2-4*s}" ry="${8*s}" fill="#efe6d6"/><ellipse cx="${x}" cy="${t+3*s}" rx="${w/2-14*s}" ry="${5*s}" fill="#e2d6c1"/>
 <rect x="${l+12*s}" y="${t+16*s}" width="${7*s}" height="${h-30*s}" rx="${3*s}" fill="#ffffff" opacity=".22"/>
 <rect x="${l+22*s}" y="${t+58*s}" width="${w-44*s}" height="${70*s}" rx="${2*s}" fill="#f6f2ea"/>
 <text x="${x}" y="${t+80*s}" text-anchor="middle" font-family="Manrope,sans-serif" font-size="${8.5*s}" letter-spacing="${2.4*s}" fill="#171717">SALTBUSH</text>
 <line x1="${x-14*s}" x2="${x+14*s}" y1="${t+89*s}" y2="${t+89*s}" stroke="${c}" stroke-width="${2*s}"/>
 <text x="${x}" y="${t+108*s}" text-anchor="middle" font-family="Manrope,sans-serif" font-size="${10.5*s}" font-weight="600" fill="#171717">${name}</text>
 <path d="M${x} ${t+2*s}V${t-10*s}" stroke="#2a2a2a" stroke-width="${2*s}"/>
 ${o.lit?`<circle cx="${x}" cy="${t-24*s}" r="${46*s}" fill="url(#${u}f)"/><path d="M${x} ${t-10*s}Q${x-8*s} ${t-24*s} ${x} ${t-44*s}Q${x+8*s} ${t-24*s} ${x} ${t-10*s}Z" fill="#ffd27a"/><path d="M${x} ${t-12*s}Q${x-3*s} ${t-20*s} ${x} ${t-28*s}Q${x+3*s} ${t-20*s} ${x} ${t-12*s}Z" fill="#fff6d8"/>`:''}`};
const sprig=(x,y,r,col='#8aa088')=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0Q4 -70 -6 -150" stroke="#6f7f6a" stroke-width="2.5" fill="none"/>${[20,45,70,95,120,140].map((d,i)=>`<ellipse cx="${i%2?10:-12}" cy="${-d}" rx="15" ry="8" fill="${col}" transform="rotate(${i%2?28:-28} ${i%2?10:-12} ${-d})" opacity=".95"/>`).join('')}</g>`;
const jar=(c,name='',big)=>{const bg=mix(c,'#ffffff',.72),fl=mix(c,'#ffffff',.55);return `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="500" fill="${bg}"/><rect y="350" width="400" height="150" fill="${fl}"/><rect y="350" width="400" height="2" fill="#ffffff" opacity=".5"/>${jarG(c,name||'',{x:200,y:390,s:1.25,lit:big})}</svg>`};
// cart lines keyed "id|size"
let cart={};
try{cart=JSON.parse(localStorage.getItem('saltbush-cart2'))||{}}catch(e){}
const save=()=>{try{localStorage.setItem('saltbush-cart2',JSON.stringify(cart))}catch(e){}};
const lines=()=>Object.keys(cart).filter(k=>cart[k]>0).map(k=>{const[id,s]=k.split('|');const p=P.find(x=>x.id===id);if(!p)return null;const sz=SIZES[+s]||SIZES[0];return{k,p,name:p.n+(p.id==='gs'?'':', '+sz[0]),each:p.p+sz[1],q:cart[k]}}).filter(Boolean);
const subtotal=()=>lines().reduce((a,l)=>a+l.each*l.q,0);
const add=(id,s=0,q=1)=>{const k=id+'|'+s;cart[k]=(cart[k]||0)+q;save();draw();open(true)};

window.SB={jarG,sprig,mix,P,jar};
// drawer
document.body.insertAdjacentHTML('beforeend',`<div id="shade" hidden></div><aside id="drawer" hidden aria-label="Shopping cart"><header><h3 style="margin:0">Your cart</h3><button id="close" aria-label="Close cart">&times;</button></header><div id="lines"></div><div class="ship"><span id="shipTxt"></span><div class="meter"><i id="meter"></i></div></div><div class="tot"><span>Subtotal</span><span id="total">$0</span></div><a class="btn" id="checkout" href="checkout.html" style="margin:14px 20px 20px">Checkout</a></aside>`);
const lineHtml=l=>`<div class="ln">${jar(l.p.c,l.p.n)}<div><b>${l.name}</b><div class="q"><button data-q="${l.k}" data-d="-1" aria-label="One less">&minus;</button><span>${l.q}</span><button data-q="${l.k}" data-d="1" aria-label="One more">+</button></div></div><b>${money(l.each*l.q)}</b></div>`;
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
 const grid=()=>{$('grid').innerHTML=P.filter(p=>f==='All'||p.f===f).map(p=>`<article class="card"><a class="pic" href="product.html#${p.id}" aria-label="${p.n}">${p.t?`<span class="tag">${p.t}</span>`:''}${jar(p.c,p.n)}</a><h3><a href="product.html#${p.id}">${p.n}</a></h3><p>${p.d}</p><div class="ft"><span class="pr">${p.id==='gs'?'':'From '}${money(p.id==='gs'?p.p:p.p+SIZES[1][1])}</span><a class="add" href="product.html#${p.id}" style="text-decoration:none;display:inline-flex;align-items:center">View</a></div></article>`).join('')};
 $('chips').addEventListener('click',e=>{if(e.target.matches('button')){f=e.target.textContent;chips();grid()}});
 chips();grid();
}

// product page
if($('pd')){
 const render=()=>{
  const p=P.find(x=>x.id===location.hash.slice(1))||P[0];let s=0,q=1;
  document.title=p.n+' | Saltbush Candle Co.';
  const sizes=p.id==='gs'?[]:SIZES;
  const paint=()=>{$('pd').innerHTML=`<div class="pic">${jar(p.c,p.n,1)}</div><div><p class="crumb"><a href="./">Shop</a> / ${p.f}</p><h1>${p.n}</h1><div class="pr">${money(p.p+(sizes[s]?sizes[s][1]:0))}</div><p>${p.d}. Hand-poured soy wax with a cotton wick, in a reusable amber jar.</p>${sizes.length?`<b>Size</b><div class="opts" id="sz">${sizes.map((z,i)=>`<button data-s="${i}" aria-pressed="${i===s}">${z[0]}</button>`).join('')}</div>`:''}<div class="qty"><button id="qm" aria-label="One less">&minus;</button><span id="qv">${q}</span><button id="qp" aria-label="One more">+</button></div><button class="btn" id="addBtn">Add to cart</button><ul class="notes"><li><span>Top notes</span><b>${p.top}</b></li><li><span>Heart</span><b>${p.mid}</b></li><li><span>Base</span><b>${p.base}</b></li><li><span>Burn time</span><b>${sizes[s]?sizes[s][2]:'About 20 hours each'}</b></li></ul></div>`;
   if($('sz'))$('sz').onclick=e=>{if(e.target.dataset.s){s=+e.target.dataset.s;paint()}};
   $('qm').onclick=()=>{q=Math.max(1,q-1);$('qv').textContent=q};$('qp').onclick=()=>{q++;$('qv').textContent=q};
   $('addBtn').onclick=()=>add(p.id,s,q);};
  paint();
  $('more').innerHTML=P.filter(x=>x.id!==p.id&&x.f===p.f).concat(P.filter(x=>x.f!==p.f)).slice(0,3).map(x=>`<article class="card"><a class="pic" href="product.html#${x.id}">${jar(x.c,x.n)}</a><h3><a href="product.html#${x.id}">${x.n}</a></h3><p>${x.d}</p></article>`).join('');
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
