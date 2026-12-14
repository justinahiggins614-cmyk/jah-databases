"""Demo program for the Universal Causality Model Explorer Database (universal-causality-model-explorer-signature).
Run: python3 demo-universal-causality-model-explorer-signature.py
"""
events = 4
ordered_pairs = events * (events - 1)
ruled_out = 4
candidate_links = ordered_pairs - ruled_out
print("events:", events)
print("events minus one:", events - 1)
print("ordered pairs:", ordered_pairs)
print("ruled out:", ruled_out)
print("candidate links:", candidate_links)
