#!/usr/bin/env python3
"""Generator for A smart bicycle security system. Deterministic. Usage: generator.py [need text]"""
import json,sys,hashlib
NAME='A smart bicycle security system'; SECTION='Everyday products'; KIND='a-smart-bicycle-security-system capability record'
COMPONENTS='housing, sensor or mechanism, controller, power source, user interface'; INPUTS='daily task, environment, cleaning and maintenance needs'; TESTS='daily-use trial, battery or power check, drop and spill tolerance, privacy consent'; BOUNDARY='Free forever. No payments, upsells, or dark patterns. Authorship: Anonymous of Peace. Defensive security only. No exploit code, no unauthorized access. Owner consent required for monitoring, GPS, or tracking, with privacy safeguards.'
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
