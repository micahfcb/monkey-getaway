import { drum, figure, ground, type Score } from './score.ts'
import type { Chapter } from '../../sim/rush/chapters.ts'

// The melody is written as steps of each chord. Each column is an eighth note.
// Phrase two answers in the other instrument. The quiet bridge leaves room for swipes.
function song(id:Chapter, bpm:number, swing:number, voice:string, harmony:string, hook:string, reply:string, foot:string, brush:string):Score {
  const chords=harmony.split(' ')
  const turn=chords.slice(2).concat(chords.slice(0,2))
  const answer=voice==='flute'?'uke':'flute'
  return {
    id,bpm,swing,key:0,minor:harmony.startsWith('Am')||harmony.startsWith('Dm'),opening:[0,1,0,2],
    phrases:[{bars:8,chords},{bars:8,chords:turn},{bars:4,chords:chords.slice(-4),rest:true}],
    layers:[
      {inst:voice,gain:.8,lead:true,play:b=>figure(b.n%2 ? reply : hook,71,.41)(b)},
      {inst:answer,gain:.56,lead:true,rest:true,on:m=>m.hidden?.56:m.progress>.15?1:.36,
        play:b=>b.phrase.rest?figure('1...0...',68,1.4)(b):b.phrase.chords===turn?figure(b.n%2?'..2..1..':'...0...1',66,.7)(b):[]},
      {inst:'tub',gain:.68,play:ground(foot,.67),on:m=>m.hidden?0:1},
      {inst:'shaker',gain:.56,drum:true,play:drum(brush),on:m=>m.hidden?0:m.progress>.22?1:.4},
      {inst:'knee',gain:.56,drum:true,play:drum('7...4...','7..4..5.'),on:m=>!m.hidden&&m.progress>.52?1:0},
    ]
  }
}
export const islands:Record<Chapter,Score>={
  bloom:song('bloom',102,.59,'flute','C Em F G Am Em F C','0.1.2..1','..2.10..','0...5..0','5..3..3.'),
  silk:song('silk',116,.50,'marimba','Dm Am Em Am Dm F G C','2.0.1.0.','1.2..01.','0.5.0.5.','6.3.5.3.'),
  lantern:song('lantern',98,.64,'uke','F C G Am F G Em C','..01.2..','2..1..0.','0..5..0.','5..4.34.'),
  ember:song('ember',113,.55,'marimba','C F Dm G C Am Dm G','0..10.2.','..1.0.1.','0...0.5.','6..35.4.'),
  honey:song('honey',120,.62,'uke','G Em C G Am D7 G G','1..2.10.','0.2..1.2','0.5..0.5','4.64..54'),
  frost:song('frost',86,.50,'flute','Am F C Em Dm Am F G','2...1.0.','..10..2.','0...5...','4...3.3.'),
  comet:song('comet',124,.51,'marimba','Em F C G Em Am F G','012..01.','2..1.20.','0..50..5','5.35.34.'),
  dino:song('dino',104,.58,'marimba','Dm F Am G Dm Am G C','0.0..12.','1...02..','0.0...5.','7...53..'),
  pirate:song('pirate',112,.66,'uke','Am G F Em F C Dm Am','0.21..0.','1.01.2..','0..5.0..','6.34..4.'),
  egypt:song('egypt',93,.54,'flute','Dm Am Dm F Em Dm Am Am','1..02.1.','0..2..10','0....5.0','5..4.4.3'),
  candy:song('candy',118,.60,'marimba','F Am G C F Dm C G','21.0.21.','..0.12..','0.5...05','5.4.634.'),
  storm:song('storm',109,.50,'flute','Em Dm Am G Am Em F C','2.1..0..','0.1.0..2','0...055.','6..3.53.'),
  robot:song('robot',122,.50,'uke','C G Dm F Am Em Dm G','01.0..12','..22.10.','0.0.5.0.','6.545.54'),
  ghost:song('ghost',87,.61,'marimba','Am Em Dm Em Am C F Em','..2..01.','1...2..0','0....5..','3.3...5.'),
  whale:song('whale',90,.56,'flute','F Em Dm C Am F G C','0...12..','..21.0..','0..5....','4...3..4'),
  turbo:song('turbo',132,.50,'uke','C Am F G Dm F Em G','0.120.1.','22..101.','0.5.0..5','6.456.45'),
  dream:song('dream',96,.58,'flute','Am C F Em Dm G F C','1.0..2..','..2.1..0','0...5.0.','5...4..3'),
}
