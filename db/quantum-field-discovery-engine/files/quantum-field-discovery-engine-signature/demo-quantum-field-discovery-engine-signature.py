"""Demo program for the Quantum Field Discovery Engine Database (quantum-field-discovery-engine-signature).
Run: python3 demo-quantum-field-discovery-engine-signature.py
The calculator computes from the numbers given.
"""
# quantum-field-discovery-engine-signature record 1: What A Quantum Field Discovery Engine Is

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
    fields = inp.get("fields")
    modes = inp.get("modes")
    particles = inp.get("particles")
    decays = inp.get("decays")
    if not _is_whole(fields) or fields < 2 or fields > 1000:
        return {"error": "The field count must be a whole number from two to one thousand."}
    if not _is_whole(modes) or modes < 2 or modes > 10000:
        return {"error": "The mode count must be a whole number from two to ten thousand."}
    if not _is_whole(particles) or particles < 0 or particles > 100000:
        return {"error": "The particle count must be a whole number from zero to one hundred thousand."}
    if not _is_whole(decays) or decays < 0 or decays > 10000:
        return {"error": "The decay count must be a whole number from zero to ten thousand."}
    modes_per_field = _r5(inp.get("modes") / inp.get("fields") if inp.get("fields") > 0 else 0)
    particles_per_mode = _r5(inp.get("particles") / inp.get("modes") if inp.get("modes") > 0 else 0)
    decay_rate = _r5(inp.get("decays") / inp.get("particles") * 100 if inp.get("particles") > 0 else 0)
    total_objects = _r5(inp.get("fields") + inp.get("modes"))
    return {"fields": fields, "modes": modes, "particles": particles, "decays": decays, "modes_per_field": modes_per_field, "particles_per_mode": particles_per_mode, "decay_rate": decay_rate, "total_objects": total_objects}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('fields'))}, {_fmt(inp.get('modes'))}, {_fmt(inp.get('particles'))}, and {_fmt(inp.get('decays'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The modes per field is {_fmt(res['modes_per_field'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The modes per field are the modes over the fields, which is {_fmt(res['modes_per_field'])}." , f"The particles per mode are the particles over the modes, which is {_fmt(res['particles_per_mode'])}." , f"The decay rate is the decays over the particles, times one hundred, which is {_fmt(res['decay_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the modes per field times the fields gives {_fmt(_r5(res['modes_per_field'] * (inp.get('fields'))))} which is the mode count." 
def alt_agrees(inp, res):
    return abs(_r5(res['modes_per_field'] * (inp.get('fields'))) - (inp.get('modes'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"modes per field {_fmt(res['modes_per_field'])}", f"particles per mode {_fmt(res['particles_per_mode'])}", f"decay rate {_fmt(res['decay_rate'])}", f"total objects {_fmt(res['total_objects'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'fields': rng.randrange(2, 1001), 'modes': rng.randrange(2, 10001), 'particles': rng.randrange(0, 100001), 'decays': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["modes_per_field"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a modes per field above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'fields': 10, 'modes': 1000, 'particles': 10000, 'decays': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

