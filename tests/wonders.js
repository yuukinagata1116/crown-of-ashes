()=>{
 const check=(v,msg)=>{if(!v)throw Error(msg)}
 for(stage=0;stage<2;stage++){
  loadStage();resume()
  const o=enemies.find(o=>o.titan)
  if(!stage){
   strike(o,20,1);check(o.armour===14&&o.hp===o.max-7,'plate')
   strike(o,20,1);check(!o.armour&&o.stun>0,'break')
   const hp=o.hp;strike(o,20,1);check(hp-o.hp===27,'core')
  }else{
   p.x=o.x-88;p.y=frontY(p.x)
   o.wait=0;titanAI(o,.01,-1);check(shots.length===5,'volley')
   o.wait=0;titanAI(o,.01,-1);titanAI(o,.69,-1)
   check(o.stun>1&&o.y===frontY(o.x),'melee window')
  }
 }
 stage=2;loadStage();resume()
 const w=course.scene
 p.x=w.start+131;p.y=floor;action('attack')
 for(let t=0;t<148;t++)update(1/120)
 check(w.objects.slice(0,5).every(b=>b.gone),'demolition')
 stage=3;loadStage();resume()
 p.x=course.scene.start+96;keys.add('right');keys.add('jump');action('jump')
 for(let t=0;t<114;t++)update(1/120)
 check(p.x>course.scene.start+450,'portal')
 cancelAll();stage=0;loadStage();resume()
 return true
}
