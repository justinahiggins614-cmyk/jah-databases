"""Demo program for the Shock Wave Calculator Database (shock-wave-calculator-signature).
Run: python3 demo-shock-wave-calculator-signature.py
The calculator computes from the numbers given.
"""
# shock-wave-calculator-signature record 1: What A Shock Wave Calculator Is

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
    mach = inp.get("mach")
    static_pressure_kpa = inp.get("static_pressure_kpa")
    if not _is_num(mach) or mach < 1 or mach > 10:
        return {"error": "The upstream Mach number must be a number from one to ten."}
    if not _is_num(static_pressure_kpa) or static_pressure_kpa < 1 or static_pressure_kpa > 10000:
        return {"error": "The static pressure must be a number from one to ten thousand."}
    pressure_ratio = _r5(1 + 2 * 1.4 / (1.4 + 1) * (mach * mach - 1))
    density_ratio = _r5((1.4 + 1) * mach * mach / ((1.4 - 1) * mach * mach + 2))
    temperature_ratio = _r5(pressure_ratio / density_ratio)
    downstream_mach = _r5(math.sqrt((1 + (1.4 - 1) / 2 * mach * mach) / (1.4 * mach * mach - (1.4 - 1) / 2)))
    return {"mach": mach, "static_pressure_kpa": static_pressure_kpa, "pressure_ratio": pressure_ratio, "density_ratio": density_ratio, "temperature_ratio": temperature_ratio, "downstream_mach": downstream_mach}
def _inputs_phrase(inp):
    return f"a shock wave calculator with upstream mach number {_fmt(inp.get('mach'))} and static pressure {_fmt(inp.get('static_pressure_kpa'))} kilopascals" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From upstream mach number {_fmt(inp.get('mach'))} and static pressure {_fmt(inp.get('static_pressure_kpa'))} kilopascals, the pressure ratio is {_fmt(res['pressure_ratio'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Pressure ratio is one plus the heat-ratio term times the Mach number squared less one, which is {_fmt(res['pressure_ratio'])}." , f"Density ratio is the heat-ratio term times the Mach number squared over the heat-ratio term, which is {_fmt(res['density_ratio'])}." , f"Temperature ratio is the pressure ratio over the density ratio, which is {_fmt(res['temperature_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the pressure ratio the other way: one plus the heat-ratio term times the Mach number squared less one, which is {_fmt(1 + 2 * 1.4 / (1.4 + 1) * (res['mach'] * res['mach'] - 1))}." 
def alt_agrees(inp, res):
    return abs(res["pressure_ratio"] - (1 + 2 * 1.4 / (1.4 + 1) * (res['mach'] * res['mach'] - 1))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"pressure ratio {_fmt(res['pressure_ratio'])}", f"density ratio {_fmt(res['density_ratio'])}", f"temperature ratio {_fmt(res['temperature_ratio'])}", f"downstream Mach number {_fmt(res['downstream_mach'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 11) / 1
        if s > 2:
            over += 1
    return f'100 seeded shock wave calculators: {over} above 2 and {100 - over} at or under it.'

inputs = {'mach': 2, 'static_pressure_kpa': 101}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

