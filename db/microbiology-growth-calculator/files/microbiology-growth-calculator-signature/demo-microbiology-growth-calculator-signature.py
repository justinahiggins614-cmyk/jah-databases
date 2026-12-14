"""Demo program for the Microbiology Growth Calculator Database (microbiology-growth-calculator-signature).
Run: python3 demo-microbiology-growth-calculator-signature.py
The calculator computes from the numbers given.
"""
# microbiology-growth-calculator-signature record 1: What A Microbiology Growth Calculator Is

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
    initial = inp.get("initial")
    dt = inp.get("doubling_time")
    time = inp.get("time")
    if not _is_num(initial) or initial < 0:
        return {"error": "The initial count must be a number that is not negative."}
    if not _is_num(dt) or dt <= 0:
        return {"error": "The doubling time must be a number greater than zero."}
    if not _is_num(time) or time < 0:
        return {"error": "The time must be a number that is not negative."}
    doublings = time / dt
    if doublings > 30:
        return {"error": "The time must stay within thirty doublings."}
    return {"initial": initial, "doubling_time": dt, "time": time,
            "doublings": _r5(doublings),
            "final_count": _r5(initial * (2 ** doublings))}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('initial'))} cells with a doubling time of {_fmt(inp.get('doubling_time'))} "
            f"over {_fmt(inp.get('time'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The final count is {_fmt(inp.get('initial'))} times two to the power of "
            f"{_fmt(res['doublings'])}, which is {_fmt(res['final_count'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The doublings are {_fmt(inp.get('time'))} over {_fmt(inp.get('doubling_time'))}, which is {_fmt(res['doublings'])}.",
            f"The final count is {_fmt(inp.get('initial'))} times two to the power of {_fmt(res['doublings'])}, which is {_fmt(res['final_count'])}.",
            f"The initial count is {_fmt(inp.get('initial'))} and the time is {_fmt(inp.get('time'))}."]

def alt_line(inp, res):
    return (f"Work it the other way: the final count over two to the power of the doublings is "
            f"{_fmt(res['final_count'])} over two to the power of {_fmt(res['doublings'])}, which is "
            f"{_fmt(_r5(res['final_count'] / (2 ** res['doublings'])))}, the initial count.")

def alt_agrees(inp, res):
    return _r5(res["final_count"] / (2 ** res["doublings"])) == inp.get("initial")

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"doublings {_fmt(res['doublings'])}",
            f"final count {_fmt(res['final_count'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        initial = rng.randrange(100, 1000)
        dt = rng.randrange(1, 10)
        doublings = rng.randrange(1, 10)
        if initial * (2 ** doublings) > 10000:
            over += 1
    return f"100 seeded cultures: {over} with a final count above ten thousand and {100 - over} at or under it."

inputs = {'initial': 100, 'doubling_time': 2, 'time': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

