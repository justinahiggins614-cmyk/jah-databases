#!/usr/bin/env python3
"""Generator for Construction project management software. Deterministic. Usage: generator.py [need text]"""
import json,sys,hashlib
NAME='Construction project management software'; SECTION='Engineering and construction'; KIND='construction-project-management-software capability record'
COMPONENTS='requirements model, calculations, drawings or plans, materials list, inspection checklist'; INPUTS='site conditions, loads, codes to check, budget, materials'; TESTS='calculation check by second method, code reference check, materials fit, safety review'; BOUNDARY='Free forever. No payments, upsells, or dark patterns. Authorship: Anonymous of Peace.'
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
