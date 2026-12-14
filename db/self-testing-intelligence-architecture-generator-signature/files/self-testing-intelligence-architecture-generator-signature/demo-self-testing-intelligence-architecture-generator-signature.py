"""Demo program for the Self-Testing Intelligence Architecture Generator Database (self-testing-intelligence-architecture-generator-signature).
Run: python3 demo-self-testing-intelligence-architecture-generator-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
import math
modules = 3
checks_per_module = 8
total_checks = modules * checks_per_module
failures = 0
passes = total_checks - failures
print("modules:", modules)
print("checks per module:", checks_per_module)
print("total checks:", total_checks)
print("failures:", failures)
print("passes:", passes)
print("common factor:", math.gcd(passes, total_checks))
print("pass numerator:", passes // math.gcd(passes, total_checks))
print("pass denominator:", total_checks // math.gcd(passes, total_checks))
print("pass decimal:", _fmt(passes / total_checks))
