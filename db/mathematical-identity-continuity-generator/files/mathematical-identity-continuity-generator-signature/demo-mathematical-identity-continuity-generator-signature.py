"""Demo program for the Mathematical Identity Continuity Generator Database (mathematical-identity-continuity-generator-signature).
Run: python3 demo-mathematical-identity-continuity-generator-signature.py
"""
steps = 4
identities_per_step = 6
total_identities = steps * identities_per_step
consecutive_links = total_identities - 1
identity_pairs = total_identities * (total_identities - 1) // 2
divisor = 2
print("steps:", steps)
print("identities per step:", identities_per_step)
print("total identities:", total_identities)
print("total identities minus one:", total_identities - 1)
print("divisor:", divisor)
print("consecutive links:", consecutive_links)
print("identity pairs:", identity_pairs)
