"""Demo program for the Fisheries Population Calculator Database (fisheries-population-calculator-signature).
Run: python3 demo-fisheries-population-calculator-signature.py
The calculator computes from the numbers given.
"""
# fisheries-population-calculator-signature record 1: What A Fisheries Population Calculator Is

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
    pop = inp.get("population")
    rate = inp.get("growth_rate")
    catch = inp.get("catch")
    years = inp.get("years")
    if not _is_whole(pop) or pop < 1 or pop > 1000000:
        return {"error": "The population must be a whole number from one to one million."}
    if not _is_num(rate) or rate < 0 or rate > 2:
        return {"error": "The growth rate must be a number from zero to two."}
    if not _is_whole(catch) or catch < 0 or catch > 1000000:
        return {"error": "The catch must be a whole number from zero to one million."}
    if not _is_whole(years) or years < 1 or years > 50:
        return {"error": "The years must be a whole number from one to fifty."}
    nxt = _r5(max(0.0, pop * (1 + rate) - catch))
    proj = _r5(max(0.0, pop * ((1 + rate) ** years) - catch * years))
    growth = _r5(pop * rate)
    net = _r5(nxt - pop)
    return {"population": int(pop), "growth_rate": rate, "catch": int(catch),
            "years": int(years), "next_year": nxt, "projected": proj,
            "annual_growth": growth, "net_change": net}
def _inputs_phrase(inp):
    return f"{_fmt(inp.get('population'))} fish growing at {_fmt(inp.get('growth_rate'))} with a catch of {_fmt(inp.get('catch'))} for {_fmt(inp.get('years'))} years" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The next year is the population times one plus the rate minus the catch, which is {_fmt(res['next_year'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The next year is {_fmt(inp.get('population'))} times one plus {_fmt(inp.get('growth_rate'))} minus {_fmt(inp.get('catch'))}, which is {_fmt(res['next_year'])}." , f"The growth is {_fmt(inp.get('population'))} times {_fmt(inp.get('growth_rate'))}, which is {_fmt(res['annual_growth'])}." , f"The net is {_fmt(res['next_year'])} minus {_fmt(inp.get('population'))}, which is {_fmt(res['net_change'])}." ]
def alt_line(inp, res):
    return f"Check the net the other way: the growth minus the catch is {_fmt(_r5(res['annual_growth'] - inp.get('catch')))}, which is the net change." 
def alt_agrees(inp, res):
    return abs(res["net_change"] - (res["annual_growth"] - inp["catch"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"next year {_fmt(res['next_year'])}", f"projection {_fmt(res['projected'])}", f"annual growth {_fmt(res['annual_growth'])}", f"net change {_fmt(res['net_change'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(1, 1000001)
        r = rng.randrange(0, 201) / 100
        c = rng.randrange(0, 1000001)
        if max(0.0, p * (1 + r) - c) > 100000:
            over += 1
    return f'100 seeded fisheries: {over} with a next year over one hundred thousand and {100 - over} at or under it.'

inputs = {'population': 100000, 'growth_rate': 0.2, 'catch': 10000, 'years': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

