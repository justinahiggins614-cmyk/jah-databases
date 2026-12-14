"""Demo program for the Generator Performance Prediction Engine Database (generator-performance-prediction-engine-signature).
Run: python3 demo-generator-performance-prediction-engine-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
runs = 8
operations_per_run = 16
total_operations = runs * operations_per_run
time_numerator = 2
time_denominator = 5
import math
predicted_numerator = total_operations * time_numerator // math.gcd(total_operations * time_numerator, time_denominator)
predicted_denominator = time_denominator // math.gcd(total_operations * time_numerator, time_denominator)
predicted_decimal = predicted_numerator / predicted_denominator
print("runs:", runs)
print("operations per run:", operations_per_run)
print("total operations:", total_operations)
print("time numerator:", time_numerator)
print("time denominator:", time_denominator)
print("predicted numerator:", predicted_numerator)
print("predicted denominator:", predicted_denominator)
print("predicted decimal:", _fmt(predicted_decimal))
