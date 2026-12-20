#!/usr/bin/env python3
"""Substitute simulator for Replication and Failed Scientific Experiments: simulates harvest/replication workflow where the physical/full universe cannot be stored in one pass."""
import json
def simulate(pages=5,per_page=100,dedupe_rate=0.1):
    stored=0
    for p in range(pages): stored+=int(per_page*(1-dedupe_rate))
    return {"pages":pages,"per_page":per_page,"new_stored_metadata":stored,"label":"simulator substitute; real counts come from harvest-sample.json and later drips"}
if __name__=="__main__": print(json.dumps(simulate()))
