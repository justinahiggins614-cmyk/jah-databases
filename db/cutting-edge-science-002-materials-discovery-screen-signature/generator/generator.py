#!/usr/bin/env python3
"""Generator for Materials discovery screen. Deterministic."""
import json,sys,hashlib
NAME='Materials discovery screen'; KIND='materials-discovery-screen research record'; LABEL='built-software'; SUBSTITUTE='classical property-prediction screen substitutes for a materials lab until a winner is synthesized and measured'
COMPONENTS='candidate generator, property predictors, ranking engine, safety screen, patent drafter'; INPUTS='target property, elements allowed, cost and safety limits'; TESTS='known material ranked near its measured property, duplicates removed, patent draft per winner'; BOUNDARY='Free forever. Authorship: Anonymous of Peace. Honest label: built-software. Predicted properties labeled prediction, not measured fact. ELF legal system and memory stay separate. Singularity wording is a design claim in public text.'; PIPELINE=['1 User request', '2 Understand the need', '3 Research and calculate', '4 Architect the solution', '5 Generate code and components', '6 Build the product or substitute', '7 Test and repair', '8 Register in the ecosystem', '9 Integrate and expand']
def generate(need=""):
    need=need or ("a working "+NAME.lower())
    pkg={"item":NAME,"record_kind":KIND,"honest_label":LABEL,"substitute":SUBSTITUTE,"need":need,
      "requirements":["inputs: "+INPUTS,"acceptance tests: "+TESTS],
      "components":[c.strip() for c in COMPONENTS.split(",")],"pipeline":PIPELINE,
      "boundary":BOUNDARY,"authorship":"Anonymous of Peace","free_forever":True}
    pkg["provenance_sha256"]=hashlib.sha256(json.dumps(pkg,sort_keys=True).encode()).hexdigest()
    return pkg
if __name__=="__main__": print(json.dumps(generate(" ".join(sys.argv[1:])),indent=1))
