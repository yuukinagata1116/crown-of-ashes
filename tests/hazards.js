// Compare a stationary character and a timed jump against the same hazard.
()=>{
 const check=(ok,what)=>{if(!ok)throw Error(stage+' '+what)}
 for(stage=0;stage<5;stage++){
  loadStage();resume()
  const hazard=district.events.find(a=>a.roll)
  const u=hazard.x-82
  for(const jump of [false,true]){
   Object.assign(hazard,{age:0,done:false})
   p.x=u;p.y=stairY(u-abbey.x);p.hp=100;p.vy=p.inv=0;p.on=true
   for(let i=0;i<180;i++){
    if(jump&&i===Math.floor(120*(hazard.delay+82/(128+stage*12)-.39))){
     keys.add('jump');action('jump')
    }
    ambushes(1/120);motion(1/120)
    if(i===30)check(hazard.age>0&&p.hp===100,'warning')
   }
   cancelAll()
   check(jump?p.hp===100:p.hp<100,'jump='+jump+' hp='+p.hp)
  }
  if(stage===4)check(district.gaps.length===3,'missing lava gaps')
 }
 stage=0;loadStage();resume()
 return true
}
