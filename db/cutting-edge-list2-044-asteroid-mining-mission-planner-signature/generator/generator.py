#!/usr/bin/env python3
"""Generator for Asteroid mining mission planner. Deterministic."""
import json,sys,hashlib
NAME='Asteroid mining mission planner'; KIND='asteroid-mining-mission-planner research record'; LABEL='built-software'; SUBSTITUTE='mission planning software on public asteroid data'
COMPONENTS='catalog intake, trajectory planner, resource estimator, risk register'; INPUTS='target asteroid, vehicle'; TESTS='known orbit reproduced, delta-v computed'; BOUNDARY='Free forever. Authorship: Anonymous of Peace. Honest label: built-software. Civilian mining planning; no weapons trajectories. ELF legal system and memory stay separate. Singularity wording is a design claim in public text.'; PIPELINE=['1 User request', '2 Understand the need', '3 Research and calculate', '4 Architect the solution', '5 Generate code and components', '6 Build the product or substitute', '7 Test and repair', '8 Register in the ecosystem', '9 Integrate and expand']
def generate(need=""):
    need=need or ("a working "+NAME.lower())
    pkg={"item":NAME,"record_kind":KIND,"honest_label":LABEL,"substitute":SUBSTITUTE,"need":need,
      "requirements":["inputs: "+INPUTS,"acceptance tests: "+TESTS],
      "components":[c.strip() for c in COMPONENTS.split(",")],"pipeline":PIPELINE,
      "boundary":BOUNDARY,"authorship":"Anonymous of Peace","free_forever":True}
    pkg["provenance_sha256"]=hashlib.sha256(json.dumps(pkg,sort_keys=True).encode()).hexdigest()
    return pkg
if __name__=="__main__": print(json.dumps(generate(" ".join(sys.argv[1:])),indent=1))
