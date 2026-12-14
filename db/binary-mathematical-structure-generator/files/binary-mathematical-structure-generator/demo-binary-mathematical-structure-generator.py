"""Demo program for the Binary Mathematical Structure Generator Database (binary-mathematical-structure-generator).
Run: python3 demo-binary-mathematical-structure-generator.py
"""
n = 3
print("group: Z_" + str(n))
print("order:", n)
print("binary code:", bin(n)[2:])
print("generators:", [1, 2])
print("number of generators:", 2)
print("identity:", 0)
print("check: 1 + " + str(n - 1) + " mod " + str(n) + " =", (1 + (n - 1)) % n)
