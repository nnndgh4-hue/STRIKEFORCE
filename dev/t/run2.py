import sys,asyncio
from playwright.async_api import async_playwright
f=sys.argv[1]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox'])
        pg=await b.new_page(viewport={'width':1100,'height':650})
        errs=[]
        pg.on('pageerror',lambda e:errs.append('PAGEERR '+str(e)[:400]))
        pg.on('console',lambda m:errs.append('CON '+m.text[:400]) if m.type=='error' and 'Failed to load' not in m.text else None)
        stub=open('/tmp/hg/t/stub.js').read()
        async def route(r):
            u=r.request.url
            if 'three' in u and u.endswith('.js'): await r.fulfill(body=stub,content_type='application/javascript')
            elif u.startswith('file:'): await r.continue_()
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('file://'+f)
        await pg.wait_for_timeout(1200)
        print('load errs',errs[:5]);errs.clear()
        print(await pg.evaluate("typeof __hg"))
        r=await pg.evaluate("""()=>{const H=__hg;let out=[];try{H.hgStart();out.push('started on='+H.HGM.on+' map='+H.HGM.map+' ph='+H.HGM.ph+' bots='+H.HGM.bots.length)}catch(e){out.push('START ERR '+e.stack.slice(0,400))}return out.join(' | ')}""")
        print(r)
        await pg.wait_for_timeout(2500)
        print(await pg.evaluate("(()=>{const H=__hg.HGM;return 'ph='+H.ph+' t='+H.t.toFixed(2)+' state='+(typeof state)+' hp='+H.bots.length})()"))
        print('errs',errs[:6])
        # pure logic checks
        print(await pg.evaluate("""()=>{const H=__hg;const o=[];o.push('h0='+H.hgH(0,0).toFixed(2)+' h34='+H.hgH(34,0).toFixed(2)+' h80='+H.hgH(80,60).toFixed(2));
          for(const p of H.HGP)o.push(p.big?'LAKE sr='+p.sr.toFixed(1)+' b0='+p.b0.toFixed(2)+' L='+p.L.toFixed(2)+' depth='+H.hgDepth(p.x,p.z).toFixed(2):'pond sr='+p.sr.toFixed(1)+' d='+H.hgDepth(p.x,p.z).toFixed(2));
          return o.join('\\n')}"""))
        await b.close()
asyncio.run(main())
