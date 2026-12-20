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
            u=r.request.url
            if 'three' in u and u.endswith('.js'): await r.fulfill(body=stub,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('file://'+sys.argv[1])
        await pg.wait_for_timeout(800)
        ev=pg.evaluate
        await ev('''()=>{const H=__hg,M=H.HGM;H.hgGoGame&&0;M.mapSel='forest';H.hgStart();M.ph='play';M.on=1;M.inv=[{id:'medkit',n:1},{id:'water',n:1}];M.sel=0;H.P.alive=1;H.P.hp=200;window.T=n=>{for(let i=0;i<(n||1);i++)H.hgHeldUpd(.05)};window.Q=()=>JSON.stringify({open:!!M.kitOn,using:M.kitU&&M.kitU.o.k,sel:M.sel,inv:M.inv.length,hp:H.P.hp});H.mb[0]=0;T();H.mb[0]=1;T();H.mb[0]=0;T(15)}''')
        print('opened',await ev('Q()'),'state',await ev('__hg.hgKeyIn.length'))
        for k in ['1','q']:
            await pg.keyboard.press(k);print('press',k,await ev('Q()'));await ev('T(120)')
            print(' after',await ev('Q()'))
        await pg.keyboard.press('2');print('kit closed, press 2',await ev('Q()'))
        print('errs',errs[:6])
        await b.close()
asyncio.run(main())
