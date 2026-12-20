import sys,asyncio,base64
from playwright.async_api import async_playwright
# usage: shot.py build.html shots.js outprefix   (shots.js: async()=>{...return {name:dataURL}} with __hg)
THREEJS=open('/tmp/three/node_modules/three/build/three.min.js').read()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox','--disable-dev-shm-usage','--js-flags=--max-old-space-size=3000','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(has_touch=True,is_mobile=True,device_scale_factor=1,viewport={'width':int(__import__("os").environ.get('VW','960')),'height':int(__import__("os").environ.get('VW','960'))*9//16})
        errs=[]
        pg.on('pageerror',lambda e:errs.append('PAGEERR '+str(e)[:600]))
        pg.on('console',lambda m:print('LOG',m.text[:200],flush=True) if m.text.startswith('@') else errs.append('CON '+m.text[:900]) if (m.text.startswith('@') or m.type in('error','warning')) and 'Failed to load' not in m.text and 'GPU stall' not in m.text else None)
        await pg.add_init_script("window.__raf=[];window.requestAnimationFrame=f=>{window.__raf.push(f);return 0};window.__step=(t)=>{const a=window.__raf;window.__raf=[];a.forEach(f=>f(t))}")
        async def route(r):
            u=r.request.url
            if 'three' in u and u.endswith('.js'): await r.fulfill(body=THREEJS,content_type='application/javascript')
            elif u.startswith(('file:','data:','blob:')): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('file://'+sys.argv[1]);await pg.wait_for_timeout(1500)
        try:
            r=await asyncio.wait_for(pg.evaluate(open(sys.argv[2]).read()),500)
            for k,v in r.items():
                if isinstance(v,str) and v.startswith('data:image'): open(sys.argv[3]+k+'.jpg','wb').write(base64.b64decode(v.split(',')[1]))
                else: print(k,v)
        except Exception as e: print('FAIL',str(e)[:1500])
        await (pg.screenshot(path=sys.argv[3]+'page.png') if __import__('os').environ.get('SNAP') else asyncio.sleep(0));print('errs',errs[:8]);await b.close()
asyncio.run(main())
