"""Demo program for the Autonomous Knowledge Verification Engine Database (autonomous-knowledge-verification-engine-signature).
Run: python3 demo-autonomous-knowledge-verification-engine-signature.py
"""
terms = 10
direct_sum = sum(range(1, terms + 1))
formula_sum = terms * (terms + 1) // 2
divisor = 2
premises = 2
claims = 6
total_terms = claims * terms
total_sum = claims * formula_sum
print("terms:", terms)
print("terms plus one:", terms + 1)
print("divisor:", divisor)
print("direct sum:", direct_sum)
print("formula sum:", formula_sum)
print("premises:", premises)
print("claims:", claims)
print("total terms:", total_terms)
print("total sum:", total_sum)
