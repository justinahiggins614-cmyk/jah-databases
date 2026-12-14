"""Demo program for the Bose-Einstein Condensate Calculator Database (bose-einstein-condensate-calculator-signature).
Run: python3 demo-bose-einstein-condensate-calculator-signature.py
The calculator computes from the numbers given.
"""
# bose-einstein-condensate-calculator-signature record 1: What A Bose-Einstein Condensate Calculator Is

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
    atoms = inp.get("atoms")
    temp = inp.get("temp")
    trap = inp.get("trap")
    if not _is_whole(atoms) or atoms < 100 or atoms > 1000000:
        return {"error": "The atoms must be a whole number in its working range."}
    if not _is_num(temp) or temp < 0.1 or temp > 1000:
        return {"error": "The temperature must be a number in its working range."}
    if not _is_num(trap) or trap < 1 or trap > 1000:
        return {"error": "The trap volume must be a number in its working range."}
    critical_temp = _r5(pow(atoms, 1 / 3))
    condensate_fraction = _r5(1 / (1 + pow(temp / critical_temp, 3)))
    density = _r5(atoms / trap)
    spacing = _r5(pow(trap / atoms, 1 / 3))
    return {"atoms": int(atoms), "temp": temp, "trap": trap, "critical_temp": critical_temp, "condensate_fraction": condensate_fraction, "density": density, "spacing": spacing}
def _inputs_phrase(inp):
    return f"a Bose-Einstein condensate of {_fmt(inp.get('atoms'))} atoms, {_fmt(inp.get('temp'))} units and {_fmt(inp.get('trap'))} units" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The spacing from these inputs is {_fmt(res['spacing'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The critical temperature is {_fmt(inp.get('atoms'))} to the one third, which is {_fmt(res['critical_temp'])}." , f"The condensate fraction is one over one plus {_fmt(inp.get('temp'))} over {_fmt(res['critical_temp'])} cubed, which is {_fmt(res['condensate_fraction'])}." , f"The density is {_fmt(inp.get('atoms'))} over {_fmt(inp.get('trap'))}, which is {_fmt(res['density'])}." ]
def alt_line(inp, res):
    return f"Check the spacing the other way: {_fmt(_r5(pow(res['trap'] / res['atoms'], 1 / 3)))} from the rounded measures, which is the spacing." 
def alt_agrees(inp, res):
    return abs(res["spacing"] - _r5(pow(res['trap'] / res['atoms'], 1 / 3))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"critical temperature {_fmt(res['critical_temp'])}", f"condensate fraction {_fmt(res['condensate_fraction'])}", f"density {_fmt(res['density'])}", f"spacing {_fmt(res['spacing'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(100, 1000001)
        v1 = rng.randrange(10, 100001) / 100
        v2 = rng.randrange(100, 100001) / 100
        r = calc_compute({"atoms": v0, "temp": v1, "trap": v2})
        if 'critical_temp' in r and r['critical_temp'] > 5:
            over += 1
    return f'100 seeded bose einstein condensate calculators: {over} with a critical temperature over five and {100 - over} at or under it.'

inputs = {'atoms': 1000, 'temp': 10, 'trap': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

