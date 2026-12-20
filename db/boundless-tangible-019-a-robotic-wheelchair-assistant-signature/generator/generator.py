#!/usr/bin/env python3
"""Generator for A robotic wheelchair assistant. Deterministic. Usage: generator.py [need text]"""
import json,sys,hashlib
NAME='A robotic wheelchair assistant'; SECTION='Robots and machines'; KIND='a-robotic-wheelchair-assistant capability record'
COMPONENTS='frame, motors and actuators, sensors, controller, safety stop, simulation'; INPUTS='task, workspace, payload, supervision level'; TESTS='simulation, emergency stop, obstacle test, repeatability, civilian only'; BOUNDARY='Free forever. No payments, upsells, or dark patterns. Authorship: Anonymous of Peace. Medical information and support only. No diagnosis, cure claims, or specific dosing. Encourage qualified professional care for personal decisions. Civilian use only. No weaponization and no defeating military or defense systems.'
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
