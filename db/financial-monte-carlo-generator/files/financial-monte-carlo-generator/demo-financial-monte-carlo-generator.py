import math
def lcg(state):
    return (1664525 * state + 1013904223) % 4294967296
def normal12(state):
    s = 0.0
    for _ in range(12):
        state = lcg(state)
        s += state / 4294967296.0
    return s - 6.0, state
def gbm_paths(s0, mu, sigma, steps, n, seed):
    dt = 1.0 / steps
    sq = math.sqrt(dt)
    terms = []
    state = seed
    for _ in range(n):
        s = s0
        for _ in range(steps):
            z, state = normal12(state)
            s = s * (1.0 + mu * dt + sigma * sq * z)
        terms.append(s)
    return terms
def mean_se(xs):
    n = len(xs)
    tot = 0.0
    for x in xs:
        tot += x
    mean = tot / n
    ss = 0.0
    for x in xs:
        d = x - mean
        ss += d * d
    var = ss / (n - 1)
    se = math.sqrt(var / n)
    return mean, se
s0 = 100
mu = 0.05
sigma = 0.2
steps = 12
n = 2000
seed = 12345
terms = gbm_paths(s0, mu, sigma, steps, n, seed)
mean, se = mean_se(terms)
print(f"mean terminal price = {mean:.6f}, standard error = {se:.6f}")

