const express=require('express'),crypto=require('crypto'),fs=require('fs');
const {ADMIN_PASSWORD:PASS,DATABASE_URL:DB,PORT=3000}=process.env;
if(!PASS||PASS.length<8){console.error('Set ADMIN_PASSWORD (8+ characters)');process.exit(1)}
const seed=`Cement|Ghacem cement|;Cement|Super Strong cement|116;Cement|Unicem cement|85;Cement|Super Rapid cement|94
Iron rods|10mm rod|37;Iron rods|11.5mm rod|46.5;Iron rods|12mm rod|56;Iron rods|14mm rod|73.5;Iron rods|15mm rod|;Iron rods|16mm rod|98;Iron rods|3/8 rod|20
Nails|Wall nails|98;Nails|Roofing nails|50;Nails|1 inch nails|70;Nails|1½ inch nails|70;Nails|4 inch nails|50;Nails|Tropical nails|150
Roofing|Westhill roofing sheet T.16|1400;Roofing|Westhill roofing sheet T.15|1300;Roofing|1 Star roofing sheet|400
Wood and fittings|Plywood|105;Wood and fittings|Ceiling button|30;Wood and fittings|Louvre window frame (6 blades)|43;Wood and fittings|Padlock|
Tools|Head pan (black)|60;Tools|Head pan (silver)|45;Tools|Shovel|60;Tools|Pickaxe|70;Tools|Wheelbarrow (blue)|700;Tools|Wheelbarrow (silver)|600;Tools|Wheelbarrow (blue-black)|750
Other|Black net|150;Other|Binding wire coil (small)|60;Other|Binding wire coil (big)|70;Other|Leyland paint|
Blocks, sand and stones|4 inch sandcrete block|;Blocks, sand and stones|5 inch sandcrete block|;Blocks, sand and stones|6 inch sandcrete block|;Blocks, sand and stones|Solid block|;Blocks, sand and stones|Sand|;Blocks, sand and stones|Quarry chippings|;Blocks, sand and stones|Quarry dust|;Blocks, sand and stones|Gravel|
Wood and fittings|Wawa board|;Wood and fittings|Odum timber|;Wood and fittings|2x2 wood|;Wood and fittings|2x3 wood|;Wood and fittings|2x4 wood|;Wood and fittings|2x6 wood|;Wood and fittings|Bamboo scaffold pole|;Wood and fittings|Wooden scaffold pole|
Roofing|Ridge cap|;Roofing|Flashing|;Roofing|Gutter|;Roofing|T&G ceiling panel|;Roofing|PVC ceiling panel|;Roofing|Roofing screws|
Doors, windows and security|Wooden door|;Doors, windows and security|Metal door|;Doors, windows and security|Door frame|;Doors, windows and security|Door lock|;Doors, windows and security|Hinges|;Doors, windows and security|Door handle|;Doors, windows and security|Louvre blades|;Doors, windows and security|Sliding window|;Doors, windows and security|Burglar proof|;Doors, windows and security|Mosquito netting|
Plumbing|PVC pipe ½ inch|;Plumbing|PVC pipe ¾ inch|;Plumbing|PVC pipe 1 inch|;Plumbing|PVC pipe 2 inch|;Plumbing|PVC pipe 4 inch|;Plumbing|PVC elbow|;Plumbing|PVC tee|;Plumbing|PVC glue|;Plumbing|Thread tape|;Plumbing|Tap|;Plumbing|Valve|;Plumbing|Water tank|;Plumbing|WC set|;Plumbing|Wash basin|;Plumbing|Shower|
Electrical|Electrical cable|;Electrical|Conduit pipe|;Electrical|Junction box|;Electrical|Socket|;Electrical|Switch|;Electrical|Bulb|;Electrical|Circuit breaker|;Electrical|Distribution board|
Tiles and finishing|Floor tiles|;Tiles and finishing|Wall tiles|;Tiles and finishing|Tile cement|;Tiles and finishing|Grout|;Tiles and finishing|White cement|;Tiles and finishing|Wall putty (POP)|;Tiles and finishing|Emulsion paint|;Tiles and finishing|Oil paint|;Tiles and finishing|Thinner|;Tiles and finishing|Paint brush|;Tiles and finishing|Paint roller|;Tiles and finishing|Sandpaper|
Tools|Trowel|;Tools|Hammer|;Tools|Saw|;Tools|Cutlass|;Tools|Spade|;Tools|Tape measure|;Tools|Spirit level|;Tools|Line and pins|;Tools|Bucket|;Tools|Sieve mesh|
Site materials and safety|BRC wire mesh|;Site materials and safety|Damp-proof membrane|;Site materials and safety|Waterproofing chemical|;Site materials and safety|Safety boots|;Site materials and safety|Gloves|;Site materials and safety|Helmet|`
.split(/[;\n]/).map((l,i)=>{const [category,name,p]=l.split('|');return{id:i+1,category,name,price:p?+p:null,image:''}});
let load,save;
if(DB){
  const {Pool}=require('pg'),pool=new Pool({connectionString:DB});
  const ready=(async()=>{await pool.query('create table if not exists store(id int primary key,data jsonb)');
    await pool.query('insert into store values(1,$1) on conflict do nothing',[JSON.stringify(seed)])})();
  ready.catch(e=>{console.error(e);process.exit(1)});
  load=async()=>{await ready;return(await pool.query('select data from store where id=1')).rows[0].data};
  save=d=>pool.query('update store set data=$1 where id=1',[JSON.stringify(d)]);
}else{
  if(process.env.RENDER||process.env.VERCEL){console.error('Set DATABASE_URL, or changes will be lost');process.exit(1)}
  load=async()=>fs.existsSync('data.json')?JSON.parse(fs.readFileSync('data.json')):seed;
  save=async d=>fs.writeFileSync('data.json',JSON.stringify(d));
}
const secret=crypto.createHash('sha256').update('session:'+PASS+(DB||'')).digest(),sign=t=>crypto.createHmac('sha256',secret).update(String(t)).digest('hex');
const same=(a,b)=>crypto.timingSafeEqual(Buffer.from(sign(a)),Buffer.from(sign(b)));
const auth=(q,r,n)=>{const [exp,s]=String(q.headers.authorization||'').split('.');
  s&&+exp>Date.now()&&same(s,sign(exp))?n():r.status(401).json({error:'Please log in again'})};
