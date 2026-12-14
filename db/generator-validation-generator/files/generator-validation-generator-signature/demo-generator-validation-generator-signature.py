"""Demo program for the Generator Validation Generator Database (generator-validation-generator-signature).
Run: python3 demo-generator-validation-generator-signature.py
"""
print("total records:", 5)
print("rules:", 3)
print("total checks:", 15)
print("id digits:", 3)
print("value range: 1 to 100")
print("minimum value:", 0)
print("maximum value:", 62)
print("record 1:", "GEN-001", 10, "alpha", "valid", "ok")
print("record 2:", "BAD-002", 23, "beta", "invalid", "id must read GEN followed by 3 digits")
print("record 3:", "GEN-003", 36, "alpha", "valid", "ok")
print("record 4:", "GEN-004", 0, "beta", "invalid", "value must be a whole number from 1 to 100")
print("record 5:", "GEN-005", 62, "gamma", "invalid", "kind must be alpha or beta")
print("valid:", 2)
print("invalid:", 3)
print("invalid record numbers:", "2, 4, 5")
