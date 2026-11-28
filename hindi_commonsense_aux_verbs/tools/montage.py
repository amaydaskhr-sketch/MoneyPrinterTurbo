import sys,glob,os
from PIL import Image,ImageDraw
d=sys.argv[1]; files=sorted(glob.glob(d+"/*.png")); per=int(sys.argv[2]) if len(sys.argv)>2 else 6
w,h=800,450
for si in range(0,len(files),per):
    sub=files[si:si+per]; rows=(len(sub)+1)//2; sheet=Image.new("RGB",(2*w,rows*h))
    for i,f in enumerate(sub):
        im=Image.open(f).convert("RGB").resize((w,h),Image.LANCZOS)
        ImageDraw.Draw(im).text((8,8),os.path.basename(f),fill=(255,255,0))
        sheet.paste(im,((i%2)*w,(i//2)*h))
    sheet.save(f"{d}/sheet{si//per}.jpg",quality=85)
