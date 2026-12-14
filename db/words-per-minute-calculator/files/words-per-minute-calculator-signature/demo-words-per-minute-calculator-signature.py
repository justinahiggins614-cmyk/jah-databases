"""Demo program for the Words per Minute Calculator Database (words-per-minute-calculator-signature).
Run: python3 demo-words-per-minute-calculator-signature.py
The calculator computes from the numbers given.
"""
# words-per-minute-calculator-signature record 1: What A Words per Minute Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _wpmw(i):
    words, minutes = i["words"], i["minutes"]
    if minutes <= 0:
        return None, "Minutes must be greater than zero."
    wpm = words / minutes
    return {"wpm": wpm, "words_per_second": wpm / 60.0}, None
words = 500
minutes = 2
res, err = _wpmw({'words': words, 'minutes': minutes})
wpm = res['wpm']
words_per_second = res['words_per_second']
print(f"Worked example: {words} words in {minutes} minutes — speed {fmt(wpm)} words per minute, speed {fmt(words_per_second)} words per second.")
print(f"Equation: words per minute = {words} over {minutes} = {fmt(wpm)}.")
