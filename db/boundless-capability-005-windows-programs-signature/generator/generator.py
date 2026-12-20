#!/usr/bin/env python3
"""Generator for Windows programs. Deterministic. Usage: generator.py [need text]"""
import json,sys,hashlib
NAME='Windows programs'; SECTION='Software and applications'; KIND='windows-programs capability record'
COMPONENTS='interface shell, data store, sync layer, settings, accessibility layer, update channel'; INPUTS='user goal, platform, data types, offline needs'; TESTS='install and launch, core task end to end, offline mode, accessibility, data export'; BOUNDARY='Free forever. No payments, upsells, or dark patterns. Authorship: Anonymous of Peace. Delivered as specification and package. Never a Windows .exe.'
PIPELINE=['1 User request', '2 Understand the need', '3 Research and calculate', '4 Architect the solution', '5 Generate code and components', '6 Build the product', '7 Test and repair', '8 Register in the ecosystem', '9 Integrate and expand']
def generate(need=""):
    need=need or ("a working "+NAME.lower())
    pkg={"item":NAME,"section":SECTION,"record_kind":KIND,"need":need,
      "requirements":["plain-language request captured","inputs: "+INPUTS,"acceptance tests: "+TESTS],
      "components":[c.strip() for c in COMPONENTS.split(",")],
      "pipeline":PIPELINE,"boundary":BOUNDARY,"authorship":"Anonymous of Peace","free_forever":True}
    pkg["provenance_sha256"]=hashlib.sha256(json.dumps(pkg,sort_keys=True).encode()).hexdigest()
    return pkg
if __name__=="__main__":
    print(json.dumps(generate(" ".join(sys.argv[1:])),indent=1))
