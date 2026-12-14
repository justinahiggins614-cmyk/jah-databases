"""Demo program for the Temporal Model Verification Calculator Database (temporal-model-verification-calculator-signature).
Run: python3 demo-temporal-model-verification-calculator-signature.py
The calculator computes from the numbers given.
"""
# temporal-model-verification-calculator-signature record 1: What A Temporal Model Verification Calculator Is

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
    states = inp.get("states")
    properties = inp.get("properties")
    steps = inp.get("steps")
    counterexamples = inp.get("counterexamples")
    if not _is_whole(states) or states < 1 or states > 100000:
        return {"error": "The state count must be a whole number from one to one hundred thousand."}
    if not _is_whole(properties) or properties < 1 or properties > 1000:
        return {"error": "The property count must be a whole number from one to one thousand."}
    if not _is_whole(steps) or steps < 1 or steps > 100000:
        return {"error": "The step count must be a whole number from one to one hundred thousand."}
    if not _is_whole(counterexamples) or counterexamples < 0 or counterexamples > 1000:
        return {"error": "The counterexample count must be a whole number from zero to one thousand."}
    states_per_property = _r5(inp.get("states") / inp.get("properties") if inp.get("properties") > 0 else 0)
    steps_per_property = _r5(inp.get("steps") / inp.get("properties") if inp.get("properties") > 0 else 0)
    counterexample_rate = _r5(inp.get("counterexamples") / inp.get("properties") * 100 if inp.get("properties") > 0 else 0)
    verified = _r5(max(0, inp.get("properties") - inp.get("counterexamples")))
    return {"states": states, "properties": properties, "steps": steps, "counterexamples": counterexamples, "states_per_property": states_per_property, "steps_per_property": steps_per_property, "counterexample_rate": counterexample_rate, "verified": verified}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('states'))}, {_fmt(inp.get('properties'))}, {_fmt(inp.get('steps'))}, and {_fmt(inp.get('counterexamples'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The states per property is {_fmt(res['states_per_property'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The states per property are the states over the properties, which is {_fmt(res['states_per_property'])}." , f"The steps per property are the steps over the properties, which is {_fmt(res['steps_per_property'])}." , f"The counterexample rate is the counterexamples over the properties, times one hundred, which is {_fmt(res['counterexample_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the states per property times the properties gives {_fmt(_r5(res['states_per_property'] * (inp.get('properties'))))} which is the state count." 
def alt_agrees(inp, res):
    return abs(_r5(res['states_per_property'] * (inp.get('properties'))) - (inp.get('states'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"states per property {_fmt(res['states_per_property'])}", f"steps per property {_fmt(res['steps_per_property'])}", f"counterexample rate {_fmt(res['counterexample_rate'])}", f"verified properties {_fmt(res['verified'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'states': rng.randrange(1, 100001), 'properties': rng.randrange(1, 1001), 'steps': rng.randrange(1, 100001), 'counterexamples': rng.randrange(0, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["states_per_property"] > 50.0:
            over += 1
    return f'100 seeded sets: {over} have a states per property above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'states': 1000, 'properties': 20, 'steps': 5000, 'counterexamples': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

