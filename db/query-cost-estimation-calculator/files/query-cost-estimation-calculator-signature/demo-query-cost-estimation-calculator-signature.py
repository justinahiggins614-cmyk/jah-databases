"""Demo program for the Query Cost Estimation Calculator Database (query-cost-estimation-calculator-signature).
Run: python3 demo-query-cost-estimation-calculator-signature.py
The calculator computes from the numbers given.
"""
# query-cost-estimation-calculator-signature record 1: What A Query Cost Estimation Calculator Is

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
    rows = inp.get("rows")
    selectivity_pct = inp.get("selectivity_pct")
    cost_per_row = inp.get("cost_per_row")
    indexes_used = inp.get("indexes_used")
    if not _is_whole(rows) or rows < 1 or rows > 100000000:
        return {"error": "The rows must be a whole number from one to one hundred million."}
    if not _is_num(selectivity_pct) or selectivity_pct < 0 or selectivity_pct > 100:
        return {"error": "The selectivity must be a number from zero to one hundred."}
    if not _is_num(cost_per_row) or cost_per_row < 0.01 or cost_per_row > 1000:
        return {"error": "The cost per row must be a number greater than zero and no more than one thousand."}
    if not _is_whole(indexes_used) or indexes_used < 0 or indexes_used > 100:
        return {"error": "The indexes used must be a whole number from zero to one hundred."}
    scanned_rows = _r5(rows * selectivity_pct / 100)
    total_cost = _r5(scanned_rows * cost_per_row)
    cost_with_index = _r5(total_cost / (indexes_used + 1))
    rows_per_index = _r5(scanned_rows / (indexes_used + 1))
    return {"rows": int(rows), "selectivity_pct": selectivity_pct, "cost_per_row": cost_per_row, "indexes_used": int(indexes_used), "scanned_rows": scanned_rows, "total_cost": total_cost, "cost_with_index": cost_with_index, "rows_per_index": rows_per_index}
def _inputs_phrase(inp):
    return f"a query over {_fmt(inp.get('rows'))} rows with selectivity {_fmt(inp.get('selectivity_pct'))} at {_fmt(inp.get('cost_per_row'))} cost per row using {_fmt(inp.get('indexes_used'))} indexes" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The scanned rows are {_fmt(inp.get('rows'))} times {_fmt(inp.get('selectivity_pct'))} over one hundred, which is {_fmt(res['scanned_rows'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The scanned rows is the rows times the selectivity over one hundred, which is {_fmt(res['scanned_rows'])}." , f"The total cost is the scanned rows times the cost per row, which is {_fmt(res['total_cost'])}." , f"The cost with index is the total cost over the indexes plus one, which is {_fmt(res['cost_with_index'])}." ]
def alt_line(inp, res):
    return f"Check the cost the other way: the total cost over the indexes plus one is {_fmt(_r5(res['total_cost'] / (res['indexes_used'] + 1)))}, which is the cost with index." 
def alt_agrees(inp, res):
    return abs(_r5(res["total_cost"] / (res["indexes_used"] + 1)) - res["cost_with_index"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"scanned rows {_fmt(res['scanned_rows'])}", f"total cost {_fmt(res['total_cost'])}", f"cost with index {_fmt(res['cost_with_index'])}", f"rows per index {_fmt(res['rows_per_index'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "rows": rng.randrange(1, 100000001),
        "selectivity_pct": rng.randrange(0, 10001) / 100.0,
        "cost_per_row": rng.randrange(1, 100001) / 100.0,
        "indexes_used": rng.randrange(0, 101),
        }
        res = calc_compute(inp)
        if "error" not in res and res["scanned_rows"] > 10000:
            over += 1
    return f'100 seeded query cost estimation calculators: {over} with scanned rows over ten thousand and {100 - over} at or under it.'

inputs = {'rows': 1000000, 'selectivity_pct': 5, 'cost_per_row': 0.5, 'indexes_used': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

