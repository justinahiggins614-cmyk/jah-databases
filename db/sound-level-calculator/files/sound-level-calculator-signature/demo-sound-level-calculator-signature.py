"""Demo program for the Sound Level Calculator Database (sound-level-calculator-signature).
Run: python3 demo-sound-level-calculator-signature.py
The calculator computes from the numbers given.
"""
# sound-level-calculator-signature record 1: What A Sound Level Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: total level = 10 x log10(10^(level 1 / 10) + 10^(level 2 / 10)); combined relative intensity = 10^(level 1 / 10) + 10^(level 2 / 10).")
level1_db = 80
level2_db = 80
intensity_sum = 10 ** (level1_db / 10) + 10 ** (level2_db / 10)
total_db = 10 * math.log10(intensity_sum)
print(f"Worked example: first level {level1_db} and second level {level2_db} — total level {fmt(total_db)} decibels, combined relative intensity {fmt(intensity_sum)}.")
print(f"Equation: total level = 10 x log10(10^({level1_db} / 10) + 10^({level2_db} / 10)) = {fmt(total_db)}.")
