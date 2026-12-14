"""Demo program for the Boundless Knowledge Expansion Engine Database (boundless-knowledge-expansion-engine-signature).
Run: python3 demo-boundless-knowledge-expansion-engine-signature.py
"""
seed_concepts = 3
expansion_factor = 2
rounds = 2
expansion_power = expansion_factor ** rounds
total_concepts = seed_concepts * expansion_power
print("seed concepts:", seed_concepts)
print("expansion factor:", expansion_factor)
print("rounds:", rounds)
print("expansion power:", expansion_power)
print("total concepts:", total_concepts)
