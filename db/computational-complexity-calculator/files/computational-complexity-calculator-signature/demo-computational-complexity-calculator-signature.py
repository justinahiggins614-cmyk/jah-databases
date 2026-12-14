"""Demo program for the Computational Complexity Calculator Database (computational-complexity-calculator-signature).
Run: python3 demo-computational-complexity-calculator-signature.py
The calculator computes from the numbers given.
"""
# computational-complexity-calculator-signature record 1: What A Computational Complexity Calculator Is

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

def _binent(p1):
    # Binary entropy in bits of a chance p1 (and its complement).
    t = 0.0
    for p in (p1, 1.0 - p1):
        if p > 0:
            t -= p * math.log2(p)
    return t

def _entropy_list(ps, base):
    tot = 0.0
    lb = math.log(base)
    for p in ps:
        if p > 0:
            tot -= p * math.log(p) / lb
    return tot

def _runs_of(text):
    # Count maximal runs of identical characters, by code point.
    chars = list(text)
    if not chars:
        return 0
    runs = 1
    for i in range(1, len(chars)):
        if chars[i] != chars[i - 1]:
            runs += 1
    return runs

def calc_compute(inp):
    n = inp.get("size")
    e = inp.get("exponent")
    c = inp.get("constant")
    if not _is_whole(n) or n < 0 or n > 1000:
        return {"error": "The size must be a whole number from zero to one thousand."}
    if not _is_whole(e) or e < 1 or e > 3:
        return {"error": "The exponent must be a whole number from one to three."}
    if not _is_num(c) or c < 0:
        return {"error": "The constant must be a number that is not negative."}
    steps = _r5(c * (int(n) ** int(e)))
    return {"size": int(n), "exponent": int(e), "constant": c,
            "steps": steps, "doubling": 2 ** int(e), "memory": int(n)}

def _inputs_phrase(inp):
    return (f"size {_fmt(inp.get('size'))}, exponent {_fmt(inp.get('exponent'))}, "
            f"constant {_fmt(inp.get('constant'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"{_fmt(inp.get('constant'))} times {_fmt(inp.get('size'))} to the power of "
            f"{_fmt(inp.get('exponent'))} is {_fmt(res['steps'])} steps.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    n = inp.get("size")
    e = inp.get("exponent")
    c = inp.get("constant")
    return [f"{_fmt(n)} to the power of {_fmt(e)} is {_fmt(n ** e)}.",
            f"Times the constant {_fmt(c)}, that is {_fmt(res['steps'])} steps.",
            f"Doubling the size multiplies the steps by two to the power of {_fmt(e)}, which is {_fmt(res['doubling'])}."]

def alt_line(inp, res):
    n = inp.get("size")
    e = inp.get("exponent")
    c = inp.get("constant")
    return (f"Double the size: {_fmt(2 * n)} to the power of {_fmt(e)} times {_fmt(c)} "
            f"is {_fmt(_r5(c * ((2 * n) ** e)))}, which is {_fmt(res['doubling'])} times the steps.")

def alt_agrees(inp, res):
    n = inp.get("size")
    e = inp.get("exponent")
    c = inp.get("constant")
    return abs(_r5(c * ((2 * n) ** e)) - res["doubling"] * res["steps"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"steps {_fmt(res['steps'])}",
            f"doubling ratio {_fmt(res['doubling'])}",
            f"memory {_fmt(res['memory'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 101)
        e = rng.randrange(1, 4)
        c = rng.randrange(0, 21) / 10.0
        res = calc_compute({"size": n, "exponent": e, "constant": c})
        if "error" not in res and res["steps"] > 1000:
            over += 1
    return f"100 seeded complexity cases: {over} take over 1000 steps and {100 - over} take 1000 steps or fewer."

inputs = {'size': 10, 'exponent': 2, 'constant': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

