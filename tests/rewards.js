// Playwright: page.evaluate(Path('tests/rewards.js').read_text()) on a fresh game page.
// Simulate the last enemy dying at range, with the player still at the entrance.
()=>{
 const check=(ok,reason)=>{
  if(!ok)throw Error(classes[job].name+' stage '+stage+' '+reason)
 }
 const unlock=d=>{
  enemies.forEach(o=>o.hp=0)
  if(!d.lit)return
  for(let i=0;i<d.lit.length;i++){
   const [x,y]=springPoint(d,i)
   Object.assign(p,{x:stage===2?x-20:x,y:stage===1?y:y+18,on:true,vy:0,dir:1,cool:0,cut:0})
   if(stage===2)action('attack')
   if(stage===4)action('dash')
   update(.005)
   for(let t=0;stage===2&&!d.lit[i]&&t<60;t++)update(1/120)
   check(d.lit[i],'missed node '+i)
  }
  Object.assign(p,{x:180,y:floor,on:true,vy:0,dash:0})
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
    if(d.kind===2){
     p.x=keep.x+134;p.y=keepY(134);p.on=true;p.inv=3
     keys.add('right')
     for(let tick=0;tick<190;tick++)update(1/120)
     cancelAll()
     paint()
     check(!vaultButton.hidden&&vaultButton.textContent.includes(relics[stage]),'visible entrance')
    }else{
     p.x=d.x;p.y=d.y;p.on=true
    }
    if(d.kind<2){
     p.x+=16
     update(.005);update(.005)
     check(d.taken&&stock[d.kind]===1,'outside pickup')
    }
    if(d.kind===2)vaultButton.click()
    else action('descent')
    check(room===d,'entry')
    update(.005)
    check(!d.used&&(d.kind===2?!gear.has(stage):stock[d.kind]===1),'locked reward')
    unlock(d)
    update(.005)
    update(.005)
    check(d.used,'unclaimed reward')
    if(d.kind===2)check(gear.has(stage),'missing equipment')
    else check(stock[d.kind]===2,'incorrect bottle count')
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
  unlock(d)
  update(.005)
  check(d.used&&d.pending&&stock[k]===3,'lost full reward')
  action('descent')
  check(!room,'leave before refill')
  for(const expected of [3,3,2]){
   p[stat]=21
   pause()
   $(k?'#useMP':'#useHP').click()
   check(d.used&&p[stat]===100&&stock[k]===expected,'refill count')
   resume()
   update(.005)
  }
 }
 // Forest MP pickup from the lower ledge, without entering the challenge room.
 choose(1)
 gear.clear()
 power=stage=0
 stock=[1,1]
 loadStage();resume()
 const blue=doors.find(d=>d.kind===1)
 p.hp=9;p.mp=85
 p.x=blue.x-209;p.y=blue.y+51
 keys.add('right');keys.add('jump');action('jump')
 for(let tick=0;tick<195;tick++){
  if(p.x>=blue.x+16)keys.delete('right')
  update(1/120)
 }
 cancelAll()
 check(p.on&&p.y===blue.y&&nearby()===blue,'landing at forest MP door')
 check(!room&&blue.taken&&!blue.used&&stock[1]===2,'MP bottle collected once')
 pause();$('#useMP').click()
 check(p.mp===100&&stock[1]===1,'new bottle usable')
 resume()
 return true
}
