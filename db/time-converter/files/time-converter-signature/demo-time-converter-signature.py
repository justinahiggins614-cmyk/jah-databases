"""Demo program for the Time Converter Database (time-converter-signature).
Run: python3 demo-time-converter-signature.py
The calculator computes from the numbers given.
"""
# time-converter-signature record 1: What A Time Converter Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
seconds = 3600
minutes = seconds / 60
hours = seconds / 3600
days = seconds / 86400
print(f"Worked example: time {seconds} seconds — minutes {fmt(minutes)}, hours {fmt(hours)}, days {fmt(days)}.")
print(f"Equation: hours = {seconds} / 3600 = {fmt(hours)}.")
