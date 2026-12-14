"""Demo program for the Adiabatic Computing Model Generator Database (adiabatic-computing-model-generator-signature).
Run: python3 demo-adiabatic-computing-model-generator-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
levels = 3
transitions_per_level = 6
total_transitions = levels * transitions_per_level
fast = 0
slow = total_transitions - fast
slow_fraction = slow / total_transitions
print("levels:", levels)
print("transitions per level:", transitions_per_level)
print("total transitions:", total_transitions)
print("fast:", fast)
print("slow:", slow)
print("slow fraction:", _fmt(slow_fraction))
