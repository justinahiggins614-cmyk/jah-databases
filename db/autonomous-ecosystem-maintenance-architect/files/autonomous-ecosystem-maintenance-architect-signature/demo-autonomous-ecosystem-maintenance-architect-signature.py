"""Demo program for the Autonomous Ecosystem Maintenance Architect Database (autonomous-ecosystem-maintenance-architect-signature).
Run: python3 demo-autonomous-ecosystem-maintenance-architect-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
import math
components = 6
checks_per_component = 2
total_checks = components * checks_per_component
failures = 4
passes = total_checks - failures
print("components:", components)
print("checks per component:", checks_per_component)
print("total checks:", total_checks)
print("failures:", failures)
print("passes:", passes)
print("common factor:", math.gcd(passes, total_checks))
print("pass numerator:", passes // math.gcd(passes, total_checks))
print("pass denominator:", total_checks // math.gcd(passes, total_checks))
print("pass decimal:", _fmt(passes / total_checks))
