#!/usr/bin/env python3
import json,os,re,sys
HERE=os.path.dirname(os.path.abspath(__file__)); W=json.load(open(os.path.join(HERE,"weights.json")))
def score(text): return sum(W.get(w,0) for w in re.findall(r"[a-z]{4,}",text.lower()))
if __name__=="__main__": print(score(" ".join(sys.argv[1:]) or "experiment"))
