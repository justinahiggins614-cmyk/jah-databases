"""Demo program for the Annuity Calculator Database (annuity-calculator-signature).
Run: python3 demo-annuity-calculator-signature.py
The calculator computes from the numbers given.
"""
# annuity-calculator-signature record 1: What An Annuity Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
payment = 1000
rate = 0.05
years = 10
pv_annuity = payment * years if rate == 0 else payment * (1 - (1 + rate) ** -years) / rate
fv_annuity = payment * years if rate == 0 else payment * ((1 + rate) ** years - 1) / rate
total_paid = payment * years
print(f"Worked example: annual payment {payment} at rate {rate} for {years} years — present value of the annuity {fmt(pv_annuity)}, future value of the annuity {fmt(fv_annuity)}, total paid {fmt(total_paid)}.")
print(f"Equation: present value of the annuity = {payment} x factor = {fmt(pv_annuity)}.")
