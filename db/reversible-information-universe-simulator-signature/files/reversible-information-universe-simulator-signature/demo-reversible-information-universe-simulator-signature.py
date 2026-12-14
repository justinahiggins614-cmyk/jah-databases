"""Demo program for the Reversible Information Universe Simulator Database (reversible-information-universe-simulator-signature).
Run: python3 demo-reversible-information-universe-simulator-signature.py
"""
label = "Reversible universe run 25: 11*(24*(24-1)/2)"
print("record:", label)
formula = "11*(24*(24-1)/2)"
print("formula:", formula)
bits = 24
steps = 11
seed = 5024
pairs = bits * (bits - 1) // 2
meetings = steps * pairs
def run(seed):
    state = seed
    values = [1 if i < bits // 3 else 0 for i in range(bits)]
    for _ in range(meetings):
        state = (state * 48271) % 2147483647
        a = state % bits
        state = (state * 48271) % 2147483647
        b = state % bits
        state = (state * 48271) % 2147483647
        c = state % bits
        if a != c and b != c:
            values[c] ^= (values[a] & values[b])
    return sum(values)
count = run(seed)
rerun = run(seed)
fraction = count / bits
import math
bound = 0.5 / math.sqrt(meetings)
print("bits:", bits)
print("steps:", steps)
print("pairs:", pairs)
print("final count:", count)
print("final fraction:", fraction)
print("error bound:", bound)
print("rerun count:", rerun)
print("value:", meetings)
second = 0
for _ in range(steps):
    second += pairs
print("second method value:", second)
print("methods agree:", meetings == second and count == rerun)
