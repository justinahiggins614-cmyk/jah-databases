"""Demo program for the Scientific Law Candidate Discovery Engine Database (scientific-law-candidate-discovery-engine-signature).
Run: python3 demo-scientific-law-candidate-discovery-engine-signature.py
"""
observations = 16
group_size = 3
law_candidates = observations // group_size
remainder = observations % group_size
unconfirmed = 0
confirmed = law_candidates - unconfirmed
print("observations:", observations)
print("group size:", group_size)
print("law candidates:", law_candidates)
print("remainder:", remainder)
print("unconfirmed:", unconfirmed)
print("confirmed:", confirmed)
