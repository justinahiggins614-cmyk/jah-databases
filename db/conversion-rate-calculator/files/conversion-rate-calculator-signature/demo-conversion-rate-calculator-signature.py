"""Demo program for the Conversion Rate Calculator Database (conversion-rate-calculator-signature).
Run: python3 demo-conversion-rate-calculator-signature.py
The calculator computes from the numbers given.
"""
# conversion-rate-calculator-signature record 25: What A Conversion Rate Calculator Is — Worked
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: conversion rate = conversions / visitors x 100 (percent); visitors per conversion = visitors / conversions.")
visitors = 10000
conversions = 250
rate_pct = conversions / visitors * 100
visitors_per_conversion = visitors / conversions if conversions else 0
print(f"Worked example: visitors {visitors} and conversions {conversions} — conversion rate {fmt(rate_pct)}, visitors per conversion {fmt(visitors_per_conversion)}.")
print(f"Equation: conversion rate = {conversions} / {visitors} x 100 = {fmt(rate_pct)}.")
