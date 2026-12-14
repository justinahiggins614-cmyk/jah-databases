"""Demo program for the Differentiable Simulation Calculator Database (differentiable-simulation-calculator-signature).
Run: python3 demo-differentiable-simulation-calculator-signature.py
The calculator computes from the numbers given.
"""
# differentiable-simulation-calculator-signature record 1: What A Differentiable Simulation Calculator Is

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
    params = inp.get("params")
    gradients = inp.get("gradients")
    time = inp.get("time")
    if not _is_whole(steps) or steps < 1 or steps > 100000:
        return {"error": "The step count must be a whole number from one to one hundred thousand."}
    if not _is_whole(params) or params < 1 or params > 100000:
        return {"error": "The parameter count must be a whole number from one to one hundred thousand."}
    if not _is_whole(gradients) or gradients < 1 or gradients > 100000:
        return {"error": "The gradient count must be a whole number from one to one hundred thousand."}
    if not _is_num(time) or time < 1 or time > 10000:
        return {"error": "The time must be a number from one to ten thousand."}
    grads_per_step = _r5(inp.get("gradients") / inp.get("steps") if inp.get("steps") > 0 else 0)
    params_per_step = _r5(inp.get("params") / inp.get("steps") if inp.get("steps") > 0 else 0)
    grads_per_second = _r5(inp.get("gradients") / inp.get("time") if inp.get("time") > 0 else 0)
    total_work = _r5(inp.get("steps") * inp.get("params"))
    return {"steps": steps, "params": params, "gradients": gradients, "time": time, "grads_per_step": grads_per_step, "params_per_step": params_per_step, "grads_per_second": grads_per_second, "total_work": total_work}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('steps'))}, {_fmt(inp.get('params'))}, {_fmt(inp.get('gradients'))}, and {_fmt(inp.get('time'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The gradients per step is {_fmt(res['grads_per_step'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The gradients per step are the gradients over the steps, which is {_fmt(res['grads_per_step'])}." , f"The parameters per step are the parameters over the steps, which is {_fmt(res['params_per_step'])}." , f"The gradients per second are the gradients over the time, which is {_fmt(res['grads_per_second'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the gradients per step times the steps gives {_fmt(_r5(res['grads_per_step'] * (inp.get('steps'))))} which is the gradient count." 
def alt_agrees(inp, res):
    return abs(_r5(res['grads_per_step'] * (inp.get('steps'))) - (inp.get('gradients'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"gradients per step {_fmt(res['grads_per_step'])}", f"parameters per step {_fmt(res['params_per_step'])}", f"gradients per second {_fmt(res['grads_per_second'])}", f"total work {_fmt(res['total_work'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'steps': rng.randrange(1, 100001), 'params': rng.randrange(1, 100001), 'gradients': rng.randrange(1, 100001), 'time': rng.randrange(100, 1000001) / 100}
        res = calc_compute(vs)
        if "error" not in res and res["grads_per_step"] > 5.0:
            over += 1
    return f'100 seeded sets: {over} have a gradients per step above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'steps': 100, 'params': 1000, 'gradients': 500, 'time': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

