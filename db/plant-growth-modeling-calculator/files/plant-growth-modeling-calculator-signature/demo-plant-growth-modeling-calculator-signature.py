"""Demo program for the Plant Growth Modeling Calculator Database (plant-growth-modeling-calculator-signature).
Run: python3 demo-plant-growth-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# plant-growth-modeling-calculator-signature record 1: What A Plant Growth Modeling Calculator Is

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
    initial_height_cm = inp.get("initial_height_cm")
    growth_rate_pct = inp.get("growth_rate_pct")
    days = inp.get("days")
    if not _is_num(initial_height_cm) or initial_height_cm < 0.01 or initial_height_cm > 1000:
        return {"error": "The start height must be a number greater than zero and no more than one thousand."}
    if not _is_num(growth_rate_pct) or growth_rate_pct < -10 or growth_rate_pct > 20:
        return {"error": "The growth rate must be a number from minus ten to twenty."}
    if not _is_whole(days) or days < 1 or days > 3650:
        return {"error": "The days must be a whole number from one to three thousand six hundred fifty."}
    final_height = _r5(initial_height_cm * (1 + growth_rate_pct / 100) ** days)
    total_growth = _r5(final_height - initial_height_cm)
    daily_avg_growth = _r5(total_growth / days)
    height_at_half = _r5(initial_height_cm * (1 + growth_rate_pct / 100) ** (days / 2))
    return {"initial_height_cm": initial_height_cm, "growth_rate_pct": growth_rate_pct, "days": int(days), "final_height": final_height, "total_growth": total_growth, "daily_avg_growth": daily_avg_growth, "height_at_half": height_at_half}
def _inputs_phrase(inp):
    return f"a plant of {_fmt(inp.get('initial_height_cm'))} with a growth rate of {_fmt(inp.get('growth_rate_pct'))} over {_fmt(inp.get('days'))} days" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The final height is {_fmt(inp.get('initial_height_cm'))} times one plus {_fmt(inp.get('growth_rate_pct'))} over one hundred to the power of {_fmt(inp.get('days'))}, which is {_fmt(res['final_height'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The final height is the start height times one plus the rate over one hundred to the power of the days, which is {_fmt(res['final_height'])}." , f"The total growth is the final height minus the start height, which is {_fmt(res['total_growth'])}." , f"The daily average is the total growth over the days, which is {_fmt(res['daily_avg_growth'])}." ]
def alt_line(inp, res):
    return f"Check the growth the other way: the final height minus the start height is {_fmt(_r5(res['final_height'] - res['initial_height_cm']))}, which is the total growth." 
def alt_agrees(inp, res):
    return abs(_r5(res["final_height"] - res["initial_height_cm"]) - res["total_growth"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"final height {_fmt(res['final_height'])}", f"total growth {_fmt(res['total_growth'])}", f"daily average {_fmt(res['daily_avg_growth'])}", f"half height {_fmt(res['height_at_half'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "initial_height_cm": rng.randrange(1, 100001) / 100.0,
        "growth_rate_pct": rng.randrange(-1000, 2001) / 100.0,
        "days": rng.randrange(1, 3651),
        }
        res = calc_compute(inp)
        if "error" not in res and res["final_height"] > 100:
            over += 1
    return f'100 seeded plant growth modeling calculators: {over} with a final height over one hundred and {100 - over} at or under it.'

inputs = {'initial_height_cm': 10, 'growth_rate_pct': 5, 'days': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

