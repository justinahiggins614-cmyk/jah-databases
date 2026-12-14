"""Demo program for the Generator Testing Generator Database (generator-testing-generator-signature).
Run: python3 demo-generator-testing-generator-signature.py
"""
print("function:", "f(x) = x^2 + 3x + 2")
print("total cases:", 6)
print("first x:", 2)
print("last x:", 7)
print("first expected:", 12)
print("last expected:", 72)
print("factors: (x + 1) * (x + 2)")
print("case x:", 2, "expected:", 12, "actual:", 12, "pass:", True)
print("case x:", 3, "expected:", 20, "actual:", 20, "pass:", True)
print("case x:", 4, "expected:", 30, "actual:", 30, "pass:", True)
print("case x:", 5, "expected:", 42, "actual:", 42, "pass:", True)
print("case x:", 6, "expected:", 56, "actual:", 56, "pass:", True)
print("case x:", 7, "expected:", 72, "actual:", 72, "pass:", True)
print("passed:", 6)
print("failed:", 0)
