"""Demo program for the Artificial Cell Modeling Calculator Database (artificial-cell-modeling-calculator-signature).
Run: python3 demo-artificial-cell-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# artificial-cell-modeling-calculator-signature record 1: What An Artificial Cell Modeling Calculator Is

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
    vesicles = inp.get("vesicles")
    membranes = inp.get("membranes")
    reactions = inp.get("reactions")
    yields = inp.get("yields")
    if not _is_whole(vesicles) or vesicles < 2 or vesicles > 10000:
        return {"error": "The vesicle count must be a whole number from two to ten thousand."}
    if not _is_whole(membranes) or membranes < 2 or membranes > 10000:
        return {"error": "The membrane count must be a whole number from two to ten thousand."}
    if not _is_whole(reactions) or reactions < 2 or reactions > 100000:
        return {"error": "The reaction count must be a whole number from two to one hundred thousand."}
    if not _is_whole(yields) or yields < 0 or yields > 10000:
        return {"error": "The yield count must be a whole number from zero to ten thousand."}
    reactions_per_vesicle = _r5(inp.get("reactions") / inp.get("vesicles") if inp.get("vesicles") > 0 else 0)
    membranes_per_vesicle = _r5(inp.get("membranes") / inp.get("vesicles") if inp.get("vesicles") > 0 else 0)
    yield_rate = _r5(inp.get("yields") / inp.get("reactions") * 100 if inp.get("reactions") > 0 else 0)
    total_work = _r5(inp.get("reactions") + inp.get("membranes"))
    return {"vesicles": vesicles, "membranes": membranes, "reactions": reactions, "yields": yields, "reactions_per_vesicle": reactions_per_vesicle, "membranes_per_vesicle": membranes_per_vesicle, "yield_rate": yield_rate, "total_work": total_work}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('vesicles'))}, {_fmt(inp.get('membranes'))}, {_fmt(inp.get('reactions'))}, and {_fmt(inp.get('yields'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The reactions per vesicle is {_fmt(res['reactions_per_vesicle'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The reactions per vesicle are the reactions over the vesicles, which is {_fmt(res['reactions_per_vesicle'])}." , f"The membranes per vesicle are the membranes over the vesicles, which is {_fmt(res['membranes_per_vesicle'])}." , f"The yield rate is the yields over the reactions, times one hundred, which is {_fmt(res['yield_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the reactions per vesicle times the vesicles gives {_fmt(_r5(res['reactions_per_vesicle'] * (inp.get('vesicles'))))} which is the reaction count." 
def alt_agrees(inp, res):
    return abs(_r5(res['reactions_per_vesicle'] * (inp.get('vesicles'))) - (inp.get('reactions'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"reactions per vesicle {_fmt(res['reactions_per_vesicle'])}", f"membranes per vesicle {_fmt(res['membranes_per_vesicle'])}", f"yield rate {_fmt(res['yield_rate'])}", f"total work {_fmt(res['total_work'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'vesicles': rng.randrange(2, 10001), 'membranes': rng.randrange(2, 10001), 'reactions': rng.randrange(2, 100001), 'yields': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["reactions_per_vesicle"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a reactions per vesicle above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'vesicles': 20, 'membranes': 40, 'reactions': 200, 'yields': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

