"""Demo program for the Differential Privacy Calculator Database (differential-privacy-calculator-signature).
Run: python3 demo-differential-privacy-calculator-signature.py
The calculator computes from the numbers given.
"""
# differential-privacy-calculator-signature record 1: What A Differential Privacy Calculator Is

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
    # values raise honestly instead of flooring infinity.
    # NOTE: floor(x*100000+0.5) is NOT Math.round once x*100000 reaches
    # 2**52: the scaled value is then an exact integer, and adding 0.5
    # rounds it up by ties-to-even, so Python would overshoot JS by one
    # unit in the last place (caught by the wave-106 probe on a difficulty
    # of 2**55 hashes). Compare the fraction instead.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    m = float(v) * 100000
    fl = math.floor(m)
    r = (fl if (m - fl) < 0.5 else math.ceil(m)) / 100000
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
    eps = inp.get("epsilon")
    sens = inp.get("sensitivity")
    q = inp.get("queries")
    if not _is_num(eps) or eps < 0.01 or eps > 10:
        return {"error": "The privacy budget must be a number from one hundredth to ten."}
    if not _is_num(sens) or sens < 0.01 or sens > 100:
        return {"error": "The sensitivity must be a number from one hundredth to one hundred."}
    if not _is_whole(q) or q < 1 or q > 1000:
        return {"error": "The number of queries must be a whole number from one to one thousand."}
    scale = _r5(sens / eps)
    total = _r5(q * eps)
    std = _r5(scale * math.sqrt(2))
    return {"epsilon": eps, "sensitivity": sens, "queries": int(q),
            "noise_scale": scale, "total_epsilon": total,
            "per_query_epsilon": _r5(eps), "noise_std": std}

def _inputs_phrase(inp):
    return (f"a privacy budget of {_fmt(inp.get('epsilon'))} with sensitivity {_fmt(inp.get('sensitivity'))} "
            f"and {_fmt(inp.get('queries'))} queries")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The noise scale is the sensitivity {_fmt(inp.get('sensitivity'))} divided by the privacy "
            f"budget {_fmt(inp.get('epsilon'))}, which is {_fmt(res['noise_scale'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The noise scale is the sensitivity {_fmt(inp.get('sensitivity'))} divided by the privacy budget {_fmt(inp.get('epsilon'))}, which is {_fmt(res['noise_scale'])}.",
            f"The total privacy cost is {_fmt(inp.get('queries'))} queries times the budget {_fmt(inp.get('epsilon'))}, which is {_fmt(res['total_epsilon'])}.",
            f"The noise spread is the scale {_fmt(res['noise_scale'])} times the square root of two, which is {_fmt(res['noise_std'])}."]

def alt_line(inp, res):
    return ("Work the total the other way, by adding the budget once for each query, "
            "and the total privacy cost agrees.")

def alt_agrees(inp, res):
    return abs(res["total_epsilon"] - int(inp.get("queries")) * float(inp.get("epsilon"))) < 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"noise scale {_fmt(res['noise_scale'])}",
            f"total privacy cost {_fmt(res['total_epsilon'])}",
            f"per-query cost {_fmt(res['per_query_epsilon'])}",
            f"noise spread {_fmt(res['noise_std'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        eps = (1 + rng.randrange(1000)) / 100
        sens = (1 + rng.randrange(10000)) / 100
        q = rng.randrange(1, 1001)
        res = calc_compute({"epsilon": eps, "sensitivity": sens, "queries": q})
        if "error" not in res and res["noise_scale"] > 10:
            over += 1
    return f"100 seeded privacies: {over} with a noise scale over ten and {100 - over} at or under it."

inputs = {'epsilon': 0.5, 'sensitivity': 1, 'queries': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

