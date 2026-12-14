"""Demo program for the Download Time Calculator Database (download-time-calculator-signature).
Run: python3 demo-download-time-calculator-signature.py
The calculator computes from the numbers given.
"""
# download-time-calculator-signature record 1: What A Download Time Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
size = 1
speed = 100
total_seconds = size * 1024 * 8 / speed
hours = int(total_seconds // 3600)
minutes = int((total_seconds % 3600) // 60)
seconds = total_seconds - hours * 3600 - minutes * 60
print(f"Worked example: file size {size} gigabytes and speed {speed} megabits per second — total seconds {fmt(total_seconds)}, hours {fmt(hours)}, minutes {fmt(minutes)}, seconds {fmt(seconds)}.")
print(f"Equation: total seconds = {size} x 1024 x 8 / {speed} = {fmt(total_seconds)}.")
