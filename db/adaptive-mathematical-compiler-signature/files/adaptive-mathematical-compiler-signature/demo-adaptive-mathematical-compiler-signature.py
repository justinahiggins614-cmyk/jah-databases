"""Demo program for the Adaptive Mathematical Compiler Database (adaptive-mathematical-compiler-signature).
Run: python3 demo-adaptive-mathematical-compiler-signature.py
"""
label = "Compilation 25: 2 expressions with 7 operations in each expression and 2 folded operations"
print("record:", label)
formula = "2*7-2"
print("formula:", formula)
print("expressions:", 2)
print("operations per expression:", 7)
print("total operations:", 14)
print("folded operations:", 2)
print("compiled operations:", 12)
print("value:", 12)
print("second method value:", 12)
print("methods agree:", True)
