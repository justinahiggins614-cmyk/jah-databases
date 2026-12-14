"""Demo program for the Machine Self-Modeling Architecture Generator Database (machine-self-modeling-architecture-generator-signature).
Run: python3 demo-machine-self-modeling-architecture-generator-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
components = 4
parameters_per_component = 6
total_parameters = components * parameters_per_component
checks_per_component = 3
total_checks = components * checks_per_component
errors = 4
correct_checks = total_checks - errors
import math
print("components:", components)
print("parameters per component:", parameters_per_component)
print("total parameters:", total_parameters)
print("checks per component:", checks_per_component)
print("total checks:", total_checks)
print("errors:", errors)
print("correct checks:", correct_checks)
print("accuracy numerator:", correct_checks // math.gcd(correct_checks, total_checks))
print("accuracy denominator:", total_checks // math.gcd(correct_checks, total_checks))
print("accuracy decimal:", _fmt(0.6666666666666666))
