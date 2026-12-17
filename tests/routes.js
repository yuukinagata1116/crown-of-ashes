// Exercise misses, recovery and route boundaries independently of the full run.
()=>{
 const check=(pass,msg)=>{if(!pass)throw Error(msg)}
 const run=n=>{for(let i=0;i<n;i++)update(1/120)}
 for(stage=0;stage<5;stage++){
  loadStage();resume()
  check(blocks.filter(b=>b.tower).length===2,'unexpected repeated tower')
  check(doors.length===3,'room count')
  check(keep.door.x/gate>.65,'early equipment')
  if(!stage){
   const pad=course.pads[0]
   p.x=pad.x;p.y=pad.y;keys.add('jump');action('jump');run(70)
   check(pad.y-p.y>115,'mushroom launch')
  }else if(stage===1){
   const b=course.lifts[0]
   p.x=b.x+44;p.y=b.base;run(200)
   check(b.y===b.base-145&&p.y===b.y,'ride')
   p.x=b.x-60;p.y=b.base;run(300)
   check(b.y===b.base,'lift reset')
  }else if(stage===2){
   p.x=course.cart.start+100
   run(290)
   check(p.hp<100&&inCart(),'missed jump recovery')
  }else if(stage===3){
   p.x=course.mirror.east
   keys.add('right');run(95)
   check(course.mirror.state===1&&p.x<course.mirror.gate,'sealed mirror')
  }else{
   p.x=course.fire.start+50;run(130)
   check(p.hp<100&&course.fire.wall<p.x,'fire catch and reset')
  }
  cancelAll()
 }
 stage=0;loadStage();resume()
 return true
}
