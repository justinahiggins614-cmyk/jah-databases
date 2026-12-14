"""Demo program for the Internet Bandwidth Calculator Database (internet-bandwidth-calculator-signature).
Run: python3 demo-internet-bandwidth-calculator-signature.py
The calculator computes from the numbers given.
"""
# internet-bandwidth-calculator-signature record 1: What An Internet Bandwidth Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
size_mb = 100
speed_mbps = 50
time_seconds = size_mb * 8 / speed_mbps
time_minutes = time_seconds / 60
time_hours = time_seconds / 3600
print(f"Worked example: file size {size_mb} megabytes and speed {speed_mbps} megabits per second — time {fmt(time_seconds)} seconds, time {fmt(time_minutes)} minutes, time {fmt(time_hours)} hours.")
print(f"Equation: time in seconds = {size_mb} x 8 / {speed_mbps} = {fmt(time_seconds)}.")
