#!/usr/bin/env python3
"""Conversational simulator AI for Replication and Failed Scientific Experiments. Keyword retrieval over stored records; honest limits stated."""
import json,os
HERE=os.path.dirname(os.path.abspath(__file__))
RECS=json.load(open(os.path.join(HERE,"../databases/public.json")))["records"]
def respond(q):
    ql=q.lower(); hits=[r for r in RECS if any(w in (r["title"]+" "+r["body"]).lower() for w in ql.split() if len(w)>3)]
    if not hits: return "I do not have that stored yet in this package. It may be in the referenced universe at ClinicalTrials.gov, PubMed, Crossref, arXiv or OSF, and the harvest drip can fetch its public metadata. I will not invent it."
    r=hits[0]; return r["body"]+" Ask me about another replication experiment, its method, result or replication status."
if __name__=="__main__":
    import sys; print(respond(" ".join(sys.argv[1:]) or "replication experiment"))
