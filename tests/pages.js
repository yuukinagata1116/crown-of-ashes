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
  const spring=blocks.find(b=>b.spring)
  p.x=spring.x+112;p.y=spring.y-spring.step
  keys.add('jump');action('jump')
  for(let i=0;i<160;i++)update(1/120)
  cancelAll()
  check(p.on&&p.y===spring.y-3*spring.step,'spring')
  p.x=down.x+145;p.y=down.y-2*down.step;p.on=true
  action('descent')
  for(let i=0;i<75;i++)update(1/120)
  keys.add('left')
  for(let i=0;i<80;i++)update(1/120)
  cancelAll()
  check(chapterPages()===2,'lower page')
  loadStage();resume()
  check(chapterPages()===2,'retained')
  action('attack');update(.01)
  check(shots.some(s=>s.type==='star'),'familiar')
 }
 pages.clear();stage=0;loadStage();resume()
 return true
}
