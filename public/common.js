const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const icons={Cement:'🧱','Iron rods':'🏗️',Nails:'🔩',Roofing:'🏠','Wood and fittings':'🪵',Tools:'🛠️','Blocks, sand and stones':'🪨','Doors, windows and security':'🚪',Plumbing:'🚰',Electrical:'💡','Tiles and finishing':'🎨','Site materials and safety':'🦺'};
const pic=p=>`<div class="pic">${p.image?`<img src="${p.image}" alt="${esc(p.name)}">`:icons[p.category]||'📦'}</div>`;
const money=n=>n==null?'Call for price':'GH₵'+n.toLocaleString('en-GH',{maximumFractionDigits:2});
async function api(url,opt={}){const r=await fetch(url,opt),d=await r.json();if(!r.ok)throw Error(d.error);return d}
