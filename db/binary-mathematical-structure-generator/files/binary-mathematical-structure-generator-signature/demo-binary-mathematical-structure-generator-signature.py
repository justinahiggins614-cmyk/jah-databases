"""Demo program for the Binary Mathematical Structure Generator Database (binary-mathematical-structure-generator-signature).
Run: python3 demo-binary-mathematical-structure-generator-signature.py
"""
n = 27
print("group: Z_" + str(n))
print("order:", n)
print("binary code:", bin(n)[2:])
print("generators:", [1, 2, 4, 5, 7, 8, 10, 11, 13, 14, 16, 17, 19, 20, 22, 23, 25, 26])
print("number of generators:", 18)
print("identity:", 0)
print("check: 1 + " + str(n - 1) + " mod " + str(n) + " =", (1 + (n - 1)) % n)
