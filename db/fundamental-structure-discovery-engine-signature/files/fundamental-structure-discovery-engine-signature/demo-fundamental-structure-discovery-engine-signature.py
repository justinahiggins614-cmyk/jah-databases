"""Demo program for the Fundamental Structure Discovery Engine Database (fundamental-structure-discovery-engine-signature).
Run: python3 demo-fundamental-structure-discovery-engine-signature.py
"""
elements = 5
group_size = 2
import math
combinations = math.comb(elements, group_size)
ruled_out = 0
candidate_structures = combinations - ruled_out
print("elements:", elements)
print("group size:", group_size)
print("combinations:", combinations)
print("ruled out:", ruled_out)
print("candidate structures:", candidate_structures)
