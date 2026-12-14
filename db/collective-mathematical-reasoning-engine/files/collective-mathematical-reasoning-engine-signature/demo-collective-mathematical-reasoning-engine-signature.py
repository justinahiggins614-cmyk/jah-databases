"""Demo program for the Collective Mathematical Reasoning Engine Database (collective-mathematical-reasoning-engine-signature).
Run: python3 demo-collective-mathematical-reasoning-engine-signature.py
"""
voters = 34
votes_for = 22
votes_against = voters - votes_for
margin = votes_for - votes_against
majority_threshold = voters // 2 + 1
print("voters:", voters)
print("votes for:", votes_for)
print("votes against:", votes_against)
print("margin:", margin)
print("majority threshold:", majority_threshold)
print("check votes for plus votes against:", votes_for + votes_against)
