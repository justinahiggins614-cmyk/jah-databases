"""Demo program for the Moving Average Calculator Database (moving-average-calculator-signature).
Run: python3 demo-moving-average-calculator-signature.py
The calculator computes from the numbers given.
"""
# moving-average-calculator-signature record 1: What A Moving Average Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
values = [1, 2, 3, 4, 5]
window = 3
avgs = [sum(values[i:i + window]) / window for i in range(len(values) - window + 1)]
first = avgs[0]
last = avgs[-1]
count = len(avgs)
mean_of_averages = sum(avgs) / len(avgs)
averages = ", ".join(f"{a:.5f}" for a in avgs)
print(f"Worked example: values {values} with window {window} — first moving average {fmt(first)}, last moving average {fmt(last)}, number of windows {fmt(count)}, mean of the moving averages {fmt(mean_of_averages)}, moving averages {fmt(averages)}.")
print(f"Equation: first moving average = mean of the first window = {fmt(first)}.")
