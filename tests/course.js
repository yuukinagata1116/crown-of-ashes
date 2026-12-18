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
   const m=course.mission
   const target=keep.guardian
   if(!gear.has(stage)&&Math.abs(target.x-p.x)<165){
    walk(job&&Math.abs(target.x-p.x)<138?0:Math.sign(target.x-p.x))
    if(i%84===0&&p.mp>=5){action("magic");release("magic")}
   }else if(!m.done&&p.x>=m.start&&p.x<m.end&&stage!==2){
    if(stage===0){
     const next=m.targets.find(b=>!b.lit)
     const b=p.y>next.y+85?{x:next.x-116,y:next.y+50}:next
     walk(Math.abs(b.x-p.x)>3?Math.sign(b.x-p.x):0)
     if(p.on&&Math.abs(b.x-p.x)<100&&p.y>b.y+24){keys.add("jump");action("jump")}
    }else if(stage===1){
     walk(1)
    }else if(stage===3){
     walk(Math.sign(m.foe.x-p.x))
    }else{
     walk(p.x<m.end-169?1:0)
     if(p.on&&m.time%4.1>1.23&&m.time%4.1<2.2){keys.add('jump');action('jump')}
    }
   }else if(locked){
    walk(p.x<boss.x?1:-1);if(i%85===0)action("dash")
    if(i%64===0&&p.mp>=5){action('magic');release('magic')}
   }else{
    walk(1)
    const d=district
    if(stage===1&&p.x<565){
     const k=Math.round((floor-p.y)/60)
     const v=course.act
     if(p.on&&k<10){
      const b=v.tiles[k+1]
      const target=b.x+69
      const from=k?v.tiles[k]:v.tiles[0]
      const takeoff=clamp(target,from.x+12,from.x+from.w-12)
      walk(Math.abs(takeoff-p.x)<2?0:Math.sign(takeoff-p.x))
      if(Math.abs(takeoff-p.x)<3){
       v.aim=target;keys.add('jump');action('jump')
      }
     }else if(!p.on&&v.aim)walk(Math.abs(p.x-v.aim)<2?0:Math.sign(v.aim-p.x))
    }else if(p.x>=d.start&&p.x<d.start+d.length-30){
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
    }else if(course.mirror?.state===1){
     const m=course.mirror
     if(p.on)mirrorHeight=p.y
     const target=m.lit?m.west:mirrorHeight>floor-55?m.key+237:mirrorHeight>floor-106?m.key+126:m.key
     walk(Math.abs(target-p.x)<3?0:Math.sign(target-p.x))
     if(p.on){keys.add('jump');action('jump')}
    }else if(p.x<gate){
     const s=blocks.find(s=>!s.thin&&p.x>=s.x&&p.x<s.x+s.w)
     if(s?.descending){
      if(p.on&&p.y<s.y)action('descent')
     }else if(s?.tower){
      const u=p.x-s.x
      const level=Math.round((s.y-p.y)/s.step)
      const path=[
       [[60,103],null,[103,230]],
       [[65,82],[88,186],[203,280],[259,214]],
       [[72,95],[95,191],null,[204,276]],
       [[206,293],null,null,[107,222]],
       [[85,115],[125,222],[207,142],[153,247]]
      ][stage]
      if(p.on&&level<4){
       const pair=path[level]
       if(!pair){walk(1)}
       else{
        const [from,to]=pair
        walk(Math.sign(from-u))
        if(Math.abs(u-from)<3){
         s.aim=to;keys.add('jump');action('jump')
        }
       }
      }else if(!p.on&&s.aim!=null)walk(Math.abs(u-s.aim)<2?0:Math.sign(s.aim-u))
     }else if(p.on&&s&&!s.surface&&(!s.ridge||blocks[blocks.indexOf(s)+1].x>s.x+s.w||blocks[blocks.indexOf(s)+1].y<s.y)&&s.x+s.w-p.x<9&&s.x+s.w<gate){keys.add('jump');action('jump')}
    }
   }
   update(1/120)
   if(p.notice?.includes("落下")&&p.noticeTime===1.1)falls++
  }
  if(!gear.has(n)||!course.mission.done||boss.hp>0||mode!==(n===4?'win':'level')||falls)
   throw Error(JSON.stringify({job,stage,mode,falls,x:p.x,y:p.y,hp:p.hp,boss:boss.hp,offset:p.x-district.start,crest:course.act.crest,tower:blocks.filter(b=>b.tower).map(b=>p.x-b.x),cam}))
  out.push({stage,mode,heals,hp:p.hp,length:gate})
  cancelAll()
 }
 return out
}
