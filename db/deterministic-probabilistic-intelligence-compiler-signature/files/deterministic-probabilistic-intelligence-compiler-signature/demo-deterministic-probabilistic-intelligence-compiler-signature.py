"""Demo program for the Deterministic-Probabilistic Intelligence Compiler Database (deterministic-probabilistic-intelligence-compiler-signature).
Run: python3 demo-deterministic-probabilistic-intelligence-compiler-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
deterministic_operations = 4
trials = 16
success_numerator = 2
success_denominator = 5
import math
expected_numerator = trials * success_numerator // math.gcd(trials * success_numerator, success_denominator)
expected_denominator = success_denominator // math.gcd(trials * success_numerator, success_denominator)
total_numerator = deterministic_operations * expected_denominator + expected_numerator
total_denominator = expected_denominator
print("deterministic operations:", deterministic_operations)
print("trials:", trials)
print("success numerator:", success_numerator)
print("success denominator:", success_denominator)
print("expected numerator:", expected_numerator)
print("expected denominator:", expected_denominator)
print("expected decimal:", _fmt(6.4))
print("total numerator:", total_numerator)
print("total denominator:", total_denominator)
print("total decimal:", _fmt(10.4))
