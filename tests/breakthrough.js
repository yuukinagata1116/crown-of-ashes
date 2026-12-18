// Run in a fresh browser after choosing a class.
()=>{
 const check=(v,msg)=>{if(!v)throw Error(stage+' '+msg)}
 const reset=n=>{stage=n;loadStage();resume();return course.front[0]}
 check(frontArt.naturalWidth&&legionArt.naturalWidth,'missing art')
 for(let n=0;n<5;n++){
  reset(n)
  p.x=course.frontStart+42;p.y=floor
  for(let i=0;i<10;i++)raidsTick(1/120)
  const wave=enemies.filter(o=>o.raid)
  check(wave.length>=5&&new Set(wave.map(o=>o.x)).size>=5,'opening pack')
  check(course.front.some(b=>b.x<course.frontStart||b.x>=course.frontStart+1400),'no second encounter')
 }
 const plant=reset(0)
 p.x=plant.x-35;p.y=frontY(p.x)
 keys.add('right');motion(.01);keys.delete('right')
 check(p.x===plant.x-35,'plant collision')
 keys.add('attack')
 for(let i=0;i<190&&plant.life>0;i++)update(1/120)
 cancelAll()
 check(plant.life<=0,'plant cannot be broken')
 const fist=reset(1)
 p.x=fist.x;p.y=fist.y
 frontTick(.91)
 check(fist.hit&&p.hp<100,'piston slam')
 const cart=reset(2)
 p.x=cart.x-33;p.y=cart.y
 shots.push({x:cart.x,y:cart.y-20,r:5,hits:new Set(),dmg:10})
 frontTick(.01);frontTick(.05)
 check(cart.reflected&&cart.x>cart.origin,'counter')
 const grave=reset(3)
 p.x=grave.x-100;frontTick(.9)
 check(shots.length===1,'grave')
 const drake=reset(4)
 p.x=drake.x-130;frontTick(.7)
 check(drake.x<drake.origin&&shots.length,'wyvern pass')
 reset(0)
 return true
}
