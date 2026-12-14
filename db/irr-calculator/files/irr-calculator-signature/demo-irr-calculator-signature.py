"""Demo program for the IRR Calculator Database (irr-calculator-signature).
Run: python3 demo-irr-calculator-signature.py
The calculator computes from the numbers given.
"""
# irr-calculator-signature record 1: What An IRR Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def npv_at(r, initial, flow, years):
    if r == 0:
        return flow * years - initial
    return -initial + flow * (1 - (1 + r) ** -years) / r
def irr_bisect(initial, flow, years):
    if abs(npv_at(0, initial, flow, years)) < 1e-12:
        return 0.0
    lo, hi = -0.9, 10.0
    flo = npv_at(lo, initial, flow, years)
    for _ in range(200):
        mid = (lo + hi) / 2
        if flo * npv_at(mid, initial, flow, years) <= 0:
            hi = mid
        else:
            lo = mid
            flo = npv_at(lo, initial, flow, years)
    return (lo + hi) / 2
initial = 10000
flow = 3000
years = 10
irr = irr_bisect(initial, flow, years)
npv_at_irr = float(npv_at(irr, initial, flow, years)) if irr != 0 else float(flow * years - initial)
print(f"Worked example: initial investment {initial}, annual cash flow {flow} and {years} years — internal rate of return {fmt(irr)}, net present value at the rate {fmt(npv_at_irr)}.")
print(f"Equation: internal rate of return for {initial} and {flow} over {years} years = {fmt(irr)}.")
