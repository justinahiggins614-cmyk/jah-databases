"""Demo program for the Food Nutrient Retention Calculator Database (food-nutrient-retention-calculator-signature).
Run: python3 demo-food-nutrient-retention-calculator-signature.py
The calculator computes from the numbers given.
"""
# food-nutrient-retention-calculator-signature record 1: What A Food Nutrient Retention Calculator Is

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
    raw = inp.get("raw_mg")
    cooked = inp.get("cooked_mg")
    servings = inp.get("servings")
    mins = inp.get("cooking_min")
    if not _is_num(raw) or raw < 0 or raw > 10000:
        return {"error": "The raw nutrient must be a number from zero to ten thousand."}
    if not _is_num(cooked) or cooked < 0 or cooked > 10000:
        return {"error": "The cooked nutrient must be a number from zero to ten thousand."}
    if not _is_whole(servings) or servings < 1 or servings > 100:
        return {"error": "The servings must be a whole number from one to one hundred."}
    if not _is_num(mins) or mins < 0 or mins > 600:
        return {"error": "The cooking time must be a number from zero to six hundred."}
    if raw <= 0:
        return {"error": "The raw nutrient must be greater than zero."}
    if cooked > raw:
        return {"error": "The cooked nutrient must not be above the raw nutrient."}
    retention = _r5(cooked / raw * 100)
    loss = _r5(100 - retention)
    loss_mg = _r5(raw - cooked)
    per_serving = _r5(cooked / servings)
    return {"raw_mg": raw, "cooked_mg": cooked, "servings": int(servings),
            "cooking_min": mins, "retention_pct": retention, "loss_pct": loss,
            "loss_mg": loss_mg, "per_serving_mg": per_serving}
def _inputs_phrase(inp):
    return f"{_fmt(inp.get('raw_mg'))} milligrams raw and {_fmt(inp.get('cooked_mg'))} cooked over {_fmt(inp.get('servings'))} servings after {_fmt(inp.get('cooking_min'))} minutes" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The retention is the cooked over the raw times one hundred, which is {_fmt(res['retention_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The retention is {_fmt(inp.get('cooked_mg'))} over {_fmt(inp.get('raw_mg'))} times one hundred, which is {_fmt(res['retention_pct'])}." , f"The loss is one hundred minus {_fmt(res['retention_pct'])}, which is {_fmt(res['loss_pct'])}." , f"The loss in milligrams is {_fmt(inp.get('raw_mg'))} minus {_fmt(inp.get('cooked_mg'))}, which is {_fmt(res['loss_mg'])}." ]
def alt_line(inp, res):
    return f"Check the serving the other way: the cooked over the servings is {_fmt(_r5(res['cooked_mg'] / res['servings']))}, which is the serving." 
def alt_agrees(inp, res):
    return abs(res["per_serving_mg"] - res["cooked_mg"] / res["servings"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"retention {_fmt(res['retention_pct'])}", f"loss {_fmt(res['loss_pct'])}", f"loss in milligrams {_fmt(res['loss_mg'])}", f"per serving {_fmt(res['per_serving_mg'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        raw = rng.randrange(1, 100001) / 10
        cooked = raw * rng.randrange(0, 101) / 100
        if cooked / raw * 100 > 70:
            over += 1
    return f'100 seeded dishes: {over} with a retention over seventy and {100 - over} at or under it.'

inputs = {'raw_mg': 100, 'cooked_mg': 75, 'servings': 4, 'cooking_min': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

