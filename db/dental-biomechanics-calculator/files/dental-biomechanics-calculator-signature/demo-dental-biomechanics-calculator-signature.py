"""Demo program for the Dental Biomechanics Calculator Database (dental-biomechanics-calculator-signature).
Run: python3 demo-dental-biomechanics-calculator-signature.py
The calculator computes from the numbers given.
"""
# dental-biomechanics-calculator-signature record 1: What A Dental Biomechanics Calculator Is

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
    force = inp.get("muscle_force_n")
    inn = inp.get("in_lever_mm")
    out = inp.get("out_lever_mm")
    area = inp.get("contact_area_mm2")
    if not _is_num(force) or force <= 0 or force > 1000:
        return {"error": "The muscle force must be a number greater than zero and no more than one thousand."}
    if not _is_num(inn) or inn <= 0 or inn > 200:
        return {"error": "The inner lever must be a number greater than zero and no more than two hundred."}
    if not _is_num(out) or out <= 0 or out > 200:
        return {"error": "The outer lever must be a number greater than zero and no more than two hundred."}
    if not _is_num(area) or area <= 0 or area > 1000:
        return {"error": "The contact area must be a number greater than zero and no more than one thousand."}
    adv = _r5(inn / out)
    bite = _r5(force * adv)
    stress = _r5(bite / area)
    return {"muscle_force_n": force, "in_lever_mm": inn, "out_lever_mm": out,
            "contact_area_mm2": area, "mech_advantage": adv,
            "bite_force_n": bite, "stress_n_mm2": stress}
def _inputs_phrase(inp):
    return f"a jaw of {_fmt(inp.get('muscle_force_n'))} newtons with levers {_fmt(inp.get('in_lever_mm'))} and {_fmt(inp.get('out_lever_mm'))} millimetres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The bite force is {_fmt(inp.get('muscle_force_n'))} times {_fmt(res['mech_advantage'])}, which is {_fmt(res['bite_force_n'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The mechanical advantage is {_fmt(inp.get('in_lever_mm'))} over {_fmt(inp.get('out_lever_mm'))}, which is {_fmt(res['mech_advantage'])}." , f"The bite force is {_fmt(inp.get('muscle_force_n'))} times {_fmt(res['mech_advantage'])}, which is {_fmt(res['bite_force_n'])}." , f"The stress is {_fmt(res['bite_force_n'])} over {_fmt(inp.get('contact_area_mm2'))}, which is {_fmt(res['stress_n_mm2'])}." ]
def alt_line(inp, res):
    return f"Check the bite force the other way: the muscle force times the inner lever over the outer lever is {_fmt(_r5(res['muscle_force_n'] * res['in_lever_mm'] / res['out_lever_mm']))}, which is the bite force." 
def alt_agrees(inp, res):
    return abs(res["muscle_force_n"] * res["in_lever_mm"] / res["out_lever_mm"] - res["bite_force_n"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mechanical advantage {_fmt(res['mech_advantage'])}", f"bite force {_fmt(res['bite_force_n'])}", f"stress {_fmt(res['stress_n_mm2'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inn = rng.randrange(1, 201)
        out = rng.randrange(1, 201)
        if inn / out > 1:
            over += 1
    return f'100 seeded jaws: {over} with a mechanical advantage over one and {100 - over} at or under it.'

inputs = {'muscle_force_n': 200, 'in_lever_mm': 30, 'out_lever_mm': 60, 'contact_area_mm2': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

