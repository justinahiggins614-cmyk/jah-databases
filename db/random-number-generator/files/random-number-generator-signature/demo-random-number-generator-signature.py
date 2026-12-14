"""Demo program for the Random Number Generator Database (random-number-generator-signature).
Run: python3 demo-random-number-generator-signature.py
The calculator computes from the numbers given.
"""
# random-number-generator-signature record 25: What A Random Number Generator Is (Solved)
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: seed uses 7919, 104729 and 31; step uses 1103515245 and 12345 modulo 2147483648.")
def _rngn(i):
    low, span, count = int(i["low"]), int(i["span"]), int(i["count"])
    size = span + 1
    seed = (low * 7919 + span * 104729 + count * 31) % 2147483648
    state = seed
    total = 0
    first = 0
    for k in range(count):
        state = (1103515245 * state + 12345) % 2147483648
        val = low + state % size
        total += val
        if k == 0:
            first = val
    mean = total / count if count > 0 else 0.0
    return {"range_size": size, "generated_sum": total, "generated_mean": mean,
            "first_number": first}, None
low = 1
span = 5
count = 5
res, err = _rngn({'low': low, 'span': span, 'count': count})
range_size = res['range_size']
generated_sum = res['generated_sum']
generated_mean = res['generated_mean']
first_number = res['first_number']
print(f"Worked example: lowest number {low}, range width {span} and how many numbers {count} — range size {fmt(range_size)}, generated total {fmt(generated_sum)}, generated mean {fmt(generated_mean)}, first number {fmt(first_number)}.")
print(f"Equation: range size = {span} + 1 = {fmt(range_size)}.")
