"""Demo program for the Currency Converter + Tip Calculator Mix Database (currency-tip-calculator-signature).
Run: python3 demo-currency-tip-calculator-signature.py
The calculator computes from the numbers given.
"""
# currency-tip-calculator-signature record 1: What A Currency Converter + Tip Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
amount_usd = 100
rate = 0.92
tip_pct = 15
converted = amount_usd * rate
tip = amount_usd * tip_pct / 100
total_usd = amount_usd + tip
total_converted = total_usd * rate
print(f"Worked example: amount {amount_usd} dollars, exchange rate {rate} and tip {tip_pct} percent — converted amount {fmt(converted)}, tip {fmt(tip)}, total in dollars {fmt(total_usd)}, total converted {fmt(total_converted)}.")
print(f"Equation: converted total = ({amount_usd} + {amount_usd} x {tip_pct} / 100) x {rate} = {fmt(total_converted)}.")
