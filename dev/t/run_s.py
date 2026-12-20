import sys,asyncio
from playwright.async_api import async_playwright
f=sys.argv[1]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox'])
        pg=await b.new_page(viewport={'width':1100,'height':650})
        errs=[]
        pg.on('pageerror',lambda e:errs.append('PAGEERR '+(getattr(e,"stack","") or str(e))[:500]))
        pg.on('console',lambda m:errs.append('CON '+m.text[:300]) if m.type=='error' else None)
        stub=open('/tmp/hg/t/stub.js').read()
        async def route(r):
            u=r.request.url
            if 'three' in u and u.endswith('.js'): await r.fulfill(body=stub,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('file://'+f)
        await pg.wait_for_timeout(1500)
        print('ERRS',[e for e in errs if 'PAGEERR' in e or 'hg' in e.lower()][:8])
        try:
            print(await pg.evaluate("typeof HGM+' '+typeof hgStart"))
        except Exception as e: print('EVALFAIL',str(e)[:100])
        await b.close()
asyncio.run(main())
