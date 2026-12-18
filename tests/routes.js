// Exercise misses, recovery and route boundaries independently of the full run.
()=>{
 const check=(pass,msg)=>{if(!pass)throw Error(msg)}
 const run=n=>{for(let i=0;i<n;i++)update(1/120)}
 for(stage=0;stage<5;stage++){
  loadStage();resume()
  check(blocks.filter(b=>b.tower).length===2,'unexpected repeated tower')
  check(course.mission,'mission')
  check((keep.x+432)/gate>.65,'early equipment')
  if(!stage){
   const pad=course.pads[0]
   p.x=pad.x;p.y=pad.y;keys.add('jump');action('jump');run(70)
   check(pad.y-p.y>115,'mushroom launch')
  }else if(stage===1){
   check(blocks.some(b=>b.x===course.climb&&b.ridge),'climb')
  }else if(stage===2){
   p.x=course.mine.start+100
   run(100)
   check(p.x===course.mine.start+100,'forced motion')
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
