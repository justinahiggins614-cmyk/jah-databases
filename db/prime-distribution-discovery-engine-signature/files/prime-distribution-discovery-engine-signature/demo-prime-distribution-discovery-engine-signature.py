"""Demo program for the Prime Distribution Discovery Engine Database (prime-distribution-discovery-engine-signature).
Run: python3 demo-prime-distribution-discovery-engine-signature.py
"""
label = "Prime distribution up to 260"
print("record:", label)
formula = "prime_pi(260)"
print("formula:", formula)
import math
x = 260
sieve = [True] * (x + 1)
sieve[0] = False
sieve[1] = False
i = 2
while i * i <= x:
    if sieve[i]:
        for k in range(i * i, x + 1, i): sieve[k] = False
    i += 1
pi = sum(sieve)
def li(x):
    n = 1000
    h = (x - 2) / n
    s = 1 / math.log(2) + 1 / math.log(x)
    for k in range(1, n):
        t = 2 + k * h
        w = 4 if k % 2 == 1 else 2
        s += w / math.log(t)
    return s * h / 3
li_val = li(x)
err = pi - li_val
print("bound:", x)
print("prime count:", pi)
print("logarithmic integral:", li_val)
print("error:", err)
def is_prime(n):
    if n < 2: return False
    if n % 2 == 0: return n == 2
    i = 3
    while i * i <= n:
        if n % i == 0: return False
        i += 2
    return True
pi2 = sum(1 for n in range(2, x + 1) if is_prime(n))
print("prime count second method:", pi2)
print("value:", pi)
print("second method value:", pi2)
print("methods agree:", pi == pi2)
