"""Demo program for the Sequence Calculator Database (sequence-calculator-signature).
Run: python3 demo-sequence-calculator-signature.py
"""
a1, d, n = 3, 4, 10
terms = [a1 + i * d for i in range(n)]
print(f"Terms: {terms[:5]}...; a({n}) = {terms[-1]}; sum = {sum(terms)}")
