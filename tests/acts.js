// Verify the alternative routes and enemy interactions independently of the speedrun.
()=>{
 const check=(x,msg)=>{if(!x)throw Error(msg)}
 for(stage=0;stage<5;stage++){
  loadStage();resume()
  const v=course.act
  check(v.encore>=v.length&&v.encoreEnd<=gate,'missing reprise')
  if(stage===0){
   for(const m of v.marks){p.x=m.x;p.y=m.y+21;actTick(.02)}
   check(p.bird?.time===22&&p.fury===7,'canopy escort')
   escort(.02);check(Number.isFinite(p.bird.y),'escort position')
  }else if(stage===1){
   p.x=230;p.y=floor;actTick(.01);actTick(.85)
   check(p.hp<100&&v.tiles[10].y===floor-600,'sun volley')
  }else if(stage===2){
   check(p.y===floor-660,'mine spawn')
   const b=v.tiles[2]
   p.x=b.x+70;p.y=b.y;actTick(.2)
   check(!b.gone,'collapse warning')
   actTick(.26);check(b.gone,'crystal collapse')
  }else if(stage===3){
   for(let i=0;i<130;i++){p.dash=.15;actTick(.01)}
   check(p.fury===7&&v.crest===1,'shadow dodge')
   p.x=v.marks[0].x;actTick(.02)
   check(v.pause>1&&!v.echo,'lantern')
  }else{
   const o=enemies.find(o=>o.x===427)
   p.x=o.x;actTick(2);p.x=v.marks[1].x;actTick(.4)
   check(o.hp<=0&&p.hp===100,'bait breath')
  }
 }
 stage=0;loadStage();resume()
 return true
}
