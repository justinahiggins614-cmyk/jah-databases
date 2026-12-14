"""Demo program for the Formal Verification of Hardware Calculator Database (formal-verification-of-hardware-calculator-signature).
Run: python3 demo-formal-verification-of-hardware-calculator-signature.py
The calculator computes from the numbers given.
"""
# formal-verification-of-hardware-calculator-signature record 1: What A Formal Verification of Hardware Calculator Is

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
    props = inp.get("properties")
    cov = inp.get("coverage")
    if not _is_whole(states) or states < 10 or states > 100000:
        return {"error": "The states must be a whole number from ten to one hundred thousand."}
    if not _is_whole(props) or props < 1 or props > 100:
        return {"error": "The properties must be a whole number from one to one hundred."}
    if not _is_num(cov) or cov < 0 or cov > 1:
        return {"error": "The coverage must be a number from zero to one."}
    reach = _r5(states * cov)
    ver = _r5(props * cov)
    per_prop = _r5(states / props)
    score = _r5(cov * 100)
    return {"states": states, "properties": props, "coverage": cov,
            "reachable_states": reach, "verified_properties": ver,
            "states_per_property": per_prop, "coverage_score": score}
def _inputs_phrase(inp):
    return f"a design with {_fmt(inp.get('states'))} states, {_fmt(inp.get('properties'))} properties, and coverage {_fmt(inp.get('coverage'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The reachable states are {_fmt(inp.get('states'))} times {_fmt(inp.get('coverage'))}, which is {_fmt(res['reachable_states'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The reachable states are {_fmt(inp.get('states'))} times {_fmt(inp.get('coverage'))}, which is {_fmt(res['reachable_states'])}." , f"The verified properties are {_fmt(inp.get('properties'))} times {_fmt(inp.get('coverage'))}, which is {_fmt(res['verified_properties'])}." , f"The states per property are {_fmt(inp.get('states'))} over {_fmt(inp.get('properties'))}, which is {_fmt(res['states_per_property'])}." ]
def alt_line(inp, res):
    return f"Check the coverage the other way: the verified properties over the properties is {_fmt(_r5(res['verified_properties'] / res['properties']))}, which is the coverage." 
def alt_agrees(inp, res):
    return abs(res["coverage"] - res["verified_properties"] / res["properties"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"reachable states {_fmt(res['reachable_states'])}", f"verified properties {_fmt(res['verified_properties'])}", f"states per property {_fmt(res['states_per_property'])}", f"coverage score {_fmt(res['coverage_score'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"states": rng.randrange(10, 100001), "properties": rng.randrange(1, 101), "coverage": rng.randrange(0, 101) / 100}
        res = calc_compute(inp)
        if res["coverage_score"] > 80:
            over += 1
    return f'100 seeded formal verification of hardware calculators: {over} over eighty in coverage score and {100 - over} at or under eighty in coverage score.'

inputs = {'states': 10000, 'properties': 20, 'coverage': 0.4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

