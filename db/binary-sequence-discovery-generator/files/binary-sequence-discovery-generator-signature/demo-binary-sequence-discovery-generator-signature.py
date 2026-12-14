"""Demo program for the Binary Sequence Discovery Generator Database (binary-sequence-discovery-generator-signature).
Run: python3 demo-binary-sequence-discovery-generator-signature.py
"""
terms = [26, 31, 36, 41, 46, 51, 56, 61]
print("sequence:", terms)
print("binary terms:", ['11010', '11111', '100100', '101001', '101110', '110011', '111000', '111101'])
print("family: arithmetic")
print("formula: a(n) = 26 + 5*n")
print("next terms:", [66, 71, 76])
print("terms matching the formula: 8 of 8")
