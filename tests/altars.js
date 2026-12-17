// Reach the three sun plates and the three fire rings using ordinary inputs.
()=>{
 const run=n=>{for(let i=0;i<n;i++)update(1/120)}
 function walk(x,jump=false){
  if(jump){keys.add('jump');action('jump')}
  const key=x>p.x?'right':'left'
  keys.add(key);run(Math.round(Math.abs(p.x-x)*.75));keys.delete(key)
  run(108);keys.delete('jump')
 }
 for(stage of [1,4]){
  loadStage();resume()
  const d=doors.find(o=>o.kind===1)
  p.x=d.x;p.y=d.y
  action('descent')
  if(stage===1){
   walk(290,true);walk(240);walk(108,true)
   action('descent');run(90);walk(65)
  }else{
   walk(245);action('dash',1);run(95)
   walk(204);walk(123,true);action('dash',-1);run(95)
   walk(141);walk(220,true);action('dash',1);run(95)
  }
  if(!d.used)throw Error(JSON.stringify([stage,d.lit,p.x,p.y]))
  cancelAll()
 }
 stage=0;loadStage();resume()
 return true
}
