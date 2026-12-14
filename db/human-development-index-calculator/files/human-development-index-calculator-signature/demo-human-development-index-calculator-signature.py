"""Demo program for the Human Development Index Calculator Database (human-development-index-calculator-signature).
Run: python3 demo-human-development-index-calculator-signature.py
The calculator computes from the numbers given.
"""
# human-development-index-calculator-signature record 1: What A Human Development Index Calculator Is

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
    life_expectancy = inp.get("life_expectancy")
    mean_schooling = inp.get("mean_schooling")
    gni_per_capita = inp.get("gni_per_capita")
    if not _is_num(life_expectancy) or life_expectancy < 20 or life_expectancy > 85:
        return {"error": "The life span must be a number from twenty to eighty-five."}
    if not _is_num(mean_schooling) or mean_schooling < 0 or mean_schooling > 15:
        return {"error": "The schooling must be a number from zero to fifteen."}
    if not _is_whole(gni_per_capita) or gni_per_capita < 100 or gni_per_capita > 1000000:
        return {"error": "The income per person must be a whole number from one hundred to one million."}
    health_index = _r5((life_expectancy - 20) / 65)
    education_index = _r5(mean_schooling / 15)
    income_index = _r5((math.log(gni_per_capita) - math.log(100)) / (math.log(75000) - math.log(100)))
    hdi = _r5((health_index * education_index * income_index) ** (1 / 3))
    return {"life_expectancy": life_expectancy, "mean_schooling": mean_schooling, "gni_per_capita": int(gni_per_capita), "health_index": health_index, "education_index": education_index, "income_index": income_index, "hdi": hdi}
def _inputs_phrase(inp):
    return f"a country with a life span of {_fmt(inp.get('life_expectancy'))}, schooling of {_fmt(inp.get('mean_schooling'))}, and income of {_fmt(inp.get('gni_per_capita'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The health index is {_fmt(inp.get('life_expectancy'))} minus twenty over sixty-five, which is {_fmt(res['health_index'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The health is the life span minus twenty over sixty-five, which is {_fmt(res['health_index'])}." , f"The education is the schooling over fifteen, which is {_fmt(res['education_index'])}." , f"The income is the log of the income minus the log of one hundred over the log of seventy-five thousand minus the log of one hundred, which is {_fmt(res['income_index'])}." ]
def alt_line(inp, res):
    return f"Check the index the other way: the cube root of health times education times income is {_fmt(_r5((res['health_index'] * res['education_index'] * res['income_index']) ** (1 / 3)))}, which is the index." 
def alt_agrees(inp, res):
    return abs(_r5((res["health_index"] * res["education_index"] * res["income_index"]) ** (1 / 3)) - res["hdi"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"health {_fmt(res['health_index'])}", f"education {_fmt(res['education_index'])}", f"income {_fmt(res['income_index'])}", f"index {_fmt(res['hdi'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "life_expectancy": rng.randrange(2000, 8501) / 100.0,
        "mean_schooling": rng.randrange(0, 1501) / 100.0,
        "gni_per_capita": rng.randrange(100, 1000001),
        }
        res = calc_compute(inp)
        if "error" not in res and res["hdi"] > 0.7:
            over += 1
    return f'100 seeded human development index calculators: {over} with an index over seven tenths and {100 - over} at or under it.'

inputs = {'life_expectancy': 40, 'mean_schooling': 6, 'gni_per_capita': 15000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

