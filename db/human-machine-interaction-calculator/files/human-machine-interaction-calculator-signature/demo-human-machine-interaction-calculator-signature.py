"""Demo program for the Human-Machine Interaction Calculator Database (human-machine-interaction-calculator-signature).
Run: python3 demo-human-machine-interaction-calculator-signature.py
The calculator computes from the numbers given.
"""
# human-machine-interaction-calculator-signature record 1: What A Human-Machine Interaction Calculator Is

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
    d = inp.get("distance")
    w = inp.get("width")
    n = inp.get("trials")
    if not _is_num(d) or d <= 0 or d > 1000:
        return {"error": "The distance must be a number greater than zero and no more than one thousand."}
    if not _is_num(w) or w <= 0 or w > 1000:
        return {"error": "The width must be a number greater than zero and no more than one thousand."}
    if not _is_whole(n) or n < 1 or n > 100:
        return {"error": "The trials must be a whole number from one to one hundred."}
    idf = _r5(math.log2(d / w + 1))
    mt = _r5(0.1 + 0.15 * idf)
    tp = _r5(idf / mt)
    total = _r5(mt * n)
    return {"distance": d, "width": w, "trials": int(n),
            "difficulty_index": idf, "movement_time": mt,
            "throughput": tp, "total_time": total}
def _inputs_phrase(inp):
    return f"a reach of {_fmt(inp.get('distance'))} millimetres to a target {_fmt(inp.get('width'))} millimetres wide, repeated {_fmt(inp.get('trials'))} times" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The index of difficulty is the log of {_fmt(inp.get('distance'))} over {_fmt(inp.get('width'))} plus one, which is {_fmt(res['difficulty_index'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The index of difficulty is the log of {_fmt(inp.get('distance'))} over {_fmt(inp.get('width'))} plus one, which is {_fmt(res['difficulty_index'])}." , f"The movement time is a tenth plus fifteen hundredths times {_fmt(res['difficulty_index'])}, which is {_fmt(res['movement_time'])}." , f"The total time is {_fmt(res['movement_time'])} times {_fmt(inp.get('trials'))}, which is {_fmt(res['total_time'])}." ]
def alt_line(inp, res):
    return f"Check the throughput the other way: the index over the movement time is {_fmt(_r5(res['difficulty_index'] / res['movement_time']))}, which is the throughput." 
def alt_agrees(inp, res):
    return abs(res["throughput"] - res["difficulty_index"] / res["movement_time"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"index of difficulty {_fmt(res['difficulty_index'])}", f"movement time {_fmt(res['movement_time'])}", f"throughput {_fmt(res['throughput'])}", f"total time {_fmt(res['total_time'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(1, 1001)
        w = rng.randrange(1, 1001)
        if math.log2(d / w + 1) > 3:
            over += 1
    return f'100 seeded reaches: {over} with an index of difficulty over three and {100 - over} at or under it.'

inputs = {'distance': 100, 'width': 10, 'trials': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

