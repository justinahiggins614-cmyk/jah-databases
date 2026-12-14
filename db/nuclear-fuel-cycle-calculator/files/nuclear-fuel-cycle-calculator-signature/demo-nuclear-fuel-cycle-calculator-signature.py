"""Demo program for the Nuclear Fuel Cycle Calculator Database (nuclear-fuel-cycle-calculator-signature).
Run: python3 demo-nuclear-fuel-cycle-calculator-signature.py
The calculator computes from the numbers given.
"""
# nuclear-fuel-cycle-calculator-signature record 1: What A Nuclear Fuel Cycle Calculator Is

import math, re, random
from fractions import Fraction

def _fmt(v):
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        if v == 0:
            v = 0.0
        if v == int(v):
            return str(int(v))
        return f"{v:.5f}"
    if isinstance(v, str):
        return v
    if v is None:
        return "none"
    if isinstance(v, list):
        return ", ".join(_fmt(x) for x in v) if v else "none"
    return str(v)

def _r5(v):
    # JS Math.round semantics (round half up, toward +infinity on a tie) so
    # Python and the Node generators agree exactly; Python round() is
    # banker's rounding and diverges on exact .5 boundaries. Non-finite
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    if isinstance(v, bool):
        return False
    if isinstance(v, int):
        return True
    if isinstance(v, float):
        return math.isfinite(v) and v == int(v)
    return False

def _is_str(v):
    return isinstance(v, str)

def _norm_text(v):
    return " ".join(str(v).strip().lower().split())

def _comb(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)

def _div_round(num, den):
    # Round num/den to the nearest integer, halves away from zero.
    q, r = divmod(abs(num), abs(den))
    if 2 * r >= abs(den):
        q += 1
    return q if (num >= 0) == (den >= 0) else -q

def calc_compute(inp):
    enrichment_pct = inp.get("enrichment_pct")
    burnup_gwd = inp.get("burnup_gwd")
    mass_kg = inp.get("mass_kg")
    if not _is_num(enrichment_pct) or enrichment_pct < 0.7 or enrichment_pct > 20:
        return {"error": "The enrichment must be a number from seven tenths to twenty."}
    if not _is_num(burnup_gwd) or burnup_gwd < 1 or burnup_gwd > 100:
        return {"error": "The burnup must be a number from one to one hundred."}
    if not _is_num(mass_kg) or mass_kg < 100 or mass_kg > 100000:
        return {"error": "The mass must be a number from one hundred to one hundred thousand."}
    u235_kg = _r5(mass_kg * enrichment_pct / 100)
    energy_gwh = _r5(mass_kg / 1000 * burnup_gwd * 24)
    waste_kg = _r5(mass_kg * 0.05)
    cycles = _r5(burnup_gwd / 15)
    return {"enrichment_pct": enrichment_pct, "burnup_gwd": burnup_gwd, "mass_kg": mass_kg, "u235_kg": u235_kg, "energy_gwh": energy_gwh, "waste_kg": waste_kg, "cycles": cycles}
def _inputs_phrase(inp):
    return f"A nuclear fuel cycle calculator with enrichment {_fmt(inp.get('enrichment_pct'))} percent, burnup {_fmt(inp.get('burnup_gwd'))} gigawatt-days, mass {_fmt(inp.get('mass_kg'))} kilograms"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The uranium two three five is {_fmt(inp.get('mass_kg'))} times {_fmt(inp.get('enrichment_pct'))} over one hundred, which is {_fmt(res['u235_kg'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The uranium two three five is {_fmt(inp.get('mass_kg'))} times {_fmt(inp.get('enrichment_pct'))} over one hundred, which is {_fmt(res['u235_kg'])}.", f"The energy is {_fmt(inp.get('mass_kg'))} over one thousand times {_fmt(inp.get('burnup_gwd'))} times twenty-four, which is {_fmt(res['energy_gwh'])}.", f"The waste is {_fmt(inp.get('mass_kg'))} times nought point nought five, which is {_fmt(res['waste_kg'])}."]
def alt_line(inp, res):
    return f"Check the uranium two three five the other way: the mass times the enrichment over one hundred is {_fmt(_r5(res['mass_kg'] * res['enrichment_pct'] / 100))}, which is the uranium two three five."
def alt_agrees(inp, res):
    return abs(res['u235_kg'] - (res['mass_kg'] * res['enrichment_pct'] / 100)) <= 0.00001 * max(1, abs(res['u235_kg']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"uranium two three five {_fmt(res['u235_kg'])}", f"energy {_fmt(res['energy_gwh'])}", f"waste {_fmt(res['waste_kg'])}", f"cycles {_fmt(res['cycles'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"enrichment_pct": rng.randrange(70, 2001) / 100, "burnup_gwd": rng.randrange(100, 10001) / 100, "mass_kg": rng.randrange(10000, 10000001) / 100}
        res = calc_compute(inp)
        if "error" not in res and res['u235_kg'] > 300:
            over += 1
    return f'100 seeded nuclear fuel cycle calculators: {over} with uranium two three five over 300 and {100 - over} at or under it.'

inputs = {'enrichment_pct': 3.5, 'burnup_gwd': 45, 'mass_kg': 10000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

