"""Demo program for the Mathematical Conjecture Generator Database (mathematical-conjecture-generator-signature).
Run: python3 demo-mathematical-conjecture-generator-signature.py
The calculator computes from the numbers given.
"""
# mathematical-conjecture-generator-signature record 1: What A Mathematical Conjecture Generator Is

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
    patterns = inp.get("patterns")
    conjectures = inp.get("conjectures")
    tested = inp.get("tested")
    confirmed = inp.get("confirmed")
    if not _is_whole(patterns) or patterns < 1 or patterns > 10000:
        return {"error": "The pattern count must be a whole number from one to ten thousand."}
    if not _is_whole(conjectures) or conjectures < 0 or conjectures > 100000:
        return {"error": "The conjecture count must be a whole number from zero to one hundred thousand."}
    if not _is_whole(tested) or tested < 0 or tested > 100000:
        return {"error": "The tested count must be a whole number from zero to one hundred thousand."}
    if not _is_whole(confirmed) or confirmed < 0 or confirmed > 100000:
        return {"error": "The confirmed count must be a whole number from zero to one hundred thousand."}
    conjectures_per_pattern = _r5(inp.get("conjectures") / inp.get("patterns") if inp.get("patterns") > 0 else 0)
    test_rate = _r5(inp.get("tested") / inp.get("conjectures") * 100 if inp.get("conjectures") > 0 else 0)
    confirm_rate = _r5(inp.get("confirmed") / inp.get("tested") * 100 if inp.get("tested") > 0 else 0)
    total_generated = _r5(inp.get("patterns") + inp.get("conjectures"))
    return {"patterns": patterns, "conjectures": conjectures, "tested": tested, "confirmed": confirmed, "conjectures_per_pattern": conjectures_per_pattern, "test_rate": test_rate, "confirm_rate": confirm_rate, "total_generated": total_generated}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('patterns'))}, {_fmt(inp.get('conjectures'))}, {_fmt(inp.get('tested'))}, and {_fmt(inp.get('confirmed'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The conjectures per pattern is {_fmt(res['conjectures_per_pattern'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The conjectures per pattern are the conjectures over the patterns, which is {_fmt(res['conjectures_per_pattern'])}." , f"The test rate is the tested over the conjectures, times one hundred, which is {_fmt(res['test_rate'])}." , f"The confirm rate is the confirmed over the tested, times one hundred, which is {_fmt(res['confirm_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the conjectures per pattern times the patterns gives {_fmt(_r5(res['conjectures_per_pattern'] * (inp.get('patterns'))))} which is the conjecture count." 
def alt_agrees(inp, res):
    return abs(_r5(res['conjectures_per_pattern'] * (inp.get('patterns'))) - (inp.get('conjectures'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"conjectures per pattern {_fmt(res['conjectures_per_pattern'])}", f"test rate {_fmt(res['test_rate'])}", f"confirm rate {_fmt(res['confirm_rate'])}", f"total generated {_fmt(res['total_generated'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'patterns': rng.randrange(1, 10001), 'conjectures': rng.randrange(0, 100001), 'tested': rng.randrange(0, 100001), 'confirmed': rng.randrange(0, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["conjectures_per_pattern"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a conjectures per pattern above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'patterns': 10, 'conjectures': 100, 'tested': 80, 'confirmed': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

