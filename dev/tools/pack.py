import json,os
h=json.load(open('/tmp/hg/human.json'));t=json.load(open('/tmp/hg/humtex.json'));d={'hum':h,'tx':t}
if os.path.exists('/tmp/hg/world.json'):d['w']=json.load(open('/tmp/hg/world.json'))
s='window.HGREAL='+json.dumps(d,separators=(',',':'))+';';open('/tmp/hg/hgreal.js','w').write(s);print('hgreal.js MB',len(s)/1e6)
