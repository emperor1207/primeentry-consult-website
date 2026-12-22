import sys, glob, os, time, pytesseract
from PIL import Image
t0=time.time(); done=0
for d in sorted(glob.glob('out/[0-9][0-9][0-9]')):
    for f in sorted(glob.glob(d+'/page-*.webp')):
        tf=f.replace('.webp','.txt')
        if os.path.exists(tf): continue
        if time.time()-t0>250: print('time budget reached, done',done); sys.exit(0)
        im=Image.open(f).convert('L'); im=im.resize((int(im.width*1.5),int(im.height*1.5)))
        open(tf,'w').write(pytesseract.image_to_string(im, config='--psm 6')); done+=1
print('ALL DONE', done, round(time.time()-t0))
