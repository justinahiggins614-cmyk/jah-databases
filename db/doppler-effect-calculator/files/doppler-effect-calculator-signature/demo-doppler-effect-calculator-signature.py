"""Demo program for the Doppler Effect Calculator Database (doppler-effect-calculator-signature).
Run: python3 demo-doppler-effect-calculator-signature.py
The calculator computes from the numbers given.
"""
# doppler-effect-calculator-signature record 1: What A Doppler Effect Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: speed of sound = 343 metres per second.")
def _dedl(i):
    f, vo, vs = i["f"], i["vo"], i["vs"]
    if vs >= 343:
        return None, "Source speed must be less than 343 metres per second."
    observed = f * (343.0 + vo) / (343.0 - vs)
    return {"observed_frequency": observed, "frequency_shift": observed - f}, None
f = 440
vo = 0
vs = 0
res, err = _dedl({'f': f, 'vo': vo, 'vs': vs})
observed_frequency = res['observed_frequency']
frequency_shift = res['frequency_shift']
print(f"Worked example: source frequency {f} hertz, observer speed {vo} metres per second and source speed {vs} metres per second — observed frequency {fmt(observed_frequency)} hertz, frequency shift {fmt(frequency_shift)} hertz.")
print(f"Equation: observed frequency = {f} x (343 + {vo}) / (343 - {vs}) = {fmt(observed_frequency)}.")
