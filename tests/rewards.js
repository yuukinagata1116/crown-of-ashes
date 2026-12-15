// Playwright: page.evaluate(Path('tests/rewards.js').read_text()) on a fresh game page.
// Simulate the last enemy dying at range, with the player still at the entrance.
()=>{
 const check=(ok,reason)=>{
  if(!ok)throw Error(classes[job].name+' stage '+stage+' '+reason)
 }
 for(let n=0;n<3;n++){
  choose(n)
  gear.clear()
  power=0
  for(stage=0;stage<5;stage++){
   stock=[0,0]
   loadStage()
   resume()
   check(new Set(doors.map(d=>d.kind)).size===3,'missing room')
   for(const d of doors){
    p.x=d.x;p.y=d.y;p.on=true
    action('descent')
    check(room===d,'entry')
    update(.005)
    check(!d.used&&(d.kind===2?!gear.has(stage):stock[d.kind]===0),'locked reward')
    enemies.forEach(o=>o.hp=0)
    update(.005)
    update(.005)
    check(d.used,'unclaimed reward')
    if(d.kind===2)check(gear.has(stage),'missing equipment')
    else check(stock[d.kind]===1,'incorrect bottle count')
    action('descent')
    check(!room&&p.x===d.x,'return')
   }
  }
 }
 stage=0
 gear.clear()
 stock=[3,3]
 loadStage()
 resume()
 for(const d of doors.filter(d=>d.kind<2)){
  const k=d.kind,stat=k?'mp':'hp'
  p.x=d.x;p.y=d.y;p.on=true
  action('descent')
  enemies.forEach(o=>o.hp=0)
  update(.005)
  check(d.used&&d.pending&&stock[k]===3,'lost full reward')
  action('descent')
  check(!room,'leave before refill')
  for(const expected of [3,2]){
   p[stat]=21
   pause()
   $(k?'#useMP':'#useHP').click()
   check(d.used&&p[stat]===100&&stock[k]===expected,'refill count')
   resume()
   update(.005)
  }
 }
 return true
}
