"""Demo program for the Binary Formula Construction Generator Database (binary-formula-construction-generator-signature).
Run: python3 demo-binary-formula-construction-generator-signature.py
"""
print("coefficients binary:", ['111', '110', '100'])
print("coefficients decimal:", [7, 6, 4])
print("formula:", "7x^2 + 6x + 4")
print("prefix:", "+ + * 7 ^ x 2 * 6 x 4")
print("postfix:", "7 x 2 ^ * 6 x * + 4 +")
print("at x = 2 parts:", "28 + 12 + 4")
print("x squared at x = 2:", 4)
print("at x = 2:", 44)
print("x squared at x = 3:", 9)
print("at x = 3 parts:", "63 + 18 + 4")
print("at x = 3:", 85)
