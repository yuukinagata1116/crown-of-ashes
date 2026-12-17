// Browser regression checks for both the first encounter and later reprise.
()=>{
 const check=(ok,what)=>{if(!ok)throw Error(stage+' '+what)}
 const start=n=>{cancelAll();stage=n;loadStage();resume();p.inv=10;return course.scene}
 const run=n=>{for(let t=0;t<n;t++)update(1/120)}
 const enter=u=>{p.x=course.scene.start+u;p.y=floor;p.on=true}
 let w=start(0)
 enter(228);action('dash',1);run(14)
 check(w.objects[0].gone&&enemies.some(o=>o.scene&&o.hp<=0),'stag charge')
 p.x=abbey.x+452;p.y=stairY(452);p.dash=.16;run(1)
 check(p.bird&&abbey.gun.hp<=0,'ram battery')
 start(1)
 const b=course.lifts[0],home=b.x
 p.x=home+51;run(88)
 check(b.x>home+30&&p.x>home+80,'gear carrier')
 keys.add('jump');action('jump');run(1)
 check(p.vy<-500,'gear slingshot')
 w=start(2)
 enter(131);action('attack');run(148)
 check(w.objects.slice(0,5).every(b=>b.gone),'chain demolition')
 check(w.objects.slice(5).every(b=>!b.gone),'isolated fuses')
 p.x=abbey.x+125;p.y=stairY(125);action('attack');run(148)
 check(abbey.gun.hp<=0,'powder train')
 w=start(3)
 enter(96);keys.add('right');keys.add('jump');action('jump');run(114)
 check(p.x>w.start+450&&p.y===floor-128,'high portal')
 w=start(4)
 enter(80);keys.add('jump');keys.add('attack');run(67)
 check(p.y<floor-45&&shots.some(q=>q.type==='star'),'mounted flight and fire')
 keys.delete('jump');run(42)
 check(p.vy>0,'glide down')
 for(const b of w.objects.filter(o=>o.kind==='sigil').slice(0,3)){
  p.x=b.x;p.y=b.y+20;adventureTick(.01)
 }
 p.x=course.fire.start+85
 check(w.reward&&mounted(),'return flight')
 start(0)
 return true
}
