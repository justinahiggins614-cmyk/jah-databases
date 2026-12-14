"""Demo program for the Twin Prime Conjecture Exploration Engine Database (twin-prime-conjecture-exploration-engine-signature).
Run: python3 demo-twin-prime-conjecture-exploration-engine-signature.py
"""
label = "Twin prime search up to 290"
print("record:", label)
formula = "twin_prime_pairs(290)"
print("formula:", formula)
x = 290
sieve = [True] * (x + 1)
sieve[0] = False
sieve[1] = False
i = 2
while i * i <= x:
    if sieve[i]:
        for k in range(i * i, x + 1, i): sieve[k] = False
    i += 1
twins = [(p, p + 2) for p in range(2, x - 1) if sieve[p] and sieve[p + 2]]
count = len(twins)
pi = sum(sieve)
print("bound:", x)
print("twin pairs:", count)
print("largest pair first prime:", twins[-1][0])
print("largest pair second prime:", twins[-1][1])
print("primes up to bound:", pi)
def is_prime(n):
    if n < 2: return False
    if n % 2 == 0: return n == 2
    i = 3
    while i * i <= n:
        if n % i == 0: return False
        i += 2
    return True
count2 = 0
for p in range(2, x - 1):
    if is_prime(p) and is_prime(p + 2): count2 += 1
print("twin pairs second method:", count2)
print("value:", count)
print("second method value:", count2)
print("methods agree:", count == count2)
