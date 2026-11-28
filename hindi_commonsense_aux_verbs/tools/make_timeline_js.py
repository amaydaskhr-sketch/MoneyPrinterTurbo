import json,os
r=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
t=json.load(open(r+"/build/timeline.json"))
open(r+"/web/timeline.js","w").write("window.TL="+json.dumps(t,ensure_ascii=False)+";")
print("timeline.js written, duration",t["duration"])
