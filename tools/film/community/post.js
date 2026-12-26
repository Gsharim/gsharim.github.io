const {open}=require('./still');(async()=>{const {b,p}=await open('he',1);await p.evaluate(t=>draw(t),+process.argv[2]);await p.screenshot({path:'/tmp/w/poster.png'});await b.close()})()
