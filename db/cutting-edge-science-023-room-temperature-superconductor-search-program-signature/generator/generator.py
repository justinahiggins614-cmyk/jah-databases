#!/usr/bin/env python3
"""Generator for Room-temperature superconductor search program. Deterministic."""
import json,sys,hashlib
NAME='Room-temperature superconductor search program'; KIND='room-temperature-superconductor-search-program research record'; LABEL='theory-research'; SUBSTITUTE='candidate generation plus test protocol; the honest substitute is a search program, not a claimed material'
COMPONENTS='candidate generator, theory screen, test protocol, replication checklist'; INPUTS='candidate families, measurement standards'; TESTS='protocol distinguishes true superconductivity from artifacts, falsifiers listed'; BOUNDARY='Free forever. Authorship: Anonymous of Peace. Honest label: theory-research. No claim any candidate superconducts. Extraordinary claims require replication. ELF legal system and memory stay separate. Singularity wording is a design claim in public text.'; PIPELINE=['1 User request', '2 Understand the need', '3 Research and calculate', '4 Architect the solution', '5 Generate code and components', '6 Build the product or substitute', '7 Test and repair', '8 Register in the ecosystem', '9 Integrate and expand']
def generate(need=""):
    need=need or ("a working "+NAME.lower())
    pkg={"item":NAME,"record_kind":KIND,"honest_label":LABEL,"substitute":SUBSTITUTE,"need":need,
      "requirements":["inputs: "+INPUTS,"acceptance tests: "+TESTS],
      "components":[c.strip() for c in COMPONENTS.split(",")],"pipeline":PIPELINE,
      "boundary":BOUNDARY,"authorship":"Anonymous of Peace","free_forever":True}
    pkg["provenance_sha256"]=hashlib.sha256(json.dumps(pkg,sort_keys=True).encode()).hexdigest()
    return pkg
if __name__=="__main__": print(json.dumps(generate(" ".join(sys.argv[1:])),indent=1))
