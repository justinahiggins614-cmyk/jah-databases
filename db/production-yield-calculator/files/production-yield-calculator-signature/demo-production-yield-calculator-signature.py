"""Demo program for the Production Yield Calculator Database (production-yield-calculator-signature).
Run: python3 demo-production-yield-calculator-signature.py
The calculator computes from the numbers given.
"""
# production-yield-calculator-signature record 1: What A Production Yield Calculator Is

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
    s = inp.get("started")
    g = inp.get("good")
    if not _is_whole(s) or s < 1 or s > 1000000:
        return {"error": "The units started must be a whole number from one to one million."}
    if not _is_whole(g) or g < 0 or g > 1000000:
        return {"error": "The good units must be a whole number from zero to one million."}
    s = int(s)
    g = int(g)
    if g > s:
        return {"error": "The good units cannot be more than the units started."}
    defects = s - g
    return {"started": s, "good": g,
            "yield_percent": _r5(g / s * 100),
            "defects": defects,
            "defect_rate": _r5(defects / s * 100)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('started'))} units started with {_fmt(inp.get('good'))} good")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The yield is {_fmt(inp.get('good'))} good units divided by {_fmt(inp.get('started'))} "
            f"started, times one hundred, which is {_fmt(res['yield_percent'])} percent.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The yield is {_fmt(inp.get('good'))} good units divided by {_fmt(inp.get('started'))} started, times one hundred, which is {_fmt(res['yield_percent'])} percent.",
            f"The defects are {_fmt(inp.get('started'))} minus {_fmt(inp.get('good'))}, which is {_fmt(res['defects'])}.",
            f"The defect rate is {_fmt(res['defects'])} divided by {_fmt(inp.get('started'))}, times one hundred, which is {_fmt(res['defect_rate'])} percent."]

def alt_line(inp, res):
    return ("Work the shares the other way, by adding the yield to the defect rate, "
            "and the sum agrees with one hundred.")

def alt_agrees(inp, res):
    return abs(res["yield_percent"] + res["defect_rate"] - 100) < 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"yield {_fmt(res['yield_percent'])}",
            f"defects {_fmt(res['defects'])}",
            f"defect rate {_fmt(res['defect_rate'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 1000001)
        g = rng.randrange(0, s + 1)
        res = calc_compute({"started": s, "good": g})
        if "error" not in res and res["yield_percent"] > 95:
            over += 1
    return f"100 seeded runs: {over} with a yield over ninety-five and {100 - over} at or under it."

inputs = {'started': 1000, 'good': 980}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

