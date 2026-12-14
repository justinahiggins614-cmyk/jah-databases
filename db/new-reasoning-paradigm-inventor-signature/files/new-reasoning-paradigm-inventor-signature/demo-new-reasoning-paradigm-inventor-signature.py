"""Demo program for the New Reasoning Paradigm Inventor Database (new-reasoning-paradigm-inventor-signature).
Run: python3 demo-new-reasoning-paradigm-inventor-signature.py
"""
rules = 6
premises = 6
inferences = rules * premises
divisor = 2
rule_pairs = rules * (rules - 1) // divisor
reasoning_steps = inferences + rule_pairs
print("rules:", rules)
print("rules minus one:", rules - 1)
print("premises:", premises)
print("divisor:", divisor)
print("inferences:", inferences)
print("rules pairs:", rule_pairs)
print("reasoning steps:", reasoning_steps)
