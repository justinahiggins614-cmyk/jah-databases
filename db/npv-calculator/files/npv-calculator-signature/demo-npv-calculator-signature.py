"""Demo program for the NPV Calculator Database (npv-calculator-signature).
Run: python3 demo-npv-calculator-signature.py
The calculator computes from the numbers given.
"""
# npv-calculator-signature record 1: What An NPV Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
initial = 10000
flow = 3000
rate = 0.08
years = 5
pv_flows = flow * years if rate == 0 else flow * (1 - (1 + rate) ** -years) / rate
npv = pv_flows - initial
total_inflow = flow * years
print(f"Worked example: initial investment {initial}, annual cash flow {flow}, rate {rate} and {years} years — net present value {fmt(npv)}, discounted cash flows {fmt(pv_flows)}, total cash inflow {fmt(total_inflow)}.")
print(f"Equation: net present value = {fmt(pv_flows)} - {initial} = {fmt(npv)}.")
