"""Demo program for the Complex Adaptive Systems Calculator Database (complex-adaptive-systems-calculator-signature).
Run: python3 demo-complex-adaptive-systems-calculator-signature.py
The calculator computes from the numbers given.
"""
# complex-adaptive-systems-calculator-signature record 1: What A Complex Adaptive Systems Calculator Is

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
    n = inp.get("agents")
    I = inp.get("interactions")
    a = inp.get("adaptation")
    if not _is_whole(n) or n < 2 or n > 100:
        return {"error": "The agents must be a whole number from two to one hundred."}
    if not _is_whole(I) or I < 1 or I > 1000:
        return {"error": "The interactions must be a whole number from one to one thousand."}
    if not _is_num(a) or a <= 0 or a > 1:
        return {"error": "The adaptation rate must be a number greater than zero and no more than one."}
    dens = _r5(I / (n * (n - 1) / 2))
    emer = _r5(a * math.log2(n))
    comp = _r5(I / n)
    time = _r5(1 / a)
    return {"agents": int(n), "interactions": int(I), "adaptation": a,
            "density": dens, "emergence": emer,
            "complexity": comp, "adaptation_time": time}
def _inputs_phrase(inp):
    return f"a system of {_fmt(inp.get('agents'))} agents with {_fmt(inp.get('interactions'))} interactions and an adaptation rate of {_fmt(inp.get('adaptation'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The density is {_fmt(inp.get('interactions'))} over {_fmt(_r5(inp.get('agents') * (inp.get('agents') - 1) / 2))} pairs, which is {_fmt(res['density'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The density is {_fmt(inp.get('interactions'))} over {_fmt(_r5(inp.get('agents') * (inp.get('agents') - 1) / 2))} pairs, which is {_fmt(res['density'])}." , f"The emergence is {_fmt(inp.get('adaptation'))} times the log of {_fmt(inp.get('agents'))}, which is {_fmt(res['emergence'])}." , f"The complexity is {_fmt(inp.get('interactions'))} over {_fmt(inp.get('agents'))}, which is {_fmt(res['complexity'])}." ]
def alt_line(inp, res):
    return f"Check the adaptation time the other way: one over the adaptation rate is {_fmt(_r5(1 / res['adaptation']))}, which is the adaptation time." 
def alt_agrees(inp, res):
    return abs(res["adaptation_time"] - 1 / res["adaptation"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"density {_fmt(res['density'])}", f"emergence {_fmt(res['emergence'])}", f"complexity {_fmt(res['complexity'])}", f"adaptation time {_fmt(res['adaptation_time'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(2, 101)
        I = rng.randrange(1, 1001)
        if I / (n * (n - 1) / 2) > 0.5:
            over += 1
    return f'100 seeded systems: {over} with a density over one half and {100 - over} at or under it.'

inputs = {'agents': 10, 'interactions': 30, 'adaptation': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

