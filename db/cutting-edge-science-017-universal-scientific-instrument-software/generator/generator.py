#!/usr/bin/env python3
"""Generator for Universal scientific instrument software. Deterministic."""
import json,sys,hashlib
NAME='Universal scientific instrument software'; KIND='universal-scientific-instrument-software research record'; LABEL='built-software'; SUBSTITUTE='one interface drives sensors, logs, analyzes; substitutes for a bench of separate tools'
COMPONENTS='sensor drivers, logger, calibration, analysis, export'; INPUTS='instrument list, sampling rates'; TESTS='sample sensor logged, calibration applied, export opens'; BOUNDARY='Free forever. Authorship: Anonymous of Peace. Honest label: built-software. Measurement uncertainty always shown. ELF legal system and memory stay separate. Singularity wording is a design claim in public text.'; PIPELINE=['1 User request', '2 Understand the need', '3 Research and calculate', '4 Architect the solution', '5 Generate code and components', '6 Build the product or substitute', '7 Test and repair', '8 Register in the ecosystem', '9 Integrate and expand']
def generate(need=""):
    need=need or ("a working "+NAME.lower())
    pkg={"item":NAME,"record_kind":KIND,"honest_label":LABEL,"substitute":SUBSTITUTE,"need":need,
      "requirements":["inputs: "+INPUTS,"acceptance tests: "+TESTS],
      "components":[c.strip() for c in COMPONENTS.split(",")],"pipeline":PIPELINE,
      "boundary":BOUNDARY,"authorship":"Anonymous of Peace","free_forever":True}
    pkg["provenance_sha256"]=hashlib.sha256(json.dumps(pkg,sort_keys=True).encode()).hexdigest()
    return pkg
if __name__=="__main__": print(json.dumps(generate(" ".join(sys.argv[1:])),indent=1))
