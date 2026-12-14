"""Demo program for the Fusion Reactor Optimization Engine Database (fusion-reactor-optimization-engine-signature).
Run: python3 demo-fusion-reactor-optimization-engine-signature.py
The calculator computes from the numbers given.
"""
# fusion-reactor-optimization-engine-signature record 1: What A Fusion Reactor Optimization Engine Is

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
    reactors = inp.get("reactors")
    reactions = inp.get("reactions")
    output = inp.get("output")
    fuel = inp.get("fuel")
    if not _is_whole(reactors) or reactors < 2 or reactors > 100:
        return {"error": "The reactor count must be a whole number from two to one hundred."}
    if not _is_whole(reactions) or reactions < 2 or reactions > 100000:
        return {"error": "The reaction count must be a whole number from two to one hundred thousand."}
    if not _is_whole(output) or output < 2 or output > 1000000:
        return {"error": "The output count must be a whole number from two to one million."}
    if not _is_whole(fuel) or fuel < 2 or fuel > 10000:
        return {"error": "The fuel count must be a whole number from two to ten thousand."}
    reactions_per_reactor = _r5(inp.get("reactions") / inp.get("reactors") if inp.get("reactors") > 0 else 0)
    output_per_reaction = _r5(inp.get("output") / inp.get("reactions") if inp.get("reactions") > 0 else 0)
    fuel_per_reaction = _r5(inp.get("fuel") / inp.get("reactions") if inp.get("reactions") > 0 else 0)
    total_counts = _r5(inp.get("reactors") + inp.get("reactions"))
    return {"reactors": reactors, "reactions": reactions, "output": output, "fuel": fuel, "reactions_per_reactor": reactions_per_reactor, "output_per_reaction": output_per_reaction, "fuel_per_reaction": fuel_per_reaction, "total_counts": total_counts}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('reactors'))}, {_fmt(inp.get('reactions'))}, {_fmt(inp.get('output'))}, and {_fmt(inp.get('fuel'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The reactions per reactor is {_fmt(res['reactions_per_reactor'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The reactions per reactor are the reactions over the reactors, which is {_fmt(res['reactions_per_reactor'])}." , f"The output per reaction are the output over the reactions, which is {_fmt(res['output_per_reaction'])}." , f"The fuel per reaction are the fuel over the reactions, which is {_fmt(res['fuel_per_reaction'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the reactions per reactor times the reactors gives {_fmt(_r5(res['reactions_per_reactor'] * (inp.get('reactors'))))} which is the reaction count." 
def alt_agrees(inp, res):
    return abs(_r5(res['reactions_per_reactor'] * (inp.get('reactors'))) - (inp.get('reactions'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"reactions per reactor {_fmt(res['reactions_per_reactor'])}", f"output per reaction {_fmt(res['output_per_reaction'])}", f"fuel per reaction {_fmt(res['fuel_per_reaction'])}", f"total counts {_fmt(res['total_counts'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'reactors': rng.randrange(2, 101), 'reactions': rng.randrange(2, 100001), 'output': rng.randrange(2, 1000001), 'fuel': rng.randrange(2, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["reactions_per_reactor"] > 1000.0:
            over += 1
    return f'100 seeded sets: {over} have a reactions per reactor above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'reactors': 10, 'reactions': 10000, 'output': 500000, 'fuel': 5000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

