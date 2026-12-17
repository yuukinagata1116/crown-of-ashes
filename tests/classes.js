// Evaluate after starting a game. Use two aligned targets to distinguish normal attacks.
()=>{
 const check=(ok,label)=>{if(!ok)throw Error(label)}
 for(const n of [1,2]){
  choose(n);gear.clear();stage=power=0;loadStage();resume()
  enemies=[enemy(125,196,1,100,0),enemy(163,196,1,100,0)]
  p.combo=2;p.chain=1
  keys.add('attack');sword();keys.delete('attack')
  p.cut=p.duration/2;sword()
  check(p.mp===100,'free attack')
  check(shots.length===(n===1?2:1),'third attack')
  for(let i=0;i<70;i++)monsters(1/120)
  check(enemies[0].hp<100,'first target')
  check((enemies[1].hp<100)===(n===2),'splash')
  p.y=110;p.on=false;p.cut=0
  keys.add('attack');sword();keys.delete('attack')
  p.cut=p.duration/2;sword()
  monsters(.01)
  check(shots[0].vy>0,'aim from above')
  if(n===2){
   action('magic');keys.add('jump');p.vy=180;motion(.01)
   check(p.vy===52,'float')
   release('magic');keys.delete('jump')
   check(p.mp===95,'release cost')
  }
  cancelAll()
 }
 return true
}
