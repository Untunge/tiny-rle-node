// RLE: each line -> count+char per maximal run (regex backreference)
f=require('fs');g=f.readdirSync('/input')[0]
f.writeFileSync('/output/'+g.slice(0,-2)+'out',f.readFileSync('/input/'+g,'utf8').split('\n').slice(1,-1).map(s=>s.replace(/(.)\1*/g,(m,c)=>m.length+c)).join('\n'))
