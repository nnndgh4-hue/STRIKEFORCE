import asyncio,sys,json
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(has_touch=sys.argv[2]=='pad',is_mobile=sys.argv[2]=='pad',viewport={'width':400,'height':300})
        await pg.add_init_script("window.__raf=[];window.requestAnimationFrame=f=>{window.__raf.push(f);return 0};window.__t=1000;window.__step=(n)=>{for(let i=0;i<n;i++){window.__t+=33;const a=window.__raf;window.__raf=[];a.forEach(f=>f(window.__t))}}")
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
        THREEJS=open('/tmp/three/node_modules/three/build/three.min.js').read()
        async def route(r):
            u=r.request.url
            if 'three' in u and u.endswith('.js'): await r.fulfill(body=THREEJS,content_type='application/javascript')
            elif u.startswith(('file:','data:','blob:')): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('file:///tmp/hg/hg_test.html');await pg.wait_for_timeout(1500)
        ev=pg.evaluate
        await ev('()=>{__hg.R.render=()=>{};__hg.R.shadowMap.enabled=false}')
        print(await ev('''()=>{const H=__hg,M=H.HGM;H.S.gfx='low';H.applyGfx();M.mapSel='forest';M.seed=5;H.hgStart();__step(15);M.ph='play';H.P.prot=0;__step(5);const s=()=>[H.P.x.toFixed(2),H.P.z.toFixed(2),H.cam.position.x.toFixed(2),H.cam.position.z.toFixed(2),H.P.alive,M.ph].join(' ');window.S0=s;return 'alive '+s()}'''))
        await ev('''()=>{window.Q=()=>{const H=__hg,P=H.P,S=H.HGSELF;return [P.y.toFixed(3),H.cam.position.y.toFixed(3),P.ground,P.vy.toFixed(2),'crouch',P.crouch.toFixed(2),'inv',H.HGM.invOpen,'self',S&&S.m?S.m.position.y.toFixed(3):'-'].join(' ')}}''')
        await ev('''()=>{window.__lk=1;Object.defineProperty(document,'pointerLockElement',{configurable:true,get(){return window.__lk?__hg.R.domElement:null}});document.exitPointerLock=()=>{window.__lk=0}}''')
        print(await ev('()=>{__step(30);return "before "+Q()}'))
        await ev('()=>{__hg.P.y+=.6;__hg.P.vy=0;__hg.P.ground=false}')
        print(await ev('()=>"lifted "+Q()'))
        await pg.keyboard.press('b')
        for k in range(6):print(await ev('()=>{__step(3);return "inv open "+Q()}'))
        await ev('()=>{window.__lk=1}');await pg.keyboard.press('b')
        print(await ev('()=>{__step(20);return "closed "+Q()}'))
        print('errs',errs[:3])
asyncio.run(main())
