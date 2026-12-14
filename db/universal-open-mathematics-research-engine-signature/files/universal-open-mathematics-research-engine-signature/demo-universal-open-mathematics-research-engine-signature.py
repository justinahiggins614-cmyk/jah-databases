"""Demo program for the Universal Open Mathematics Research Engine Database (universal-open-mathematics-research-engine-signature).
Run: python3 demo-universal-open-mathematics-research-engine-signature.py
"""
start = 51
x = start
steps = 0
greatest = start
while x != 1:
    x = x // 2 if x % 2 == 0 else 3 * x + 1
    steps += 1
    if x > greatest:
        greatest = x
y = start
repeat_steps = 0
while y != 1:
    y = y // 2 if y % 2 == 0 else 3 * y + 1
    repeat_steps += 1
print("start:", start)
print("steps:", steps)
print("steps on repeat run:", repeat_steps)
print("greatest value:", greatest)
