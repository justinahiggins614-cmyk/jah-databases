"""Demo program for the Analytic Number Theory Research Architect Database (analytic-number-theory-research-architect-signature).
Run: python3 demo-analytic-number-theory-research-architect-signature.py
"""
import math
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
def _sieve(n):
    mark = [True] * (n + 1)
    mark[0] = False
    if n >= 1:
        mark[1] = False
    p = 2
    while p * p <= n:
        if mark[p]:
            for q in range(p * p, n + 1, p):
                mark[q] = False
        p += 1
    return [k for k in range(n + 1) if mark[k]]
def _is_prime_trial(k):
    if k < 2:
        return False
    d = 2
    while d * d <= k:
        if k % d == 0:
            return False
        d += 1
    return True
limit = 290
primes = _sieve(limit)
prime_count = len(primes)
trial_count = sum(1 for k in range(2, limit + 1) if _is_prime_trial(k))
natural_log = math.log(limit)
approximation = limit / natural_log
ratio = prime_count / approximation
difference = abs(prime_count - approximation)
print("limit:", limit)
print("prime count:", prime_count)
print("trial division count:", trial_count)
print("natural log of limit:", _fmt(natural_log))
print("approximation:", _fmt(approximation))
print("ratio:", _fmt(ratio))
print("difference:", _fmt(difference))
