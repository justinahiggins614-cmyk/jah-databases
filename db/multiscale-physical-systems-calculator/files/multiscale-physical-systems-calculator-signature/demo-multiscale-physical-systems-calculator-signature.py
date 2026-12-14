"""Demo program for the Multiscale Physical Systems Calculator Database (multiscale-physical-systems-calculator-signature).
Run: python3 demo-multiscale-physical-systems-calculator-signature.py
The calculator computes from the numbers given.
"""
# multiscale-physical-systems-calculator-signature record 1: What A Multiscale Physical Systems Calculator Is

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
    scales = inp.get("scales")
    systems = inp.get("systems")
    couplings = inp.get("couplings")
    levels = inp.get("levels")
    if not _is_whole(scales) or scales < 2 or scales > 100:
        return {"error": "The scale count must be a whole number from two to one hundred."}
    if not _is_whole(systems) or systems < 2 or systems > 10000:
        return {"error": "The system count must be a whole number from two to ten thousand."}
    if not _is_whole(couplings) or couplings < 0 or couplings > 100000:
        return {"error": "The coupling count must be a whole number from zero to one hundred thousand."}
    if not _is_whole(levels) or levels < 2 or levels > 100:
        return {"error": "The level count must be a whole number from two to one hundred."}
    systems_per_scale = _r5(inp.get("systems") / inp.get("scales") if inp.get("scales") > 0 else 0)
    couplings_per_system = _r5(inp.get("couplings") / inp.get("systems") if inp.get("systems") > 0 else 0)
    levels_per_scale = _r5(inp.get("levels") / inp.get("scales") if inp.get("scales") > 0 else 0)
    total_parts = _r5(inp.get("systems") + inp.get("couplings"))
    return {"scales": scales, "systems": systems, "couplings": couplings, "levels": levels, "systems_per_scale": systems_per_scale, "couplings_per_system": couplings_per_system, "levels_per_scale": levels_per_scale, "total_parts": total_parts}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('scales'))}, {_fmt(inp.get('systems'))}, {_fmt(inp.get('couplings'))}, and {_fmt(inp.get('levels'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The systems per scale is {_fmt(res['systems_per_scale'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The systems per scale are the systems over the scales, which is {_fmt(res['systems_per_scale'])}." , f"The couplings per system are the couplings over the systems, which is {_fmt(res['couplings_per_system'])}." , f"The levels per scale are the levels over the scales, which is {_fmt(res['levels_per_scale'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the systems per scale times the scales gives {_fmt(_r5(res['systems_per_scale'] * (inp.get('scales'))))} which is the system count." 
def alt_agrees(inp, res):
    return abs(_r5(res['systems_per_scale'] * (inp.get('scales'))) - (inp.get('systems'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"systems per scale {_fmt(res['systems_per_scale'])}", f"couplings per system {_fmt(res['couplings_per_system'])}", f"levels per scale {_fmt(res['levels_per_scale'])}", f"total parts {_fmt(res['total_parts'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'scales': rng.randrange(2, 101), 'systems': rng.randrange(2, 10001), 'couplings': rng.randrange(0, 100001), 'levels': rng.randrange(2, 101)}
        res = calc_compute(vs)
        if "error" not in res and res["systems_per_scale"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a systems per scale above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'scales': 10, 'systems': 1000, 'couplings': 10000, 'levels': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

