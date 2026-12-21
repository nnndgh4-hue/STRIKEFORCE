import sys,asyncio
from playwright.async_api import async_playwright
THREEJS=open('/tmp/three/node_modules/three/build/three.min.js').read()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        ctx=await b.new_context(viewport={'width':844,'height':390},has_touch=True,is_mobile=True)
        pg=await ctx.new_page();errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
        async def route(r):
            u=r.request.url
            if 'three' in u and u.endswith('.js'): await r.fulfill(body=THREEJS,content_type='application/javascript')
            elif u.startswith(('file:','data:','blob:')): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('file:///tmp/hg/hg_test.html');await pg.wait_for_timeout(2500)
        await pg.evaluate("""()=>{const H=__hg,M=H.HGM;window.AX=window.AX||{};try{H.AX.admin=true}catch(e){}H.S.gfx='low';H.applyGfx();M.mapSel='forest';M.seed=5;H.hgStart();M.ph='play';H.P.alive=true;for(let i=0;i<20;i++)H.hgPost(.05);M.admShow&&M.admShow()}""")
        info=await pg.evaluate("""()=>{const a=document.getElementById('hga'),p=document.getElementById('hgap');return 'admin button shown: '+a.style.display}""")
        print(info)
        await pg.tap('#hga');await pg.evaluate("()=>{for(let i=0;i<3;i++)__hg.hgPost(.05)}")
        print(await pg.evaluate("""()=>{const p=document.getElementById('hgap'),r=p.getBoundingClientRect();return 'panel open '+p.style.display+', screen height '+innerHeight+', panel top '+Math.round(r.top)+' bottom '+Math.round(r.bottom)+', content '+p.scrollHeight+' shown '+p.clientHeight+', first button: '+p.children[0].textContent}"""))
        # swipe up starting on a button: should scroll, not press
        n0=await pg.evaluate("()=>__hg.HGMU.list.length")
        box=await pg.evaluate("()=>{const r=document.getElementById('hgap').children[4].getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}")
        cdp=await ctx.new_cdp_session(pg)
        async def touch(t,x,y): await cdp.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[] if t=='touchEnd' else [{'x':x,'y':y}]})
        await touch('touchStart',box[0],box[1])
        for k in range(1,9): await touch('touchMove',box[0],box[1]-k*25);await pg.wait_for_timeout(20)
        await touch('touchEnd',0,0);await pg.wait_for_timeout(300)
        print(await pg.evaluate("()=>'after swipe: scrolled '+document.getElementById('hgap').scrollTop+' px, storm '+(__hg.HGM.storm||0)+', fog '+(__hg.HGM.fog||0)+', clock '+Math.round(__hg.HGM.clock)"))
        # tap SUMMON
        await pg.evaluate("()=>{document.getElementById('hgap').scrollTop=0}")
        await pg.tap('#hgap > div:nth-child(1)');await pg.evaluate("()=>{for(let i=0;i<10;i++)__hg.hgPost(.05)}")
        print(await pg.evaluate("()=>'after tapping '+document.getElementById('hgap').children[0].textContent+': mutts '+__hg.HGMU.list.length"))
        await pg.tap('#hgap > div:nth-child(4)');await pg.evaluate("()=>{for(let i=0;i<10;i++)__hg.hgPost(.05)}")
        print(await pg.evaluate("()=>'after REMOVE ALL: mutt states '+__hg.HGMU.list.map(m=>m.st).join('')"))
        # scroll to the bottom and tap the last button
        await pg.evaluate("()=>{const p=document.getElementById('hgap');p.scrollTop=1e5}")
        last=await pg.evaluate("()=>{const p=document.getElementById('hgap'),c=p.children[p.children.length-1],r=c.getBoundingClientRect();return c.textContent+' at y '+Math.round(r.top)+'-'+Math.round(r.bottom)+' (screen '+innerHeight+')'}")
        print('last button visible after scrolling: '+last)
        await pg.evaluate("()=>{const p=document.getElementById('hgap');p.scrollTop=0}");await pg.screenshot(path='/tmp/hg/panel.png');print('errs',errs[:5]);await b.close()
asyncio.run(main())
