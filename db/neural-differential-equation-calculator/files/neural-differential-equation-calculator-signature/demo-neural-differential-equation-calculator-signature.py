"""Demo program for the Neural Differential Equation Calculator Database (neural-differential-equation-calculator-signature).
Run: python3 demo-neural-differential-equation-calculator-signature.py
The calculator computes from the numbers given.
"""
# neural-differential-equation-calculator-signature record 1: What A Neural Differential Equation Calculator Is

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
    steps = inp.get("steps")
    states = inp.get("states")
    tolerance = inp.get("tolerance")
    layers = inp.get("layers")
    if not _is_whole(steps) or steps < 1 or steps > 100000:
        return {"error": "The step count must be a whole number from one to one hundred thousand."}
    if not _is_whole(states) or states < 1 or states > 10000:
        return {"error": "The state count must be a whole number from one to ten thousand."}
    if not _is_num(tolerance) or tolerance < 0 or tolerance > 1:
        return {"error": "The tolerance must be a number from zero to one."}
    if not _is_whole(layers) or layers < 1 or layers > 100:
        return {"error": "The layer count must be a whole number from one to one hundred."}
    steps_per_layer = _r5(inp.get("steps") / inp.get("layers") if inp.get("layers") > 0 else 0)
    states_per_step = _r5(inp.get("states") / inp.get("steps") if inp.get("steps") > 0 else 0)
    tolerance_pct = _r5(inp.get("tolerance") * 100)
    total_evals = _r5(inp.get("steps") * inp.get("layers"))
    return {"steps": steps, "states": states, "tolerance": tolerance, "layers": layers, "steps_per_layer": steps_per_layer, "states_per_step": states_per_step, "tolerance_pct": tolerance_pct, "total_evals": total_evals}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('steps'))}, {_fmt(inp.get('states'))}, {_fmt(inp.get('tolerance'))}, and {_fmt(inp.get('layers'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The steps per layer is {_fmt(res['steps_per_layer'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The steps per layer are the steps over the layers, which is {_fmt(res['steps_per_layer'])}." , f"The states per step are the states over the steps, which is {_fmt(res['states_per_step'])}." , f"The tolerance share is the tolerance times one hundred, which is {_fmt(res['tolerance_pct'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the steps per layer times the layers gives {_fmt(_r5(res['steps_per_layer'] * (inp.get('layers'))))} which is the step count." 
def alt_agrees(inp, res):
    return abs(_r5(res['steps_per_layer'] * (inp.get('layers'))) - (inp.get('steps'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"steps per layer {_fmt(res['steps_per_layer'])}", f"states per step {_fmt(res['states_per_step'])}", f"tolerance share {_fmt(res['tolerance_pct'])}", f"total evaluations {_fmt(res['total_evals'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'steps': rng.randrange(1, 100001), 'states': rng.randrange(1, 10001), 'tolerance': rng.randrange(0, 101) / 100, 'layers': rng.randrange(1, 101)}
        res = calc_compute(vs)
        if "error" not in res and res["steps_per_layer"] > 250.0:
            over += 1
    return f'100 seeded sets: {over} have a steps per layer above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'steps': 1000, 'states': 100, 'tolerance': 0.01, 'layers': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

