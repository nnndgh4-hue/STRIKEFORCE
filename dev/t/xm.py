import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox'])
        for m in (0,11):
            pg=await b.new_page(viewport={'width':1100,'height':650})
            errs=[]
            pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
            await pg.add_init_script("window.requestAnimationFrame=()=>0;const D=Date;const mo=%d;window.Date=class extends D{getMonth(){return mo}};"%m)
            stub=open('/tmp/hg/t/stub.js').read()
            async def route(r):
                u=r.request.url
                if 'three' in u and u.endswith('.js'): await r.fulfill(body=stub,content_type='application/javascript')
                elif u.startswith('file:'): await r.continue_()
                else: await r.abort()
            await pg.route('**/*',route)
            await pg.goto('file:///tmp/hg/hg_build.html');await pg.wait_for_timeout(1500)
            print('month',m,await pg.evaluate("[!!document.getElementById('xmas'),document.querySelectorAll('#xmas .xb').length,document.querySelectorAll('#xmas .xs').length,document.body.classList.contains('xm'),!!document.getElementById('nh')]"),errs[:2])
            if m==11: await pg.screenshot(path='/tmp/hg/t/xm.png')
        await b.close()
asyncio.run(main())
