"""Demo program for the Odds Ratio Calculator Database (odds-ratio-calculator-signature).
Run: python3 demo-odds-ratio-calculator-signature.py
The calculator computes from the numbers given.
"""
# odds-ratio-calculator-signature record 1: What A Odds Ratio Calculator Is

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
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    a = inp.get("a")
    b = inp.get("b")
    c = inp.get("c")
    d = inp.get("d")
    if not _is_whole(a) or a < 0 or a > 1000000:
        return {"error": "The exposed cases must be a whole number from zero to one million."}
    if not _is_whole(b) or b < 1 or b > 1000000:
        return {"error": "The exposed non-cases must be a whole number from one to one million."}
    if not _is_whole(c) or c < 1 or c > 1000000:
        return {"error": "The unexposed cases must be a whole number from one to one million."}
    if not _is_whole(d) or d < 0 or d > 1000000:
        return {"error": "The unexposed non-cases must be a whole number from zero to one million."}
    oe = _r5(a / b)
    ou = _r5(c / d) if d > 0 else 0
    orr = _r5((a * d) / (b * c))
    lo = _r5(math.log(orr)) if orr > 0 else 0
    return {"a": int(a), "b": int(b), "c": int(c), "d": int(d),
            "odds_exposed": oe, "odds_unexposed": ou,
            "odds_ratio": orr, "log_odds_ratio": lo}
def _inputs_phrase(inp):
    return f"a table of {_fmt(inp.get('a'))}, {_fmt(inp.get('b'))}, {_fmt(inp.get('c'))}, and {_fmt(inp.get('d'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The odds among the exposed are {_fmt(inp.get('a'))} over {_fmt(inp.get('b'))}, which is {_fmt(res['odds_exposed'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The odds among the exposed are {_fmt(inp.get('a'))} over {_fmt(inp.get('b'))}, which is {_fmt(res['odds_exposed'])}." , f"The odds among the unexposed are {_fmt(inp.get('c'))} over {_fmt(inp.get('d'))}, which is {_fmt(res['odds_unexposed'])}." , f"The odds ratio is {_fmt(inp.get('a'))} times {_fmt(inp.get('d'))} over {_fmt(inp.get('b'))} times {_fmt(inp.get('c'))}, which is {_fmt(res['odds_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the ratio the other way: the odds among the exposed over the odds among the unexposed is {_fmt(_r5(res['odds_exposed'] / res['odds_unexposed']))}, near the odds ratio." 
def alt_agrees(inp, res):
    return abs(res["odds_exposed"] / res["odds_unexposed"] - res["odds_ratio"]) <= 0.001 if res["odds_unexposed"] > 0 else res["odds_ratio"] == 0
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"odds among the exposed {_fmt(res['odds_exposed'])}", f"odds among the unexposed {_fmt(res['odds_unexposed'])}", f"odds ratio {_fmt(res['odds_ratio'])}", f"log odds ratio {_fmt(res['log_odds_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 1000001)
        b = rng.randrange(1, 1000001)
        c = rng.randrange(1, 1000001)
        d = rng.randrange(0, 1000001)
        if (a * d) / (b * c) > 2:
            over += 1
    return f'100 seeded tables: {over} with an odds ratio over two and {100 - over} at or under it.'

inputs = {'a': 40, 'b': 60, 'c': 20, 'd': 80}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

