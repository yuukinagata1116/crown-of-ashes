// Playwright, before a campaign. Walk both detours in every chapter.
()=>{
 const check=(ok,label)=>{if(!ok)throw Error(stage+' '+label+' '+p.x+' '+p.y)}
 pages.clear()
 for(stage=0;stage<5;stage++){
  loadStage();resume()
  const [up,down]=blocks.filter(b=>b.page!=null)
  p.x=up.x+211;p.y=up.y-4*up.step;p.on=true
  keys.add('left');keys.add('jump');action('jump')
  for(let i=0;i<135;i++)update(1/120)
  cancelAll()
  check(p.on&&p.y===up.pageY&&chapterPages()===1,'upper page')
  p.x=down.x+165;p.y=down.y-down.step;p.on=true
  p.on=false;p.vy=0
  for(let i=0;i<75;i++)update(1/120)
  keys.add('left')
  for(let i=0;i<80;i++)update(1/120)
  cancelAll()
  check(chapterPages()===2,'lower page')
  loadStage();resume()
  check(chapterPages()===2,'retained')
  // Some chapters begin without a nearby target.
  enemies.push(enemy(p.x+110,p.y,1,30,0))
  action('attack');update(.01)
  check(shots.some(s=>s.type==='star'),'familiar')
 }
 pages.clear();stage=0;loadStage();resume()
 return true
}
