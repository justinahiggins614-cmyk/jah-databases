"""Demo program for the Mean Calculator + Standard Deviation Calculator Mix Database (mean-standard-deviation-calculator-signature).
Run: python3 demo-mean-standard-deviation-calculator-signature.py
The calculator computes from the numbers given.
"""
# mean-standard-deviation-calculator-signature record 1: What A Mean Calculator + Standard Deviation Calculator Mix Is
import math
import datetime
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
x1 = 2
x2 = 4
x3 = 6
x4 = 8
x5 = 10
data_sum = x1 + x2 + x3 + x4 + x5
mean = data_sum / 5
variance = ((x1 - mean) ** 2 + (x2 - mean) ** 2 + (x3 - mean) ** 2 + (x4 - mean) ** 2 + (x5 - mean) ** 2) / 5
std_dev = math.sqrt(variance)
print(f"Worked example: numbers {x1}, {x2}, {x3}, {x4} and {x5} — mean {fmt(mean)}, variance {fmt(variance)}, standard deviation {fmt(std_dev)}, data sum {fmt(data_sum)}.")
print(f"Equation: standard deviation = square root of the mean of the squared deviations = {fmt(std_dev)}.")
