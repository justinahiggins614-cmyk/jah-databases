"""Demo program for the Generator Reliability Certification Assistant Database (generator-reliability-certification-assistant-signature).
Run: python3 demo-generator-reliability-certification-assistant-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
components = 4
checks_per_component = 7
total_checks = components * checks_per_component
failures = 0
passed_checks = total_checks - failures
import math
reliability_numerator = passed_checks // math.gcd(passed_checks, total_checks)
reliability_denominator = total_checks // math.gcd(passed_checks, total_checks)
reliability_decimal = reliability_numerator / reliability_denominator
audits_per_component = 2
total_audits = components * audits_per_component
print("components:", components)
print("checks per component:", checks_per_component)
print("total checks:", total_checks)
print("failures:", failures)
print("passed checks:", passed_checks)
print("reliability numerator:", reliability_numerator)
print("reliability denominator:", reliability_denominator)
print("reliability decimal:", _fmt(reliability_decimal))
print("audits per component:", audits_per_component)
print("total audits:", total_audits)
