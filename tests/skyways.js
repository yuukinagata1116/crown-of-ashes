// Run after choose(), outside an active room.
()=>{
 const check=(v,msg)=>{if(!v)throw Error(stage+' '+msg)}
 for(stage=0;stage<5;stage++){
  loadStage();resume()
  const gun=enemies.find(o=>o.battery)
  p.x=gun.x-120;p.y=gun.y
  gun.wait=0;battery(gun,.01)
  check(shots.length===stage+1,'gun spread')
  strike(gun,100,1)
  check(p.bird?.time===14,'rescue')
  const target=enemies.find(o=>o.hp>0)
  target.x=gun.x+70;target.y=gun.y
  escort(.01)
  check(shots.filter(s=>s.type==='star').length===3,'escort')
  escort(15)
  check(!p.bird,'escort expired')
  for(const s of blocks.filter(o=>o.tower)){
   if(s.descending){
    p.fury=p.shield=0;p.on=false
    if(!stage){
     for(const r of s.rings){p.x=s.x+r.x;p.y=r.y+16;shaftTick(.01)}
     check(p.fury===7&&p.shield>=3,'dive combo')
    }else if(stage===1){
     p.x=s.x+170;p.y=floor-70;p.dash=.1;shaftTick(.01)
     check(s.broken&&p.fury===7,'pendulum parry')
     p.dash=0
    }else if(stage===2){
     p.x=s.x+88;p.y=s.shelves[0].y;p.on=true;action('descent');shaftTick(.01)
     check(s.shelves[0].gone,'shatter')
    }else if(stage===3){
     p.x=s.x+43;p.y=s.shelves[0].y;p.on=true;shaftTick(.01)
     check(s.warp&&p.y===floor-s.step,'shortcut')
    }else{
     const o=enemies.find(o=>o.tower===s)
     p.x=o.x;shaftTick(.1);p.x=s.x+50;shaftTick(1.4)
     check(o.hp<=0,'lure fire')
    }
    continue
   }
   const b=blocks.find(b=>b.shaft===s)
   p.x=stage?s.x+100:b.flower;p.y=b.y;p.on=true;p.shield=p.inv=0;p.hp=100
   shaftTick(.01)
   check(s.event&&p.hp===100,'warning')
   if(stage===0)check(b.bloom&&p.shield,'flower')
   if(stage===1||stage===4){
    shaftTick(1)
    check(p.hp<100,'danger')
   }
   if(stage===2){
    const foe=enemies.find(o=>o.tower===s),hp=foe.hp
    shots.push({x:p.x,y:s.event.y+129,r:6,dmg:10})
    shaftTick(.6)
    check(foe.hp<hp&&p.shield,'crystal counter')
   }
   if(stage===3){
    const x=s.event.x;shaftTick(.6)
    check(s.event.x<x,'ghost tracking')
   }
   p.x=s.x-1;shaftTick(.01)
   check(!s.event,'exit')
  }
 }
 stage=0;loadStage();resume()
 return true
}
