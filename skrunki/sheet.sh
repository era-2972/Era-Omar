# bash sheet.sh N tmpdir → Раскадровка/skrunki-0N_раскадровка.jpg
cd "$(dirname "$0")"; n=$1; T=$2/sb$n; mkdir -p $T; rm -f $T/f*.jpg
ts=$(python3 -c "
import json;P=json.load(open('plan$n.json'));t=['cover','2']
for c in P['chars']:t+=[str(c['start']+x) for x in(1,2.6,4,5.6)]
if len(P['chars'])==2:t.append('10.2')
print(','.join(t+[str(P['cta']+1.6)]))")
[ $(python3 -c "import json;print(len(json.load(open('plan$n.json'))['chars']))") = 2 ] && tile=6x2 || tile=5x3
node render.js plan$n.json frames "$ts" $T
ffmpeg -v error -y -i $T/f%02d.jpg -vf "scale=400:-1,tile=$tile:padding=10:margin=10:color=white" -frames:v 1 -q:v 3 ../Раскадровка/skrunki-0${n}_раскадровка.jpg; cp ../Раскадровка/skrunki-0${n}_раскадровка.jpg $2/sb$n.jpg
