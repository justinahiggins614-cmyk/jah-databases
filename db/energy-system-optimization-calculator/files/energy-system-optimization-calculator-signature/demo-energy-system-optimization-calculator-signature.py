"""Demo program for the Energy System Optimization Calculator Database (energy-system-optimization-calculator-signature).
Run: python3 demo-energy-system-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# energy-system-optimization-calculator-signature record 1: What An Energy System Optimization Calculator Is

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
    demand_mw = inp.get("demand_mw")
    renewable_pct = inp.get("renewable_pct")
    cost_per_mwh = inp.get("cost_per_mwh")
    if not _is_num(demand_mw) or demand_mw < 10 or demand_mw > 10000:
        return {"error": "The demand must be a number from ten to ten thousand."}
    if not _is_num(renewable_pct) or renewable_pct < 0 or renewable_pct > 100:
        return {"error": "The renewable share must be a number from zero to one hundred."}
    if not _is_num(cost_per_mwh) or cost_per_mwh < 10 or cost_per_mwh > 500:
        return {"error": "The cost must be a number from ten to five hundred."}
    renewable_mw = _r5(demand_mw * renewable_pct / 100)
    conventional_mw = _r5(demand_mw - renewable_mw)
    hourly_cost = _r5(demand_mw * cost_per_mwh)
    savings = _r5(renewable_mw * cost_per_mwh * 0.5)
    return {"demand_mw": demand_mw, "renewable_pct": renewable_pct, "cost_per_mwh": cost_per_mwh, "renewable_mw": renewable_mw, "conventional_mw": conventional_mw, "hourly_cost": hourly_cost, "savings": savings}
def _inputs_phrase(inp):
    return f"An energy system optimization calculator with demand {_fmt(inp.get('demand_mw'))} megawatts, renewable share {_fmt(inp.get('renewable_pct'))} percent, cost {_fmt(inp.get('cost_per_mwh'))} per megawatt-hour"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The renewable power is {_fmt(inp.get('demand_mw'))} times {_fmt(inp.get('renewable_pct'))} over one hundred, which is {_fmt(res['renewable_mw'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The renewable power is {_fmt(inp.get('demand_mw'))} times {_fmt(inp.get('renewable_pct'))} over one hundred, which is {_fmt(res['renewable_mw'])}.", f"The conventional power is {_fmt(inp.get('demand_mw'))} minus {_fmt(res['renewable_mw'])}, which is {_fmt(res['conventional_mw'])}.", f"The hourly cost is {_fmt(inp.get('demand_mw'))} times {_fmt(inp.get('cost_per_mwh'))}, which is {_fmt(res['hourly_cost'])}."]
def alt_line(inp, res):
    return f"Check the renewable power the other way: the demand times the renewable share over one hundred is {_fmt(_r5(res['demand_mw'] * res['renewable_pct'] / 100))}, which is the renewable power."
def alt_agrees(inp, res):
    return abs(res['renewable_mw'] - (res['demand_mw'] * res['renewable_pct'] / 100)) <= 0.00001 * max(1, abs(res['renewable_mw']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"renewable power {_fmt(res['renewable_mw'])}", f"conventional power {_fmt(res['conventional_mw'])}", f"hourly cost {_fmt(res['hourly_cost'])}", f"savings {_fmt(res['savings'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"demand_mw": rng.randrange(1000, 1000001) / 100, "renewable_pct": rng.randrange(0, 10001) / 100, "cost_per_mwh": rng.randrange(1000, 50001) / 100}
        res = calc_compute(inp)
        if "error" not in res and res['renewable_mw'] > 400:
            over += 1
    return f'100 seeded energy system optimization calculators: {over} with renewable power over 400 and {100 - over} at or under it.'

inputs = {'demand_mw': 1000, 'renewable_pct': 40, 'cost_per_mwh': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

