import sys,asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox'])
        pg=await b.new_page(viewport={'width':1100,'height':650})
        errs=[]
        pg.on('pageerror',lambda e:errs.append('PAGEERR '+str(e)[:400]))
        pg.on('console',lambda m:errs.append('CON '+m.text[:400]) if m.type=='error' and 'Failed to load' not in m.text else None)
        await pg.add_init_script("window.requestAnimationFrame=()=>0")
        stub=open('/tmp/hg/t/stub.js').read()
        async def route(r):
            if 'localhost' in r.request.url:
                await r.continue_();return
            u=r.request.url
            if 'three' in u and u.endswith('.js'): await r.fulfill(body=stub,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto(sys.argv[1])
        await pg.wait_for_timeout(800)
        code=open(sys.argv[2]).read()
        try: print(await asyncio.wait_for(pg.evaluate(code),120))
        except Exception as e: print('FAIL',str(e)[:300])
        print('errs',errs[:6])
        await b.close()
asyncio.run(main())
