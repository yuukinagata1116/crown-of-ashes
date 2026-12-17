()=>{
 const check=(ok,label)=>{if(!ok)throw Error(label+' stage '+stage)}
 const species=new Set()
 for(stage=0;stage<5;stage++){
  loadStage();resume()
  for(const tower of blocks.filter(b=>b.tower)){
   const guards=enemies.filter(o=>o.tower===tower)
   check(guards.length===2,'empty shaft')
   for(const o of guards)species.add(o.species)
   strike(guards[0],100,1)
   check(p.shield>1,'missing wind shield')
  }
  locked=true;p.x=gate+88;p.y=floor
  boss.target=p.x;boss.wait=0
  bossAI(boss,.01,1)
  check(boss.fields?.length===[5,1,5,2,2][stage],'signature')
  check(boss.fields.every(a=>a.t<0&&a.w>0&&a.h>0),'warning')
  const hp=p.hp
  fields(boss,.1)
  check(p.hp===hp,'early damage')
  fields(boss,2)
  check(!boss.fields.length,'lingering attack')
  loadStage();resume()
  p.dash=.13
  shots.push({type:'shaft',x:p.x,y:p.y-17,vx:-209,vy:0,r:3})
  update(1/120)
  check(shots.some(s=>s.type==='shaft'&&s.dmg&&s.vx>0),'deflection')
 }
 check(species.size===3,'missing species')
 stage=0;loadStage();resume()
 return true
}
