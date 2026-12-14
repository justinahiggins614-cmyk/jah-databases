"""Demo program for the Actuarial Mathematics Calculator Database (actuarial-mathematics-calculator-signature).
Run: python3 demo-actuarial-mathematics-calculator-signature.py
The calculator computes from the numbers given.
"""
# actuarial-mathematics-calculator-signature record 1: What An Actuarial Mathematics Calculator Is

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
    lives = inp.get("lives")
    if not _is_whole(lives) or lives < 100 or lives > 1000000:
        return {"error": "The lives must be a whole number from one hundred to one million."}
    deaths = inp.get("deaths")
    if not _is_whole(deaths) or deaths < 0 or deaths > 100000:
        return {"error": "The deaths must be a whole number from zero to one hundred thousand."}
    years = inp.get("years")
    if not _is_whole(years) or years < 1 or years > 100:
        return {"error": "The years must be a whole number from one to one hundred."}
    if deaths > lives:
        return {"error": "The deaths must not exceed the lives."}
    mort = _r5(deaths / lives)
    mp = _r5(mort * 100)
    sur = _r5(lives - deaths)
    am = _r5(mort / years)
    return {"lives": int(lives), "deaths": int(deaths), "years": int(years), "mortality": mort, "mortality_pct": mp, "survivors": sur, "annual_mortality": am}
def _inputs_phrase(inp):
    return f"a group of {_fmt(inp.get('lives'))} lives with {_fmt(inp.get('deaths'))} deaths over {_fmt(inp.get('years'))} years" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The mortality is {_fmt(inp.get('deaths'))} over {_fmt(inp.get('lives'))}, which is {_fmt(res['mortality'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The mortality is {_fmt(inp.get('deaths'))} over {_fmt(inp.get('lives'))}, which is {_fmt(res['mortality'])}." , f"The mortality percent is the mortality times one hundred, which is {_fmt(res['mortality_pct'])}." , f"The survivors are {_fmt(inp.get('lives'))} minus {_fmt(inp.get('deaths'))}, which is {_fmt(res['survivors'])}." ]
def alt_line(inp, res):
    return f"Check the lives the other way: the survivors plus the deaths are {_fmt(_r5(res['survivors'] + res['deaths']))}, which is the lives." 
def alt_agrees(inp, res):
    return abs((res["survivors"] + res["deaths"]) - res["lives"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mortality {_fmt(res['mortality'])}", f"mortality percent {_fmt(res['mortality_pct'])}", f"survivors {_fmt(res['survivors'])}", f"annual mortality {_fmt(res['annual_mortality'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        l = rng.randrange(100, 1000001)
        d = rng.randrange(0, min(l, 100000) + 1)
        if d / l > 0.01:
            over += 1
    return f'100 seeded groups: {over} with mortality over one percent and {100 - over} at or under one percent.'

inputs = {'lives': 10000, 'deaths': 120, 'years': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

