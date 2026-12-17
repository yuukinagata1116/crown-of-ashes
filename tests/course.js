// Evaluate in Playwright after choose(job), once per class.
()=>{
 const out=[]
 gear.clear();stage=power=loot=0;stock=[0,0]
 for(let n=0;n<5;n++){
  stage=n;loadStage();resume()
  let mirrorHeight=floor,falls=0,heals=0
  keys.add('attack')
  const walk=dir=>{keys.delete('left');keys.delete('right');if(dir)keys.add(dir>0?'right':'left')}
  for(let i=0;i<16000&&mode==='play';i++){
   if(p.hp<42&&stock[0]){pause();$("#useHP").click();resume();keys.add("attack");heals++}
   if(room&&room.kind===0){
    const target=enemies.find(o=>o.hp>0)
    if(target){walk(Math.sign(target.x-p.x));if(target.species===1&&p.on){keys.add("jump");action("jump")}if(i%80===0){action("magic");release("magic")}}
    else if(room.used){
     if(nearby()){action("descent");keys.add("attack")}
     else walk(Math.sign(180-p.x))
    }else{
     walk(Math.sign((p.y<=144?270:120)-p.x))
     if(p.on){keys.add("jump");action("jump")}
    }
   }else if(!room&&nearby()?.kind===0){action("descent");keys.add("attack")}
   else if(room){
    const foe=enemies.find(o=>o.hp>0)
    if(foe){walk(job&&Math.abs(foe.x-p.x)<160?0:Math.sign(foe.x-p.x));if(i%100===0&&p.mp>=5){action("magic");release("magic")}}
    else if(!gear.has(stage))walk(1)
    else if(nearby()){action('descent');keys.add('attack')}
    else walk(Math.sign(180-p.x))
   }else if(nearby()?.kind===2&&!gear.has(stage)){
    action('descent');keys.add('attack')
   }else if(locked){
    walk(p.x<boss.x?1:-1);if(i%85===0)action("dash")
    if(i%64===0&&p.mp>=5){action('magic');release('magic')}
   }else{
    walk(1)
    const d=district
    if(p.x>=d.start&&p.x<d.start+d.length-30){
     const door=d.locks.find(g=>!g.open)
     if(door?.seals){
      const seal=door.seals.find(s=>!s.lit)
      const dir=Math.sign(seal.x-p.x)
      walk(Math.abs(seal.x-p.x)<4?0:dir)
      if(p.on&&p.y>seal.y&&Math.abs(seal.x-p.x)<101){
       keys.add('jump');action('jump')
      }
     }else if(door?.wave){
      const foe=door.foes.find(o=>o.hp>0)
      if(foe){
       walk(Math.sign(foe.x-p.x))
       if(foe.id===2&&p.on){keys.add('jump');action('jump')}
      }
     }
     if(p.on&&d.gaps.some(x=>x-p.x>0&&x-p.x<36)){
      keys.add('jump');action('jump')
     }
     for(const b of d.boats){
      if(p.x>=b.x+53&&p.x<b.x+b.w&&b.x<b.origin+b.travel)walk(0)
     }
    }else if(course.mirror?.state===1){
     const m=course.mirror
     if(p.on)mirrorHeight=p.y
     const target=m.lit?m.west:mirrorHeight>floor-55?m.key+237:mirrorHeight>floor-106?m.key+126:m.key
     walk(Math.abs(target-p.x)<3?0:Math.sign(target-p.x))
     if(p.on){keys.add('jump');action('jump')}
    }else if(inCart()){
     if(p.on&&course.cart.breaks.some(x=>x-p.x>0&&x-p.x<54)){keys.add("jump");action("jump")}
    }else if(p.x<gate){
     const s=blocks.find(s=>!s.thin&&p.x>=s.x&&p.x<s.x+s.w)
     const lift=course.lifts.find(b=>p.x>=b.x&&p.x<b.x+b.w)
     if(lift){
      if(p.x>lift.x+65&&lift.y>lift.base-144)walk(0)
     }else if(s?.descending){
      if(p.on&&p.y<s.y)action("descent")
     }else if(s?.tower){
      const u=p.x-s.x
      const level=Math.round((s.y-p.y)/s.step)
      if(p.on&&level<4){
       const target=level===0?120:level%2?123:217
       walk(Math.sign(target-u))
       if(Math.abs(u-target)<3){
        keys.add('jump');action('jump')
        walk(!level?0:level%2?1:-1)
       }
      }else if(!p.on)walk(Math.abs(u-120)<3&&p.vx===0?0:p.dir)
     }else if(p.on&&s&&!s.surface&&(!s.ridge||blocks[blocks.indexOf(s)+1].x>s.x+s.w||blocks[blocks.indexOf(s)+1].y<s.y)&&s.x+s.w-p.x<9&&s.x+s.w<gate){keys.add('jump');action('jump')}
    }
   }
   update(1/120)
   if(!room&&p.notice?.includes("落下")&&p.noticeTime===1.1)falls++
  }
  if(!gear.has(n)||boss.hp>0||mode!==(n===4?'win':'level')||falls)
   throw Error(JSON.stringify({job,stage,mode,falls,x:p.x,y:p.y,hp:p.hp,boss:boss.hp,offset:p.x-district.start,locks:district.locks}))
  out.push({stage,mode,heals,hp:p.hp,length:gate})
  cancelAll()
 }
 return out
}
