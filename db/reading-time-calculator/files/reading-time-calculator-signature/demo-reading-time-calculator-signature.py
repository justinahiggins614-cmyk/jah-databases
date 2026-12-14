"""Demo program for the Reading Time Calculator Database (reading-time-calculator-signature).
Run: python3 demo-reading-time-calculator-signature.py
The calculator computes from the numbers given.
"""
# reading-time-calculator-signature record 1: What A Reading Time Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _rtrr(i):
    words, wpm = i["words"], i["wpm"]
    if wpm <= 0:
        return None, "Reading speed must be greater than zero."
    minutes = words / wpm
    return {"minutes": minutes, "hours": minutes / 60.0}, None
words = 60000
wpm = 250
res, err = _rtrr({'words': words, 'wpm': wpm})
minutes = res['minutes']
hours = res['hours']
print(f"Worked example: {words} words at {wpm} words per minute — reading time {fmt(minutes)} minutes, reading time {fmt(hours)} hours.")
print(f"Equation: reading time = {words} over {wpm} = {fmt(minutes)} minutes.")
