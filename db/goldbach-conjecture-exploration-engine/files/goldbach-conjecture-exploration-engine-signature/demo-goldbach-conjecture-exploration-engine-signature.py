"""Demo program for the Goldbach Conjecture Exploration Engine Database (goldbach-conjecture-exploration-engine-signature).
Run: python3 demo-goldbach-conjecture-exploration-engine-signature.py
"""
label = "Goldbach even number 56"
print("record:", label)
formula = "goldbach_partitions(56)"
print("formula:", formula)
N = 56
n = N // 2
def is_prime(n):
    if n < 2: return False
    if n % 2 == 0: return n == 2
    i = 3
    while i * i <= n:
        if n % i == 0: return False
        i += 2
    return True
pairs = []
for p in range(2, n + 1):
    if is_prime(p) and is_prime(N - p):
        pairs.append((p, N - p))
count = len(pairs)
ordered = 0
for p in range(2, N - 1):
    if is_prime(p) and is_prime(N - p): ordered += 1
count2 = (ordered + (1 if is_prime(n) else 0)) // 2
print("even number:", N)
print("half:", n)
print("partitions:", count)
print("smallest pair first prime:", pairs[0][0])
print("smallest pair second prime:", pairs[0][1])
print("largest pair first prime:", pairs[-1][0])
print("largest pair second prime:", pairs[-1][1])
print("ordered pairs:", ordered)
print("partitions second method:", count2)
print("value:", count)
print("second method value:", count2)
print("methods agree:", count == count2)
