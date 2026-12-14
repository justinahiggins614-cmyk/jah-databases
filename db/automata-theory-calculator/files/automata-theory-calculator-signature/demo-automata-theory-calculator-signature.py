"""Demo program for the Automata Theory Calculator Database (automata-theory-calculator-signature).
Run: python3 demo-automata-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# automata-theory-calculator-signature record 1: What An Automata Theory Calculator Is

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
    transitions_given = inp.get("transitions_given")
    input_length = inp.get("input_length")
    if not _is_whole(states) or states < 1 or states > 1000:
        return {"error": "The states must be a whole number from one to one thousand."}
    if not _is_whole(symbols) or symbols < 1 or symbols > 100:
        return {"error": "The symbols must be a whole number from one to one hundred."}
    if not _is_whole(transitions_given) or transitions_given < 0 or transitions_given > 100000:
        return {"error": "The transitions given must be a whole number from zero to one hundred thousand."}
    if not _is_whole(input_length) or input_length < 0 or input_length > 100000:
        return {"error": "The input length must be a whole number from zero to one hundred thousand."}
    if transitions_given > states * symbols:
        return {"error": "The transitions given must be no more than the states times the symbols."}
    max_t = states * symbols
    coverage = _r5(transitions_given / max_t * 100)
    reachable = min(states, input_length + 1)
    ratio = _r5(transitions_given / states)
    return {"states": int(states), "symbols": int(symbols), "transitions_given": int(transitions_given), "input_length": int(input_length),
            "max_transitions": max_t, "coverage_pct": coverage, "reachable_states": reachable, "transitions_per_state": ratio}
def _inputs_phrase(inp):
    return f"a automata theory calculator of {_fmt(inp.get('states'))} states, {_fmt(inp.get('symbols'))} symbols, {_fmt(inp.get('transitions_given'))} transitions given, and {_fmt(inp.get('input_length'))} symbols of input"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The maximum transitions is the states times the symbols, which is {_fmt(res['max_transitions'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The maximum transitions is the states times the symbols, which is {_fmt(res['max_transitions'])}.", f"The coverage is the transitions given over the maximum transitions times one hundred, which is {_fmt(res['coverage_pct'])}.", f"The reachable states is the smaller of the states and the input length plus one, which is {_fmt(res['reachable_states'])}."]
def alt_line(inp, res):
    return f"Check the coverage the other way: one hundred minus the missing transitions over the maximum transitions times one hundred is {_fmt(_r5(100 - (res['max_transitions'] - res['transitions_given']) / res['max_transitions'] * 100))}, which is the coverage."
def alt_agrees(inp, res):
    return abs(res["coverage_pct"] - (100 - (res["max_transitions"] - res["transitions_given"]) / res["max_transitions"] * 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"maximum transitions {_fmt(res['max_transitions'])}", f"coverage {_fmt(res['coverage_pct'])}", f"reachable states {_fmt(res['reachable_states'])}", f"transitions each state {_fmt(res['transitions_per_state'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 1001)
        y = rng.randrange(1, 101)
        g = rng.randrange(0, s * y + 1)
        if g / (s * y) * 100 > 90:
            over += 1
    return f'100 seeded automata: {over} with a coverage over ninety percent and {100 - over} at or under it.'

inputs = {'states': 8, 'symbols': 2, 'transitions_given': 8, 'input_length': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

