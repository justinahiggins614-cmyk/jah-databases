"""Demo program for the Universal Automata Calculator Database (universal-automata-calculator-signature).
Run: python3 demo-universal-automata-calculator-signature.py
The calculator computes from the numbers given.
"""
# universal-automata-calculator-signature record 1: What A Universal Automata Calculator Is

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
    states = inp.get("states")
    symbols = inp.get("symbols")
    tapes = inp.get("tapes")
    steps = inp.get("steps")
    if not _is_whole(states) or states < 1 or states > 100:
        return {"error": "The states must be a whole number from one to one hundred."}
    if not _is_whole(symbols) or symbols < 1 or symbols > 100:
        return {"error": "The symbols must be a whole number from one to one hundred."}
    if not _is_whole(tapes) or tapes < 1 or tapes > 4:
        return {"error": "The tapes must be a whole number from one to four."}
    if not _is_whole(steps) or steps < 1 or steps > 100000:
        return {"error": "The steps must be a whole number from one to one hundred thousand."}
    transitions = states * symbols
    configurations = states * tapes
    total_steps = steps * tapes
    parallel = _r5(states ** tapes)
    return {"states": int(states), "symbols": int(symbols), "tapes": int(tapes), "steps": int(steps),
            "transitions": transitions, "configurations": configurations, "total_steps": total_steps, "parallel_states": parallel}
def _inputs_phrase(inp):
    return f"a universal automata calculator of {_fmt(inp.get('states'))} states, {_fmt(inp.get('symbols'))} symbols, {_fmt(inp.get('tapes'))} tapes, and {_fmt(inp.get('steps'))} steps"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The transitions is the states times the symbols, which is {_fmt(res['transitions'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The transitions is the states times the symbols, which is {_fmt(res['transitions'])}.", f"The configurations is the states times the tapes, which is {_fmt(res['configurations'])}.", f"The total steps is the steps times the tapes, which is {_fmt(res['total_steps'])}."]
def alt_line(inp, res):
    return f"Check the total steps the other way: the configurations over the states times the steps is {_fmt(_r5(res['configurations'] / res['states'] * res['steps']))}, which is the total steps."
def alt_agrees(inp, res):
    return abs(res["total_steps"] - res["configurations"] / res["states"] * res["steps"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"transitions {_fmt(res['transitions'])}", f"configurations {_fmt(res['configurations'])}", f"total steps {_fmt(res['total_steps'])}", f"parallel states {_fmt(res['parallel_states'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 101)
        t = rng.randrange(1, 5)
        if s ** t > 1000:
            over += 1
    return f'100 seeded universal automata: {over} with over one thousand parallel states and {100 - over} at or under it.'

inputs = {'states': 4, 'symbols': 4, 'tapes': 2, 'steps': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