const app=express();app.use(express.json({limit:'400kb'}));app.use(express.static(__dirname+'/public',{extensions:['html']}));
const wrap=f=>(q,r)=>f(q,r).catch(e=>{console.error(e);r.status(500).json({error:'Server error, try again'})});
let fails=0;setInterval(()=>fails=0,15*60e3).unref();
app.post('/api/login',(q,r)=>{if(fails>=10)return r.status(429).json({error:'Too many tries. Wait 15 minutes'});
  if(!same(q.body.password||'',PASS)){fails++;return r.status(401).json({error:'Wrong password'})}
  const exp=Date.now()+8*36e5;r.json({token:exp+'.'+sign(exp)})});
app.get('/api/products',wrap(async(q,r)=>r.json(await load())));
let queue=Promise.resolve();
const change=f=>wrap(async(q,r)=>{const job=queue.then(async()=>{const d=[...await load()];const out=f(d,q);if(out)return r.status(400).json({error:out});await save(d);r.json({ok:true})});queue=job.catch(()=>{});await job});
app.post('/api/products',auth,change((d,q)=>{const {id,name,category,price,image}=q.body;
  const p=price===''||price==null?null:+price;
  if(!String(name||'').trim()||!String(category||'').trim()||(p!==null&&!(p>=0)))return'Enter a name, category and valid price';
  if(image&&!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(image))return'Invalid picture';
  const i=d.findIndex(x=>x.id===id),item={id:i<0?Date.now():id,name:String(name).trim(),category:String(category).trim(),price:p,image:image||''};
  i<0?d.push(item):d[i]=item}));
app.delete('/api/products/:id',auth,change((d,q)=>{const i=d.findIndex(x=>x.id===+q.params.id);if(i<0)return'Item not found';d.splice(i,1)}));
app.get('/',(q,r)=>r.redirect('/index.html'));app.get('/admin',(q,r)=>r.redirect('/admin.html'));
module.exports=app;
app.listen(PORT,()=>console.log('http://localhost:'+PORT));
