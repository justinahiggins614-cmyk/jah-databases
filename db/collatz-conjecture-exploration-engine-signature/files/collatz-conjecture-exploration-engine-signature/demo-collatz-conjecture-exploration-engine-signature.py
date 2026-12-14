"""Demo program for the Collatz Conjecture Exploration Engine Database (collatz-conjecture-exploration-engine-signature).
Run: python3 demo-collatz-conjecture-exploration-engine-signature.py
"""
label = "Collatz starting number 29"
print("record:", label)
formula = "collatz_steps(29)"
print("formula:", formula)
n = 29
def collatz(n):
    steps = 0
    peak = n
    x = n
    while x != 1:
        x = x // 2 if x % 2 == 0 else 3 * x + 1
        steps += 1
        if x > peak: peak = x
    return steps, peak
steps, peak = collatz(n)
print("starting number:", n)
print("steps to one:", steps)
print("peak:", peak)
memo = {1: (0, 1)}
def col2(x):
    if x in memo: return memo[x]
    y = x // 2 if x % 2 == 0 else 3 * x + 1
    s, p = col2(y)
    memo[x] = (s + 1, max(x, p))
    return memo[x]
steps2, peak2 = col2(n)
print("steps second method:", steps2)
print("peak second method:", peak2)
print("value:", steps)
print("second method value:", steps2)
print("methods agree:", steps == steps2 and peak == peak2)
