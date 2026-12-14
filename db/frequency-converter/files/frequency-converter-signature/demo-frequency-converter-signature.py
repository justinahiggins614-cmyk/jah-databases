"""Demo program for the Frequency Converter Database (frequency-converter-signature).
Run: python3 demo-frequency-converter-signature.py
The calculator computes from the numbers given.
"""
# frequency-converter-signature record 1: What A Frequency Converter Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
hertz = 1000
khz = hertz / 1000
mhz = hertz / 1000000
ghz = hertz / 1000000000
rpm = hertz * 60
print(f"Worked example: frequency {hertz} hertz — kilohertz {fmt(khz)}, megahertz {fmt(mhz)}, gigahertz {fmt(ghz)}, revolutions per minute {fmt(rpm)}.")
print(f"Equation: kilohertz = {hertz} / 1000 = {fmt(khz)}.")
