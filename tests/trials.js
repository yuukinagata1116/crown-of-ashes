// Evaluate in a browser after starting a game.
()=>{
 const check=(value,msg)=>{if(!value)throw Error(stage+' '+msg)}
 const start=n=>{stage=n;loadStage();resume()}
 start(0)
 const first=district.lights[0]
 p.x=first.x-93;p.mp=50
 keys.add('right');keys.add('jump');action('jump')
 for(let i=0;i<90;i++)update(1/120)
 cancelAll()
 check(first.taken&&p.mp===60,'tree route')
 start(1)
 const door=district.locks[0]
 p.x=door.x-20;keys.add('right')
 for(let i=0;i<10;i++)update(1/120)
 cancelAll()
 check(p.x===door.x-18&&!door.open,'seal bypass')
 start(2)
 const b=district.boats[0]
 p.safe=[b.origin-55,floor];p.x=b.origin+60
 for(let i=0;i<180;i++)update(1/120)
 check(b.x>b.origin+80&&Math.abs(p.x-b.x-60)<1,'boat ride')
 action('descent')
 check(p.on,'drop through boat')
 keys.add('right')
 for(let i=0;i<115;i++)update(1/120)
 cancelAll()
 check(p.hp<=82&&!b.active&&b.x===b.origin,'return boat on fall')
 start(4)
 const tile=district.tiles[0]
 p.safe=[tile.x-55,floor];p.x=tile.x+30
 for(let i=0;i<95;i++)update(1/120)
 check(tile.gone&&p.y>floor,'collapse')
 for(let i=0;i<300;i++)update(1/120)
 check(p.hp<=82&&!tile.gone&&!tile.timer,'repair')
 start(0)
 return true
}
