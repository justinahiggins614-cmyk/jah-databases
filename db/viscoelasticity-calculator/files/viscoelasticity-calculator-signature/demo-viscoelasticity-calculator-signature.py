"""Demo program for the Viscoelasticity Calculator Database (viscoelasticity-calculator-signature).
Run: python3 demo-viscoelasticity-calculator-signature.py
The calculator computes from the numbers given.
"""
# viscoelasticity-calculator-signature record 1: What A Viscoelasticity Calculator Is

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
    modulus = inp.get("modulus")
    viscosity = inp.get("viscosity")
    time = inp.get("time")
    if not _is_num(modulus) or modulus < 1 or modulus > 10000:
        return {"error": "The modulus must be a number in its working range."}
    if not _is_num(viscosity) or viscosity < 0.1 or viscosity > 1000:
        return {"error": "The viscosity must be a number in its working range."}
    if not _is_num(time) or time < 0 or time > 1000:
        return {"error": "The time must be a number in its working range."}
    relaxation = _r5(viscosity / modulus)
    creep = _r5(time / (modulus + viscosity))
    storage = _r5(modulus / (1 + time))
    loss = _r5(viscosity * time / (1 + time))
    return {"modulus": modulus, "viscosity": viscosity, "time": time, "relaxation": relaxation, "creep": creep, "storage": storage, "loss": loss}
def _inputs_phrase(inp):
    return f"a viscoelasticity of {_fmt(inp.get('modulus'))} units, {_fmt(inp.get('viscosity'))} units and {_fmt(inp.get('time'))} time units" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The loss modulus from these inputs is {_fmt(res['loss'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The relaxation time is {_fmt(inp.get('viscosity'))} over {_fmt(inp.get('modulus'))}, which is {_fmt(res['relaxation'])}." , f"The creep is {_fmt(inp.get('time'))} over {_fmt(inp.get('modulus'))} plus {_fmt(inp.get('viscosity'))}, which is {_fmt(res['creep'])}." , f"The storage modulus is {_fmt(inp.get('modulus'))} over one plus {_fmt(inp.get('time'))}, which is {_fmt(res['storage'])}." ]
def alt_line(inp, res):
    return f"Check the loss modulus the other way: {_fmt(_r5(res['viscosity'] * res['time'] / (1 + res['time'])))} from the rounded measures, which is the loss modulus." 
def alt_agrees(inp, res):
    return abs(res["loss"] - _r5(res['viscosity'] * res['time'] / (1 + res['time']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"relaxation time {_fmt(res['relaxation'])}", f"creep {_fmt(res['creep'])}", f"storage modulus {_fmt(res['storage'])}", f"loss modulus {_fmt(res['loss'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(100, 1000001) / 100
        v1 = rng.randrange(10, 100001) / 100
        v2 = rng.randrange(0, 100001) / 100
        r = calc_compute({"modulus": v0, "viscosity": v1, "time": v2})
        if 'relaxation' in r and r['relaxation'] > 0.05:
            over += 1
    return f'100 seeded viscoelasticity calculators: {over} with a relaxation time over five hundredths and {100 - over} at or under it.'

inputs = {'modulus': 1000, 'viscosity': 100, 'time': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

