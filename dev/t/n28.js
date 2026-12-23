async()=>{const o={},q=id=>document.getElementById(id);const wait=ms=>new Promise(r=>setTimeout(r,ms));
q('bPlay').click();await wait(100);o.a=q('panel').innerText.replace(/\n+/g,' | ').slice(0,300);o.has=!!document.querySelector('#panel .szhg');
document.querySelector('#panel .szhg').click();await wait(100);o.b=q('panel').innerText.replace(/\n+/g,' | ').slice(0,300);
const btn=[...document.querySelectorAll('#panel button')].find(b=>/OFFLINE HUNGER/.test(b.textContent));btn.click();await wait(300);o.c=q('hgpm')?q('hgpm').innerText.replace(/\n+/g,' | ').slice(0,150):'none';o.panelHidden=q('panel').classList.contains('h');
return o}
