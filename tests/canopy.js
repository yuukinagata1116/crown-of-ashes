()=>{
 stage=0;loadStage();resume()
 keys.add('right');keys.add('jump');keys.add('attack')
 const launches=[58,199,404,747,970]
 for(let i=0;i<1350&&p.x<1250;i++){
  if(p.on&&launches.length&&p.x>=launches[0]){
   launches.shift();action('jump')
  }
  update(1/120)
 }
 cancelAll()
 if(course.act.crest!==3||!p.bird)throw Error('Canopy '+[course.act.crest,p.x,p.y])
 return true
}
