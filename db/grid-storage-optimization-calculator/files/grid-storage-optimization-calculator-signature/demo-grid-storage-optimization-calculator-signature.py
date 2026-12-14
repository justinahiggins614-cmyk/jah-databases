"""Demo program for the Grid Storage Optimization Calculator Database (grid-storage-optimization-calculator-signature).
Run: python3 demo-grid-storage-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# grid-storage-optimization-calculator-signature record 1: What A Grid Storage Optimization Calculator Is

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
    capacity_mwh = inp.get("capacity_mwh")
    power_mw = inp.get("power_mw")
    efficiency_pct = inp.get("efficiency_pct")
    if not _is_num(capacity_mwh) or capacity_mwh < 1 or capacity_mwh > 10000:
        return {"error": "The capacity must be a number from one to ten thousand."}
    if not _is_num(power_mw) or power_mw < 1 or power_mw > 1000:
        return {"error": "The power must be a number from one to one thousand."}
    if not _is_num(efficiency_pct) or efficiency_pct < 10 or efficiency_pct > 100:
        return {"error": "The efficiency must be a number from ten to one hundred."}
    duration_h = _r5(capacity_mwh / power_mw)
    usable_mwh = _r5(capacity_mwh * efficiency_pct / 100)
    cycles_per_day = _r5(24 / duration_h)
    daily_energy = _r5(usable_mwh * cycles_per_day)
    return {"capacity_mwh": capacity_mwh, "power_mw": power_mw, "efficiency_pct": efficiency_pct, "duration_h": duration_h, "usable_mwh": usable_mwh, "cycles_per_day": cycles_per_day, "daily_energy": daily_energy}
def _inputs_phrase(inp):
    return f"A grid storage optimization calculator with capacity {_fmt(inp.get('capacity_mwh'))} megawatt-hours, power {_fmt(inp.get('power_mw'))} megawatts, efficiency {_fmt(inp.get('efficiency_pct'))} percent"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The duration is {_fmt(inp.get('capacity_mwh'))} over {_fmt(inp.get('power_mw'))}, which is {_fmt(res['duration_h'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The duration is {_fmt(inp.get('capacity_mwh'))} over {_fmt(inp.get('power_mw'))}, which is {_fmt(res['duration_h'])}.", f"The usable energy is {_fmt(inp.get('capacity_mwh'))} times {_fmt(inp.get('efficiency_pct'))} over one hundred, which is {_fmt(res['usable_mwh'])}.", f"The cycles per day are twenty-four over {_fmt(res['duration_h'])}, which is {_fmt(res['cycles_per_day'])}."]
def alt_line(inp, res):
    return f"Check the duration the other way: the capacity over the power is {_fmt(_r5(res['capacity_mwh'] / res['power_mw']))}, which is the duration."
def alt_agrees(inp, res):
    return abs(res['duration_h'] - (res['capacity_mwh'] / res['power_mw'])) <= 0.00001 * max(1, abs(res['duration_h']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"duration {_fmt(res['duration_h'])}", f"usable energy {_fmt(res['usable_mwh'])}", f"cycles per day {_fmt(res['cycles_per_day'])}", f"daily energy {_fmt(res['daily_energy'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"capacity_mwh": rng.randrange(100, 1000001) / 100, "power_mw": rng.randrange(100, 100001) / 100, "efficiency_pct": rng.randrange(1000, 10001) / 100}
        res = calc_compute(inp)
        if "error" not in res and res['duration_h'] > 2:
            over += 1
    return f'100 seeded grid storage optimization calculators: {over} with duration over 2 and {100 - over} at or under it.'

inputs = {'capacity_mwh': 100, 'power_mw': 50, 'efficiency_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

