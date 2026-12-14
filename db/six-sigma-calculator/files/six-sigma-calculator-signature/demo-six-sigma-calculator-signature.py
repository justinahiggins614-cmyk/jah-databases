"""Demo program for the Six Sigma Calculator Database (six-sigma-calculator-signature).
Run: python3 demo-six-sigma-calculator-signature.py
The calculator computes from the numbers given.
"""
# six-sigma-calculator-signature record 1: What A Six Sigma Calculator Is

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
    d = inp.get("defects")
    o = inp.get("opportunities")
    if not _is_whole(d) or d < 0 or d > 1000000:
        return {"error": "The defects must be a whole number from zero to one million."}
    if not _is_whole(o) or o < 1 or o > 1000000:
        return {"error": "The opportunities must be a whole number from one to one million."}
    d = int(d)
    o = int(o)
    if d > o:
        return {"error": "The defects cannot be more than the opportunities."}
    dpmo = _r5(d / o * 1000000)
    if dpmo == 0:
        return {"error": "A process with no defects has no finite sigma level."}
    if dpmo > 500000:
        return {"error": "The defects per million must be no more than five hundred thousand for a sigma level."}
    sigma = _r5(0.8406 + math.sqrt(29.37 - 2.221 * math.log(dpmo)))
    return {"defects": d, "opportunities": o,
            "dpmo": dpmo, "sigma_level": sigma,
            "yield_percent": _r5(100 - dpmo / 10000)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('defects'))} defects in {_fmt(inp.get('opportunities'))} opportunities")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The defects per million are {_fmt(inp.get('defects'))} divided by "
            f"{_fmt(inp.get('opportunities'))}, times one million, which is {_fmt(res['dpmo'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The defects per million are {_fmt(inp.get('defects'))} divided by {_fmt(inp.get('opportunities'))}, times one million, which is {_fmt(res['dpmo'])}.",
            f"The sigma level is a little over eight tenths plus the square root of twenty-nine and thirty-seven hundredths minus two and two hundred twenty-one thousandths times the natural logarithm of {_fmt(res['dpmo'])}, which is {_fmt(res['sigma_level'])}.",
            f"The yield is one hundred minus {_fmt(res['dpmo'])} over ten thousand, which is {_fmt(res['yield_percent'])} percent."]

def alt_line(inp, res):
    return ("Work the shares the other way, by adding the yield to the defects per million "
            "over ten thousand, and the sum agrees with one hundred.")

def alt_agrees(inp, res):
    return abs(res["yield_percent"] + res["dpmo"] / 10000 - 100) < 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"defects per million {_fmt(res['dpmo'])}",
            f"sigma level {_fmt(res['sigma_level'])}",
            f"yield {_fmt(res['yield_percent'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(1, 500001)
        o = 1000000
        res = calc_compute({"defects": d, "opportunities": o})
        if "error" not in res and res["sigma_level"] > 4:
            over += 1
    return f"100 seeded sigmas: {over} with a sigma level over four and {100 - over} at or under it."

inputs = {'defects': 34, 'opportunities': 10000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

