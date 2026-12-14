"""Demo program for the Binary Formula Construction Generator Database (binary-formula-construction-generator).
Run: python3 demo-binary-formula-construction-generator.py
"""
print("coefficients binary:", ['10', '1', '1'])
print("coefficients decimal:", [2, 1, 1])
print("formula:", "2x^2 + 1x + 1")
print("prefix:", "+ + * 2 ^ x 2 * 1 x 1")
print("postfix:", "2 x 2 ^ * 1 x * + 1 +")
print("at x = 2 parts:", "8 + 2 + 1")
print("x squared at x = 2:", 4)
print("at x = 2:", 11)
print("x squared at x = 3:", 9)
print("at x = 3 parts:", "18 + 3 + 1")
print("at x = 3:", 22)
