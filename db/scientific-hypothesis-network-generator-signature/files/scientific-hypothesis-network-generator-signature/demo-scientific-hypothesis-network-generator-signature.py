"""Demo program for the Scientific Hypothesis Network Generator Database (scientific-hypothesis-network-generator-signature).
Run: python3 demo-scientific-hypothesis-network-generator-signature.py
"""
hypotheses = 4
links = hypotheses * (hypotheses - 1) // 2
divisor = 2
unsupported = 4
supported = links - unsupported
print("hypotheses:", hypotheses)
print("hypotheses minus one:", hypotheses - 1)
print("divisor:", divisor)
print("links:", links)
print("unsupported:", unsupported)
print("supported:", supported)
