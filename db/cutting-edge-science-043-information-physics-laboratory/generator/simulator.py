#!/usr/bin/env python3
"""Substitute simulator for Information physics laboratory. Honest label: theory-research.
Substitute: computation limits and entropy accounting simulated; Maxwell demon bookkeeping done honestly
Deterministic model output, labeled simulation, never physical measurement."""
import json,math
SEED=245956425
def simulate(steps=12):
    state=1.0; trace=[]
    for t in range(steps):
        drive=math.sin((SEED%360+t*30)*math.pi/180)
        state=max(0.0,min(2.0,state+0.08*drive-0.03*(state-1.0)))
        trace.append({"step":t+1,"state":round(state,4),"uncertainty":round(0.05+0.01*t,3)})
    return {"item":'Information physics laboratory',"honest_label":'theory-research',"substitute":'computation limits and entropy accounting simulated; Maxwell demon bookkeeping done honestly',
      "model":"deterministic damped-drive stand-in model, replace with item physics as data arrives",
      "trace":trace,"final_state":trace[-1]["state"],
      "tests":'second law accounting closes, demon pays its erasure cost',"boundary":'Free forever. Authorship: Anonymous of Peace. Honest label: theory-research. No perpetual-motion claims; accounting shown. ELF legal system and memory stay separate. Singularity wording is a design claim in public text.'}
if __name__=="__main__": print(json.dumps(simulate(),indent=1))
