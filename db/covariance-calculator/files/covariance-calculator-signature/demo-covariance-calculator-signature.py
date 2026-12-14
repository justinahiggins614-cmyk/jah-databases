"""Demo program for the Covariance Calculator Database (covariance-calculator-signature).
Run: python3 demo-covariance-calculator-signature.py
The calculator computes from the numbers given.
"""
# covariance-calculator-signature record 1: What A Covariance Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
x = [1, 2, 3, 4, 5]
y = [2, 4, 5, 4, 5]
mx = sum(x) / len(x)
my = sum(y) / len(y)
prod_sum = sum((a - mx) * (b - my) for a, b in zip(x, y))
population_cov = prod_sum / len(x)
sample_cov = prod_sum / (len(x) - 1)
print(f"Worked example: x values {x} and y values {y} — population covariance {fmt(population_cov)}, sample covariance {fmt(sample_cov)}.")
print(f"Equation: population covariance = mean paired deviation product = {fmt(population_cov)}.")
