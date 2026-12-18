// Run in a fresh game with a class selected.
()=>{
 const check=(v,msg)=>{if(!v)throw Error(stage+' '+msg)}
 for(stage=0;stage<5;stage++){
  loadStage();resume()
  for(const r of course.raids){
   p.x=r.x+r.width*.44
   for(let i=0;i<720;i++)raidsTick(1/120)
   const pack=enemies.filter(o=>o.raid===r)
   check(pack.length===r.count,'incomplete wave '+r.x)
   check(pack.every(o=>o.heavy?o.hp>=74:o.hp===1),'armour')
   check(pack.every(o=>o.air||o.y===raidFloor(r,o.x)),'ground')
   raidsTick(1)
   check(enemies.filter(o=>o.raid===r).length===pack.length,'repeat wave')
  }
  bottles.set(stage,0)
  const heavy=enemies.find(o=>o.raid&&o.heavy)
  p.hp=p.mp=50
  const swarm=enemies.filter(o=>o.raid&&!o.heavy)
  for(const o of swarm.slice(0,6)){
   strike(o,1,1)
   check(o.hp===0,'one hit')
   p.x=o.x;p.y=o.y;lootTick(.01)
  }
  check(p.hp===57&&p.mp===58,'small recovery')
  strike(heavy,19,1);check(heavy.hp>0,'armour survival')
  strike(heavy,200,1)
  p.x=heavy.x;p.y=heavy.y;lootTick(.01)
  check(p.fury===7,'fury')
  const dummy=enemy(30,196,1,100,0)
  strike(dummy,20,1);check(dummy.hp===75,'damage boost')
  p.x=40;p.y=floor;p.inv=20
  for(let i=0;i<880;i++)update(1/120)
  check(p.fury<=0,'expired boost')
 }
 bottles.clear();stage=0;loadStage();resume()
 return true
}
