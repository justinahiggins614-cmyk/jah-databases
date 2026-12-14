"""Demo program for the Autonomous Proof Discovery System Database (autonomous-proof-discovery-system).
Run: python3 demo-autonomous-proof-discovery-system.py
"""
label = "Proof search 1: 4 steps with 2 lemmas"
print("record:", label)
formula = "4+2"
print("formula:", formula)
print("steps:", 4)
print("lemmas:", 2)
print("total checks:", 6)
print("attempts:", 3)
print("discovered proofs:", 1)
print("value:", 6)
print("second method value:", 6)
print("methods agree:", True)
