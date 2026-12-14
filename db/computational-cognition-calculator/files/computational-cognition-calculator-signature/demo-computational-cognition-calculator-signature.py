"""Demo program for the Computational Cognition Calculator Database (computational-cognition-calculator-signature).
Run: python3 demo-computational-cognition-calculator-signature.py
The calculator computes from the numbers given.
"""
# computational-cognition-calculator-signature record 1: What A Computational Cognition Calculator Is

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
    M = inp.get("memory")
    b = inp.get("base_time")
    C = inp.get("choices")
    if not _is_whole(M) or M < 1 or M > 100:
        return {"error": "The memory items must be a whole number from one to one hundred."}
    if not _is_num(b) or b <= 0 or b > 1000:
        return {"error": "The base time must be a number greater than zero and no more than one thousand."}
    if not _is_whole(C) or C < 1 or C > 100:
        return {"error": "The choices must be a whole number from one to one hundred."}
    hick = _r5(b * math.log2(C + 1))
    load = _r5(M / C)
    total = _r5(hick * M)
    acc = _r5(1 - 1 / (C + 1))
    return {"memory": int(M), "base_time": b, "choices": int(C),
            "hick_time": hick, "load": load,
            "total_time": total, "accuracy": acc}
def _inputs_phrase(inp):
    return f"a mind holding {_fmt(inp.get('memory'))} items with a base time of {_fmt(inp.get('base_time'))} milliseconds choosing among {_fmt(inp.get('choices'))} choices" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The Hick time is {_fmt(inp.get('base_time'))} times the log of {_fmt(inp.get('choices'))} plus one, which is {_fmt(res['hick_time'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The Hick time is {_fmt(inp.get('base_time'))} times the log of {_fmt(inp.get('choices'))} plus one, which is {_fmt(res['hick_time'])}." , f"The load is {_fmt(inp.get('memory'))} over {_fmt(inp.get('choices'))}, which is {_fmt(res['load'])}." , f"The total time is {_fmt(res['hick_time'])} times {_fmt(inp.get('memory'))}, which is {_fmt(res['total_time'])}." ]
def alt_line(inp, res):
    return f"Check the load the other way: the memory over the choices is {_fmt(_r5(res['memory'] / res['choices']))}, which is the load." 
def alt_agrees(inp, res):
    return abs(res["load"] - res["memory"] / res["choices"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"Hick time {_fmt(res['hick_time'])}", f"load {_fmt(res['load'])}", f"total time {_fmt(res['total_time'])}", f"accuracy {_fmt(res['accuracy'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        b = rng.randrange(1, 1001)
        C = rng.randrange(1, 101)
        if b * math.log2(C + 1) > 500:
            over += 1
    return f'100 seeded minds: {over} with a Hick time over five hundred and {100 - over} at or under it.'

inputs = {'memory': 8, 'base_time': 150, 'choices': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

