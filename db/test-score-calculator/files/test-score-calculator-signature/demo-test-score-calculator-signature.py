"""Demo program for the Test Score Calculator Database (test-score-calculator-signature).
Run: python3 demo-test-score-calculator-signature.py
The calculator computes from the numbers given.
"""
# test-score-calculator-signature record 1: What A Test Score Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _tsts(i):
    correct, total = i["correct"], i["total"]
    if total <= 0:
        return None, "Total questions must be greater than zero."
    percent = correct / total * 100.0
    return {"percent": percent, "missed": total - correct}, None
correct = 45
total = 50
res, err = _tsts({'correct': correct, 'total': total})
percent = res['percent']
missed = res['missed']
print(f"Worked example: {correct} correct out of {total} questions — score {fmt(percent)} percent, missed {fmt(missed)} questions.")
print(f"Equation: score percent = {correct} over {total} times one hundred = {fmt(percent)}.")
