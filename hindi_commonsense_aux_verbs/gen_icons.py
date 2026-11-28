import json,re,sys,os
src="/tmp/claude-0/-home-user-MoneyPrinterTurbo/6a18138b-34e5-59e0-a139-72832fa22646/scratchpad/npm/lucide/package/icons/"
names="check x clock book-open coffee message-circle sparkles circle-help shirt briefcase house bus users lightbulb star heart play bell thumbs-up arrow-right arrow-down trophy target timer flag zap repeat rocket graduation-cap pen-line circle-check circle-x triangle-alert search shopping-bag utensils volume-2 puzzle layers wand-sparkles hand-helping handshake quote lock mic".split()
out={}
for n in names:
    p=src+n+".svg"
    if not os.path.exists(p): print("missing",n); continue
    s=open(p).read()
    s=re.sub(r'<!--.*?-->','',s,flags=re.S).strip()
    s=re.sub(r'\s(class|width|height)="[^"]*"','',s)
    out[n]=s
os.makedirs("web",exist_ok=True)
open("web/icons.js","w").write("window.ICONS="+json.dumps(out)+";")
print(len(out),"icons")
