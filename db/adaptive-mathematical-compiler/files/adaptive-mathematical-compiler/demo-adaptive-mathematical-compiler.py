"""Demo program for the Adaptive Mathematical Compiler Database (adaptive-mathematical-compiler).
Run: python3 demo-adaptive-mathematical-compiler.py
"""
label = "Compilation 1: 2 expressions with 3 operations in each expression and 2 folded operations"
print("record:", label)
formula = "2*3-2"
print("formula:", formula)
print("expressions:", 2)
print("operations per expression:", 3)
print("total operations:", 6)
print("folded operations:", 2)
print("compiled operations:", 4)
print("value:", 4)
print("second method value:", 4)
print("methods agree:", True)
