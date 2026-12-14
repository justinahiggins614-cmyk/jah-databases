"""Demo program for the Data Transfer Time Calculator Database (data-transfer-time-calculator-signature).
Run: python3 demo-data-transfer-time-calculator-signature.py
The calculator computes from the numbers given.
"""
# data-transfer-time-calculator-signature record 1: What A Data Transfer Time Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _dttd(i):
    size, speed = i["size"], i["speed"]
    if speed <= 0:
        return None, "Transfer speed must be greater than zero."
    seconds = size * 8.0 / speed
    return {"time_seconds": seconds, "time_minutes": seconds / 60.0}, None
size = 100
speed = 10
res, err = _dttd({'size': size, 'speed': speed})
time_seconds = res['time_seconds']
time_minutes = res['time_minutes']
print(f"Worked example: file size {size} megabytes and transfer speed {speed} megabits per second — time {fmt(time_seconds)} seconds, time {fmt(time_minutes)} minutes.")
print(f"Equation: transfer time = {size} x 8 / {speed} = {fmt(time_seconds)} seconds.")
