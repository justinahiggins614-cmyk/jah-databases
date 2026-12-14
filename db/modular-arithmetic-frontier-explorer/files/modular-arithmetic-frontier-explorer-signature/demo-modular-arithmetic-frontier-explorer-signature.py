"""Demo program for the Modular Arithmetic Frontier Explorer Database (modular-arithmetic-frontier-explorer-signature).
Run: python3 demo-modular-arithmetic-frontier-explorer-signature.py
"""
label = "Modular arithmetic with base 2 modulo 35"
print("record:", label)
formula = "order_of(2, 35)"
print("formula:", formula)
m = 35
def gcd(a, b):
    while b: a, b = b, a % b
    return a
a = 2 + (24 % 6)
while gcd(a, m) != 1:
    a += 1
    if a >= m: a = 2
v = 1
order = None
for k in range(1, m + 1):
    v = v * a % m
    if v == 1:
        order = k
        break
phi = sum(1 for k in range(1, m + 1) if gcd(k, m) == 1)
print("modulus:", m)
print("base:", a)
print("order:", order)
print("totient:", phi)
divs = sorted(d for d in range(1, phi + 1) if phi % d == 0)
order2 = next(d for d in divs if pow(a, d, m) == 1)
powcheck = pow(a, order, m)
print("order second method:", order2)
print("base to order modulo modulus:", powcheck)
print("value:", order)
print("second method value:", order2)
print("methods agree:", order == order2 and powcheck == 1)
