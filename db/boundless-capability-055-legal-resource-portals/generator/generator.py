#!/usr/bin/env python3
"""Generator for Legal resource portals. Deterministic. Usage: generator.py [need text]"""
import json,sys,hashlib
NAME='Legal resource portals'; SECTION='Websites and internet infrastructure'; KIND='legal-resource-portals capability record'
COMPONENTS='front door page, search index, database links, accessible plain version, AI chat, archive tab last'; INPUTS='audience, content sources, search terms, update cadence'; TESTS='page load on phone, every button works, search returns records, accessible version readable without JavaScript'; BOUNDARY='Free forever. No payments, upsells, or dark patterns. Authorship: Anonymous of Peace. Legal support and information only. Not a licensed lawyer, not representation. Exact user approval before any send. ELF case system and memory stay separate; this is a capability set only.'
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
