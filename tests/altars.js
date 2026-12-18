// No room transfers: every encounter stays on the scrolling course.
()=>{
 const check=(ok,msg)=>{if(!ok)throw Error(msg)}
 for(stage=0;stage<5;stage++){
  loadStage();resume()
  const m=course.mission
  check(!document.querySelector('#vault'),'old entrance')
  check(!blocks.some(s=>s.elevator||s.ferry),'carrier')
  p.x=m.start+20;p.y=m.y
  if(stage===0)for(const b of m.targets){p.x=b.x;p.y=b.y;missionTick(.01)}
  if(stage===1)for(const b of m.targets){p.x=b.x;missionTick(.01);p.x+=70;missionTick(.91)}
  if(stage===2){missionTick(.01);p.x=m.end-20;missionTick(.1)}
  if(stage===3){strike(m.foe,500,1);missionTick(.01)}
  if(stage===4){
   const hit=()=>shots.push({x:m.end-115,y:m.y-30,dmg:120,hits:new Set()})
   hit();missionTick(.1);check(m.hp===106,'closed jaw')
   m.time=3;missionTick(.1)
  }
  check(m.done,'mission '+stage)
 }
 stage=0;loadStage();resume()
 return true
}
