"""Demo program for the Cost Accounting Calculator Database (cost-accounting-calculator-signature).
Run: python3 demo-cost-accounting-calculator-signature.py
The calculator computes from the numbers given.
"""
# cost-accounting-calculator-signature record 1: What A Cost Accounting Calculator Is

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
    total_cost = inp.get("total_cost")
    if not _is_num(total_cost) or total_cost < 0.01 or total_cost > 100000000:
        return {"error": "The total cost must be a number from one hundredth to one hundred million."}
    units_produced = inp.get("units_produced")
    if not _is_whole(units_produced) or units_produced < 1 or units_produced > 1000000:
        return {"error": "The units produced must be a whole number from one to one million."}
    overhead = inp.get("overhead")
    if not _is_num(overhead) or overhead < 0 or overhead > 100000000:
        return {"error": "The overhead must be a number from zero to one hundred million."}
    unit_cost = _r5(total_cost / units_produced)
    overhead_per_unit = _r5(overhead / units_produced)
    direct_cost_per_unit = _r5((total_cost - overhead) / units_produced)
    overhead_share_pct = _r5(overhead / total_cost * 100)
    return {"total_cost": total_cost, "units_produced": int(units_produced), "overhead": overhead, "unit_cost": unit_cost, "overhead_per_unit": overhead_per_unit, "direct_cost_per_unit": direct_cost_per_unit, "overhead_share_pct": overhead_share_pct}
def _inputs_phrase(inp):
    return f"a run with a total cost of {_fmt(inp.get('total_cost'))} over {_fmt(inp.get('units_produced'))} units and overhead of {_fmt(inp.get('overhead'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The unit cost is {_fmt(inp.get('total_cost'))} over {_fmt(inp.get('units_produced'))}, which is {_fmt(res['unit_cost'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The unit cost is {_fmt(inp.get('total_cost'))} over {_fmt(inp.get('units_produced'))}, which is {_fmt(res['unit_cost'])}." , f"The overhead per unit is {_fmt(inp.get('overhead'))} over {_fmt(inp.get('units_produced'))}, which is {_fmt(res['overhead_per_unit'])}." , f"The direct cost per unit is {_fmt(inp.get('total_cost'))} minus {_fmt(inp.get('overhead'))}, over {_fmt(inp.get('units_produced'))}, which is {_fmt(res['direct_cost_per_unit'])}." ]
def alt_line(inp, res):
    return f"Check the unit cost the other way: the direct cost per unit plus the overhead per unit is {_fmt(_r5(res['direct_cost_per_unit'] + res['overhead_per_unit']))}, which is the unit cost." 
def alt_agrees(inp, res):
    return abs(res["unit_cost"] - _r5(res["direct_cost_per_unit"] + res["overhead_per_unit"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"unit cost {_fmt(res['unit_cost'])}", f"overhead per unit {_fmt(res['overhead_per_unit'])}", f"direct cost per unit {_fmt(res['direct_cost_per_unit'])}", f"overhead share {_fmt(res['overhead_share_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'total_cost': 10000, 'units_produced': 1000, 'overhead': 2000}
        inp2['total_cost'] = rng.randrange(1, 10000000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['unit_cost'] > 10.0:
            over += 1
    return f'100 seeded cost accounting calculators: {over} above the textbook unit cost and {100 - over} at or under it.'

inputs = {'total_cost': 10000, 'units_produced': 1000, 'overhead': 2000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

