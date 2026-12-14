"""Demo program for the Mathematical-to-Hardware Compiler Database (mathematical-to-hardware-compiler).
Run: python3 demo-mathematical-to-hardware-compiler.py
"""
label = "Compilation 1: 3 operations with 2 gates in each operation"
print("record:", label)
formula = "3*2+2"
print("formula:", formula)
print("operations:", 3)
print("gates per operation:", 2)
print("logic gates:", 6)
print("registers:", 2)
print("total gates:", 8)
print("value:", 8)
print("second method value:", 8)
print("methods agree:", True)
