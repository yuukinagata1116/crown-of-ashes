// Force both sides of the draw. No dependence on random luck.
()=>{
 const check=(ok,msg)=>{if(!ok)throw Error(msg)}
 for(let n=0;n<3;n++){
  choose(n);gear.clear();bottles.clear()
  for(stage=0;stage<5;stage++){
   stock=[0,0];loadStage();resume()
   const slot=stage%2
   spoils(p,()=>.008)
   check(!bottles.has(stage),'threshold')
   let r=0
   spoils(p,()=>r++?slot:0)
   for(let i=0;i<100;i++)spoils(p,()=>0)
   check(course.drops.filter(d=>d.kind>=3).length===1,'duplicate flask')
   lootTick(.01)
   check(stock[slot]===1&&stock[1-slot]===0,'wrong recovery')
   const key=slot?'mp':'hp'
   p[key]=12;pause();$(slot?'#useMP':'#useHP').click()
   check(p[key]===100&&!stock[slot],'pause heal');resume()
   loadStage();spoils(p,()=>0)
   check(!course.drops.some(d=>d.kind>=3),'revisit farming')
   const o=keep.guardian
   check(enemies.includes(o)&&!gear.has(stage),'field guardian')
   strike(o,500,1);claimReward()
   check(gear.has(stage),'field gear')
  }
 }
 stage=0;gear.clear();stock=[0,0];bottles.clear();loadStage();resume()
 return true
}
