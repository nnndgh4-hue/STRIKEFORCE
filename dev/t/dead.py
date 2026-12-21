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
        await pg.keyboard.down('w');print(await ev('()=>{__step(15);return "walk "+S0()}'));await pg.keyboard.up('w')
        print(await ev('()=>{__hg.hgFall();__step(10);return "died "+S0()+" panel "+getComputedStyle(document.getElementById("hgd")||document.body).display}'))
        await pg.keyboard.down('w');print(await ev('()=>{__step(15);return "dead+W "+S0()}'));await pg.keyboard.up('w')
        await pg.keyboard.down('Space');print(await ev('()=>{__step(20);return "dead+jump "+S0()}'));await pg.keyboard.up('Space')
        if sys.argv[2]=='pad':
            await pg.touchscreen.tap(100,450)
            cdp=await pg.context.new_cdp_session(pg)
            await cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':120,'y':480}]})
            for i in range(8):
                await cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':120,'y':480-8*i}]})
            print(await ev('()=>{__step(15);return "dead+joystick "+S0()+" TJ "+JSON.stringify(__hg.TJ||null)}'))
            await cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
        print('errs',errs[:3])
asyncio.run(main())
