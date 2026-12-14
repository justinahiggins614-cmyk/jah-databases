"""Demo program for the Drug Manufacturing Yield Calculator Database (drug-manufacturing-yield-calculator-signature).
Run: python3 demo-drug-manufacturing-yield-calculator-signature.py
The calculator computes from the numbers given.
"""
# drug-manufacturing-yield-calculator-signature record 1: What A Drug Manufacturing Yield Calculator Is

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
    theo = inp.get("theoretical_kg")
    actual = inp.get("actual_kg")
    cost = inp.get("cost")
    if not _is_num(theo) or theo <= 0 or theo > 10000:
        return {"error": "The theoretical yield must be a number greater than zero and no more than ten thousand."}
    if not _is_num(actual) or actual <= 0 or actual > theo:
        return {"error": "The actual yield must be a number greater than zero and no more than the theoretical yield."}
    if not _is_num(cost) or cost <= 0 or cost > 1000000:
        return {"error": "The batch cost must be a number greater than zero and no more than one million."}
    yld = _r5(actual / theo * 100)
    loss = _r5(theo - actual)
    per_kg = _r5(cost / actual)
    per_theo = _r5(cost / theo)
    return {"theoretical_kg": theo, "actual_kg": actual, "cost": cost,
            "yield_pct": yld, "loss_kg": loss, "cost_per_kg": per_kg,
            "cost_per_theoretical_kg": per_theo}
def _inputs_phrase(inp):
    return f"a batch with a theoretical yield of {_fmt(inp.get('theoretical_kg'))} kilograms and an actual yield of {_fmt(inp.get('actual_kg'))} kilograms" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The yield is {_fmt(inp.get('actual_kg'))} over {_fmt(inp.get('theoretical_kg'))} times one hundred, which is {_fmt(res['yield_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The yield is {_fmt(inp.get('actual_kg'))} over {_fmt(inp.get('theoretical_kg'))} times one hundred, which is {_fmt(res['yield_pct'])}." , f"The loss is {_fmt(inp.get('theoretical_kg'))} minus {_fmt(inp.get('actual_kg'))}, which is {_fmt(res['loss_kg'])}." , f"The cost per kilogram is {_fmt(inp.get('cost'))} over {_fmt(inp.get('actual_kg'))}, which is {_fmt(res['cost_per_kg'])}." ]
def alt_line(inp, res):
    return f"Check the yield the other way: the yield times the theoretical yield over one hundred is {_fmt(_r5(res['yield_pct'] * res['theoretical_kg'] / 100))}, which is the actual yield." 
def alt_agrees(inp, res):
    return abs(res["yield_pct"] * res["theoretical_kg"] / 100 - res["actual_kg"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"yield {_fmt(res['yield_pct'])}", f"loss {_fmt(res['loss_kg'])}", f"cost per kilogram {_fmt(res['cost_per_kg'])}", f"cost per theoretical kilogram {_fmt(res['cost_per_theoretical_kg'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = rng.randrange(1, 10001)
        a = rng.randrange(1, t * 10 + 1) / 10
        if a / t * 100 > 90:
            over += 1
    return f'100 seeded batches: {over} with a yield over ninety percent and {100 - over} at or under it.'

inputs = {'theoretical_kg': 100, 'actual_kg': 85, 'cost': 8500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

