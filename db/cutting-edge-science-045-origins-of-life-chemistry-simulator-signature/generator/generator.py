#!/usr/bin/env python3
"""Generator for Origins-of-life chemistry simulator. Deterministic."""
import json,sys,hashlib
NAME='Origins-of-life chemistry simulator'; KIND='origins-of-life-chemistry-simulator research record'; LABEL='theory-research'; SUBSTITUTE='prebiotic chemistry pathways simulated as design study; nothing synthesized'
COMPONENTS='reaction network model, environment cycles, pathway scorer'; INPUTS='environment, feedstock chemicals (common, safe set)'; TESTS='pathway yields computed, dead ends recorded'; BOUNDARY='Free forever. Authorship: Anonymous of Peace. Honest label: theory-research. Design study only. No pathogen, toxin, or bioweapon-relevant content. ELF legal system and memory stay separate. Singularity wording is a design claim in public text.'; PIPELINE=['1 User request', '2 Understand the need', '3 Research and calculate', '4 Architect the solution', '5 Generate code and components', '6 Build the product or substitute', '7 Test and repair', '8 Register in the ecosystem', '9 Integrate and expand']
def generate(need=""):
    need=need or ("a working "+NAME.lower())
    pkg={"item":NAME,"record_kind":KIND,"honest_label":LABEL,"substitute":SUBSTITUTE,"need":need,
      "requirements":["inputs: "+INPUTS,"acceptance tests: "+TESTS],
      "components":[c.strip() for c in COMPONENTS.split(",")],"pipeline":PIPELINE,
      "boundary":BOUNDARY,"authorship":"Anonymous of Peace","free_forever":True}
    pkg["provenance_sha256"]=hashlib.sha256(json.dumps(pkg,sort_keys=True).encode()).hexdigest()
    return pkg
if __name__=="__main__": print(json.dumps(generate(" ".join(sys.argv[1:])),indent=1))
