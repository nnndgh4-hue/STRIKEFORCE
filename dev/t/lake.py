import asyncio,sys,json
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(has_touch=sys.argv[2]=='pad',is_mobile=sys.argv[2]=='pad',viewport={'width':400,'height':300})
        await pg.add_init_script("window.__raf=[];window.requestAnimationFrame=f=>{window.__raf.push(f);return 0};window.__t=1000;const __pn=performance.now.bind(performance);performance.now=()=>window.__t;Date.now=()=>1.7e12+window.__t;window.__step=(n)=>{for(let i=0;i<n;i++){window.__t+=33;const a=window.__raf;window.__raf=[];a.forEach(f=>f(window.__t))}}")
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
        print(await ev('''()=>{const H=__hg,M=H.HGM;H.S.gfx='low';H.applyGfx();M.mapSel='forest';M.seed=5;H.hgStart();__step(15);M.ph='play';H.P.prot=0;M.bots.forEach(b=>{b.x+=600});__step(5);
const o=[];const c0=M.clock,y0=H.P.y;__step(30);o.push('clock '+c0.toFixed(2)+' -> '+M.clock.toFixed(2)+' raf queued '+__raf.length+' P.y '+y0.toFixed(2)+' -> '+H.P.y.toFixed(2)+' ph '+M.ph+' alive '+H.P.alive);const lakes=H.HGP.filter(p=>!p.spr);for(const p of lakes){const P=H.P;P.alive=true;P.hp=500;P.x=p.x;P.z=p.z;P.y=p.L+2;P.vy=0;__step(60);o.push((p.river?'river':'lake')+' r'+Math.round(p.r)+' water '+p.L.toFixed(2)+' bed '+H.hgH(p.x,p.z).toFixed(2)+' -> feet '+P.y.toFixed(2)+(P.y<p.L-.05?' (in the water)':' (ON TOP)')+' swim '+M.swim)}
const b=M.bots.find(q=>!q.dead);const big=lakes.reduce((a,c)=>c.r>a.r?c:a);b.x=big.x+3;b.z=big.z;b.goal=null;__step(40);o.push('bot in the big lake: water '+big.L.toFixed(2)+', bot y '+b.y.toFixed(2)+', bed '+H.hgH(b.x,b.z).toFixed(2));
return o.join(' || ')}'''))
        print("ERRS",errs[:4]);await b.close()
asyncio.run(main())
