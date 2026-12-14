"""Demo program for the Polymer Engineering Calculator Database (polymer-engineering-calculator-signature).
Run: python3 demo-polymer-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# polymer-engineering-calculator-signature record 1: What A Polymer Engineering Calculator Is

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
    mon = inp.get("monomer")
    conv = inp.get("conversion")
    init = inp.get("initiator")
    if not _is_num(mon) or mon < 1 or mon > 10000:
        return {"error": "The monomer must be a number from one to ten thousand."}
    if not _is_num(conv) or conv < 0.01 or conv > 0.99:
        return {"error": "The conversion must be a number from one hundredth to ninety-nine hundredths."}
    if not _is_num(init) or init < 0.01 or init > 10:
        return {"error": "The initiator must be a number from one hundredth to ten."}
    poly = _r5(mon * conv)
    unre = _r5(mon * (1 - conv))
    dp = _r5(conv / (1 - conv) * 100)
    init_mass = _r5(mon * init / 100)
    return {"monomer": mon, "conversion": conv, "initiator": init,
            "polymer_mass": poly, "unreacted_mass": unre,
            "degree_polymerization": dp, "initiator_mass": init_mass}
def _inputs_phrase(inp):
    return f"a batch of {_fmt(inp.get('monomer'))} kilograms of monomer at conversion {_fmt(inp.get('conversion'))} with {_fmt(inp.get('initiator'))} percent initiator" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The polymer mass is {_fmt(inp.get('monomer'))} times {_fmt(inp.get('conversion'))}, which is {_fmt(res['polymer_mass'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The polymer mass is {_fmt(inp.get('monomer'))} times {_fmt(inp.get('conversion'))}, which is {_fmt(res['polymer_mass'])}." , f"The unreacted mass is {_fmt(inp.get('monomer'))} times one minus {_fmt(inp.get('conversion'))}, which is {_fmt(res['unreacted_mass'])}." , f"The degree of polymerization is {_fmt(inp.get('conversion'))} over one minus {_fmt(inp.get('conversion'))} times one hundred, which is {_fmt(res['degree_polymerization'])}." ]
def alt_line(inp, res):
    return f"Check the polymer mass the other way: the monomer minus the unreacted mass is {_fmt(_r5(res['monomer'] - res['unreacted_mass']))}, which is the polymer mass." 
def alt_agrees(inp, res):
    return abs(res["polymer_mass"] - (res["monomer"] - res["unreacted_mass"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"polymer mass {_fmt(res['polymer_mass'])}", f"unreacted mass {_fmt(res['unreacted_mass'])}", f"degree of polymerization {_fmt(res['degree_polymerization'])}", f"initiator mass {_fmt(res['initiator_mass'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"monomer": rng.randrange(100, 1000001) / 100, "conversion": rng.randrange(1, 100) / 100, "initiator": rng.randrange(1, 1001) / 100}
        res = calc_compute(inp)
        if res["polymer_mass"] > 1000:
            over += 1
    return f'100 seeded polymer engineering calculators: {over} over one thousand kilograms of polymer and {100 - over} at or under one thousand kilograms of polymer.'

inputs = {'monomer': 500, 'conversion': 0.4, 'initiator': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

