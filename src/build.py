p=open('page.html').read()
for k,f in(('I18N','i18n.js'),('MODELS','models.js'),('STEPS','steps.js'),('DEF1','def1.js'),('ART','art.js'),('ENGINE','engine.js'),('TELA','tela.js'),('UI','ui.js')):p=p.replace('/*@@%s@@*/'%k,open(f).read())
p=p.replace('/*@@GARMENT@@*/',open('garment.js').read()).replace('/*@@ACC@@*/',open('acc.js').read()).replace('/*@@ACC2@@*/',open('acc2.js').read()).replace('/*@@ACC3@@*/',open('acc3.js').read())
open('index.html','w').write(p)

# versión para a web: instalable e sen conexión
import os,shutil
os.makedirs('web',exist_ok=True)
U='https://dedalpatrons.vercel.app/'
h='<link rel="manifest" href="manifest.webmanifest"><link rel="canonical" href="%s"><meta property="og:url" content="%s"><meta property="og:image" content="%sicon-512.png"><meta property="og:image:width" content="512"><meta property="og:image:height" content="512"><meta name="twitter:card" content="summary">'%(U,U,U)
w=p.replace('<!--WEB-->',h).replace('</script></body>',"if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>0));\n</script></body>")
open('web/index.html','w').write(w); open('index.html','w').write(p.replace('<!--WEB-->',''))
for f in('icon.png','icon-192.png','icon-512.png','sw.js','manifest.webmanifest'): shutil.copy(f,'web/'+f)
