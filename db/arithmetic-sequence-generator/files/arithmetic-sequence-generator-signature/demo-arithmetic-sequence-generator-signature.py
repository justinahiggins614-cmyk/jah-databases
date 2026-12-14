"""Demo program for the Arithmetic Sequence Generator Database (arithmetic-sequence-generator-signature).
Run: python3 demo-arithmetic-sequence-generator-signature.py
"""
a, d = 2, 3
terms = [a + d * i for i in range(4)]
print(f"{terms[0]}, {terms[1]}, {terms[2]} and {terms[3]} is an arithmetic sequence with difference {d}")
