b=open('/tmp/hg/base.html',encoding='utf-8').read()
src=''.join(open(f'/tmp/hg/src/hg{i}.js',encoding='utf-8').read()+'\n' for i in range(1,100) if i not in (54,55) and __import__("os").path.exists(f"/tmp/hg/src/hg{i}.js"))
hga=open('/tmp/hg/hga.js',encoding='utf-8').read()+'\n'+open('/tmp/hg/hgi.js',encoding='utf-8').read()
old="pill('☄ BATTLE ROYALE · NEW','gd','data-id=\"bBr\"')"
assert b.count(old)==1
b=b.replace(old,old+"+pill('🏹 HUNGER GAMES · NEW','gd','data-id=\"bHg\"')+pill('🏹 HUNGER GAMES · ONLINE','gd','data-id=\"bHgO\"')+pill('👁 WATCH HUNGER GAMES','gd','data-id=\"bHgW\"')")
marker="\n})();\n\napplyGfx();requestAnimationFrame(frame);"
assert b.count(marker)==1
b=b.replace(marker,"\n"+hga+"\n"+src+marker)
open('/tmp/hg/hg_build.html','w',encoding='utf-8').write(b)
