"""Demo program for the Speed Converter Database (speed-converter-signature).
Run: python3 demo-speed-converter-signature.py
The calculator computes from the numbers given.
"""
# speed-converter-signature record 1: What A Speed Converter Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
mph = 60
kph = mph * 1.609344
mps = mph * 0.44704
knots = mph * 0.868976
print(f"Worked example: speed {mph} miles per hour — kilometres per hour {fmt(kph)}, metres per second {fmt(mps)}, knots {fmt(knots)}.")
print(f"Equation: kilometres per hour = {mph} x 1.609344 = {fmt(kph)}.")
