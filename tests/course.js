// Evaluate in Playwright after choose(job), once per class.
()=>{
 const out=[]
 gear.clear();stage=power=loot=0;stock=[0,0]
 for(let n=0;n<5;n++){
  stage=n;loadStage();resume()
  let prior=p.x,falls=0,heals=0
  const {x}=keep,rx=432
  keys.add('attack')
  const walk=dir=>{keys.delete('left');keys.delete('right');if(dir)keys.add(dir>0?'right':'left')}
  for(let i=0;i<16000&&mode==='play';i++){
   if(p.hp<42&&stock[0]){pause();$("#useHP").click();resume();keys.add("attack");heals++}
   if(room&&room.kind===0){
    if(enemies[0].hp>0){walk(Math.sign(enemies[0].x-p.x));if(i%80===0){action("magic");release("magic")}}
    else if(!room.used&&p.y===196&&p.x>50)walk(-1)
    else if(room.used){if(p.x<40){action("descent");keys.add("attack")}else walk(-1)}
    else if(p.x<150){walk(1);if(p.x>43&&p.on){keys.add("jump");action("jump")}}
    else if(p.x<275){walk(1);if(p.on){keys.add("jump");action("jump")}}
    else {walk(0);if(p.on&&p.y>93){keys.add("jump");action("jump")}}
   }else if(!room&&nearby()?.kind===0){action("descent");keys.add("attack")}
   else if(room){
    const foe=enemies.find(o=>o.hp>0)
    if(foe){walk(job&&Math.abs(foe.x-p.x)<160?0:Math.sign(foe.x-p.x));if(i%100===0&&p.mp>=5){action("magic");release("magic")}}
    else if(!gear.has(stage))walk(1)
    else if(p.x<40){action('descent');keys.add('attack')}
    else walk(-1)
   }else if(nearby()?.kind===2&&!gear.has(stage)){
    action('descent');keys.add('attack')
   }else if(locked){
    walk(p.x<boss.x?1:-1);if(i%85===0)action("dash")
    if(i%64===0&&p.mp>=5){action('magic');release('magic')}
   }else{
    walk(1)
    if(p.x<abbey.x){
     const s=blocks.find(s=>!s.thin&&p.x>=s.x&&p.x<s.x+s.w)
     if(p.on&&s&&(!s.ridge||blocks[blocks.indexOf(s)+1].y<s.y)&&s.x+s.w-p.x<9&&s.x+s.w<gate){keys.add('jump');action('jump')}
    }
   }
   update(1/120)
   if(!room&&prior-p.x>15&&p.x!==x+rx)falls++
   prior=p.x
  }
  if(!gear.has(n)||boss.hp>0||mode!==(n===4?'win':'level')||falls)
   throw Error(JSON.stringify({job,stage,mode,falls,x:p.x,y:p.y,hp:p.hp,boss:boss.hp}))
  out.push({stage,mode,heals,hp:p.hp,length:gate})
  cancelAll()
 }
 return out
}
