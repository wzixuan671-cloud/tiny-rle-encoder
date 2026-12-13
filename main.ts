F=require('fs'),f=F.readdirSync('/input')[0],a=(''+F.readFileSync('/input/'+f)).replace(/.*\n/,'')
F.writeFileSync('/output/'+f.slice(0,-2)+'out',a.replace(/(\w)\1*/g,m=>m.length+m[0]))
