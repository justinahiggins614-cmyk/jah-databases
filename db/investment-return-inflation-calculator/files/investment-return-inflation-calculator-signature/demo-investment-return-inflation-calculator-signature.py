"""Demo program for the Investment Return Calculator + Inflation Calculator Mix Database (investment-return-inflation-calculator-signature).
Run: python3 demo-investment-return-inflation-calculator-signature.py
The calculator computes from the numbers given.
"""
# investment-return-inflation-calculator-signature record 1: What An Investment Return Calculator + Inflation Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
principal = 10000
return_pct = 7
inflation_pct = 3
years = 10
nominal_value = principal * (1 + return_pct / 100) ** years
real_value = principal * ((1 + return_pct / 100) / (1 + inflation_pct / 100)) ** years
nominal_gain = nominal_value - principal
real_gain = real_value - principal
print(f"Worked example: principal {principal} dollars, annual return {return_pct} percent, annual inflation {inflation_pct} percent and {years} years — nominal value {fmt(nominal_value)}, real value {fmt(real_value)}, nominal gain {fmt(nominal_gain)}, real gain {fmt(real_gain)}.")
print(f"Equation: nominal value = {principal} x (1 + {return_pct} / 100) to the power {years} = {fmt(nominal_value)}.")
