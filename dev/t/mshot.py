# main-map screenshots: python3 mshot.py page.html views.js outprefix [gfx]
# views.js is an async (H,shot)=>{...} body; shot(name,x,y,z,tx,ty,tz,fov) renders one picture
import sys,asyncio,base64
from playwright.async_api import async_playwright
THREEJS=open('/tmp/three/node_modules/three/build/three.min.js').read()
async def main():
    page,vf,pre=sys.argv[1],sys.argv[2],sys.argv[3];gfx=sys.argv[4] if len(sys.argv)>4 else 'high'
    VW=int(__import__('os').environ.get('VW','960'))
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--js-flags=--max-old-space-size=3000'])
        pg=await b.new_page(viewport={'width':VW,'height':int(VW*9/16)});errs=[]
        pg.on('pageerror',lambda e:errs.append('PAGEERR '+str(e)[:300]))
        pg.on('console',lambda m:print('LOG',m.text[:300]) if m.text.startswith('@') else (errs.append('CON '+m.text[:200]) if m.type=='error' else None))
        async def route(r):
            u=r.request.url
            if 'three' in u and u.endswith('.js'): await r.fulfill(body=THREEJS,content_type='application/javascript')
            elif u.startswith(('file:','data:','blob:')): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('file://'+page);await pg.wait_for_timeout(3000)
        body=open(vf).read()
        out=await pg.evaluate("""async(gfx)=>{const H=__hg,out={};H.S.gfx=gfx;H.applyGfx();const c=H.cam;
 const shot=(n,x,y,z,tx,ty,tz,fov)=>{c.position.set(x,y,z);c.fov=fov||70;c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix();c.lookAt(tx,ty,tz);c.updateMatrixWorld();const hid=c.children.filter(o=>o.visible&&!o.isLight);hid.forEach(o=>o.visible=false);H.R.render(H.sc,c);hid.forEach(o=>o.visible=true);out[n]=H.R.domElement.toDataURL('image/jpeg',.9)};
 const f=async(H,shot,out)=>{"""+body+"""};await f(H,shot,out);return out}""",gfx)
        for k,v in out.items():
            if isinstance(v,str) and v.startswith('data:image'):
                open(pre+k+'.jpg','wb').write(base64.b64decode(v.split(',')[1]));print('img',k)
            else: print('OUT',k,str(v)[:400])
        print('errs',errs[:6]);await b.close()
asyncio.run(main())
