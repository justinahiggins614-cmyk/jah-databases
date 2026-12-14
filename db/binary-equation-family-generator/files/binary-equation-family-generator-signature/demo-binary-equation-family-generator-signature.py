"""Demo program for the Binary Equation Family Generator Database (binary-equation-family-generator-signature).
Run: python3 demo-binary-equation-family-generator-signature.py
"""
print("family:", 25)
print("members:", 4)
print("general form: (25 + k + 2)x + (50 + 3k + 1) = 0")
print("k = 0: a = 27, b = 51, solution = -17/9")
print("k = 1: a = 28, b = 54, solution = -27/14")
print("k = 2: a = 29, b = 57, solution = -57/29")
print("k = 3: a = 30, b = 60, solution = -2")
print("solution decimals:", [-1.8888888888888888, -1.9285714285714286, -1.9655172413793103, -2.0])
print("check k = 1: 28 * (-27/14) + 54 =", 0)
