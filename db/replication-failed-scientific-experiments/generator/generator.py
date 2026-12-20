#!/usr/bin/env python3
"""Generator for Replication and Failed Scientific Experiments: own-accord and user modes, hash-chain expandable toward infinity."""
import hashlib,json,sys
FIELD="replication"
def gen(seed,n=20):
    out=[]; h=hashlib.sha256(seed.encode()).hexdigest()
    for i in range(n):
        h=hashlib.sha256(h.encode()).hexdigest()
        out.append({"generated_id":"GEN-EXP-"+h[:12],"field":FIELD,"template":"experiment record","fields":["title","who","year","method","result","significance","replication_status","registry_id","stored_vs_referenced"],"harvest_task":"Fetch next public replication experiment metadata page, dedupe by registry ID, screen safety/ethics, store metadata, reference full text.","label":"Signature-generated template, not a real experiment until filled from a public source"})
    return out
if __name__=="__main__":
    mode=sys.argv[1] if len(sys.argv)>1 else "own-accord"; seed=sys.argv[2] if len(sys.argv)>2 else FIELD
    print(json.dumps({"mode":mode,"generated":gen(seed)},indent=1))
