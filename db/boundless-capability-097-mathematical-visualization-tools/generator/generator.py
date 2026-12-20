#!/usr/bin/env python3
"""Generator for Mathematical visualization tools. Deterministic. Usage: generator.py [need text]"""
import json,sys,hashlib
NAME='Mathematical visualization tools'; SECTION='Mathematics and science'; KIND='mathematical-visualization-tools capability record'
COMPONENTS='exact arithmetic core, formula library, unit handling, visualization, worked-example generator'; INPUTS='quantities, units, precision needs, known and unknown values'; TESTS='known-answer cases, unit conversion round trip, edge cases, exact versus float labeling'; BOUNDARY='Free forever. No payments, upsells, or dark patterns. Authorship: Anonymous of Peace.'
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
