"""Demo program for the Halting Problem Exploration Calculator Database (halting-problem-exploration-calculator-signature).
Run: python3 demo-halting-problem-exploration-calculator-signature.py
The calculator computes from the numbers given.
"""
# halting-problem-exploration-calculator-signature record 1: What A Halting Problem Exploration Calculator Is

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
    programs = inp.get("programs")
    steps_limit = inp.get("steps_limit")
    halted = inp.get("halted")
    timeouts = inp.get("timeouts")
    if not _is_whole(programs) or programs < 1 or programs > 100000:
        return {"error": "The programs must be a whole number from one to one hundred thousand."}
    if not _is_whole(steps_limit) or steps_limit < 1 or steps_limit > 1000000:
        return {"error": "The step limit must be a whole number from one to one million."}
    if not _is_whole(halted) or halted < 0 or halted > 100000:
        return {"error": "The halted must be a whole number from zero to one hundred thousand."}
    if not _is_whole(timeouts) or timeouts < 0 or timeouts > 100000:
        return {"error": "The timeouts must be a whole number from zero to one hundred thousand."}
    if halted + timeouts > programs:
        return {"error": "The halted plus the timeouts must be no more than the programs."}
    halt_rate = _r5(halted / programs * 100)
    timeout_rate = _r5(timeouts / programs * 100)
    undecided = programs - halted - timeouts
    steps_each = _r5(steps_limit / programs)
    return {"programs": int(programs), "steps_limit": int(steps_limit), "halted": int(halted), "timeouts": int(timeouts),
            "halt_rate_pct": halt_rate, "timeout_rate_pct": timeout_rate, "undecided": undecided, "steps_per_program": steps_each}
def _inputs_phrase(inp):
    return f"a halting problem exploration calculator of {_fmt(inp.get('programs'))} programs, {_fmt(inp.get('steps_limit'))} steps of limit, {_fmt(inp.get('halted'))} halted, and {_fmt(inp.get('timeouts'))} timeouts"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The halt rate is the halted over the programs times one hundred, which is {_fmt(res['halt_rate_pct'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The halt rate is the halted over the programs times one hundred, which is {_fmt(res['halt_rate_pct'])}.", f"The timeout rate is the timeouts over the programs times one hundred, which is {_fmt(res['timeout_rate_pct'])}.", f"The undecided is the programs minus the halted minus the timeouts, which is {_fmt(res['undecided'])}."]
def alt_line(inp, res):
    return f"Check the halt rate the other way: one hundred minus the timeout rate minus the undecided over the programs times one hundred is {_fmt(_r5(100 - res['timeout_rate_pct'] - res['undecided'] / res['programs'] * 100))}, which is the halt rate."
def alt_agrees(inp, res):
    return abs(res["halt_rate_pct"] - (100 - res["timeout_rate_pct"] - res["undecided"] / res["programs"] * 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"halt rate {_fmt(res['halt_rate_pct'])}", f"timeout rate {_fmt(res['timeout_rate_pct'])}", f"undecided {_fmt(res['undecided'])}", f"steps each program {_fmt(res['steps_per_program'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(1, 100001)
        h = rng.randrange(0, p + 1)
        if h / p * 100 > 90:
            over += 1
    return f'100 seeded halting batches: {over} with a halt rate over ninety percent and {100 - over} at or under it.'

inputs = {'programs': 100, 'steps_limit': 1000, 'halted': 70, 'timeouts': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

