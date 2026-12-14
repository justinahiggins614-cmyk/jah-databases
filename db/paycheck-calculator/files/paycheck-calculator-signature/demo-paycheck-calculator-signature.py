"""Demo program for the Paycheck Calculator Database (paycheck-calculator-signature).
Run: python3 demo-paycheck-calculator-signature.py
The calculator computes from the numbers given.
"""
# paycheck-calculator-signature record 25: What a Working Paycheck Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
gross_pay = 2000
tax_rate = 0.2
other_deductions = 150
tax = gross_pay * tax_rate
total_deductions = tax + other_deductions
net_pay = gross_pay - total_deductions
print(f"Worked example: gross pay {gross_pay} at tax rate {tax_rate} with other deductions {other_deductions} — tax {fmt(tax)}, total deductions {fmt(total_deductions)}, net pay {fmt(net_pay)}.")
print(f"Equation: net pay = {gross_pay} - {fmt(total_deductions)} = {fmt(net_pay)}.")
