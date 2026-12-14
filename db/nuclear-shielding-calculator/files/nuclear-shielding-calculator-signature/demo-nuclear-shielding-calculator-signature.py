"""Demo program for the Nuclear Shielding Calculator Database (nuclear-shielding-calculator-signature).
Run: python3 demo-nuclear-shielding-calculator-signature.py
The calculator computes from the numbers given.
"""
# nuclear-shielding-calculator-signature record 1: What A Nuclear Shielding Calculator Is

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
    dose = inp.get("dose")
    hvl_cm = inp.get("hvl_cm")
    thickness_cm = inp.get("thickness_cm")
    if not _is_num(dose) or dose < 1 or dose > 10000:
        return {"error": "The dose must be a number from one to ten thousand."}
    if not _is_num(hvl_cm) or hvl_cm < 0.1 or hvl_cm > 20:
        return {"error": "The half value layer must be a number from one tenth to twenty."}
    if not _is_num(thickness_cm) or thickness_cm < 0 or thickness_cm > 100:
        return {"error": "The thickness must be a number from zero to one hundred."}
    layers = _r5(thickness_cm / hvl_cm)
    reduction = _r5(math.pow(2, layers))
    transmitted = _r5(dose / reduction)
    required_thickness = _r5(max(0, hvl_cm * math.log2(dose / 10)))
    return {"dose": dose, "hvl_cm": hvl_cm, "thickness_cm": thickness_cm, "layers": layers, "reduction": reduction, "transmitted": transmitted, "required_thickness": required_thickness}
def _inputs_phrase(inp):
    return f"A nuclear shielding calculator with dose {_fmt(inp.get('dose'))}, half value layer {_fmt(inp.get('hvl_cm'))} centimetres, thickness {_fmt(inp.get('thickness_cm'))} centimetres"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The layers are {_fmt(inp.get('thickness_cm'))} over {_fmt(inp.get('hvl_cm'))}, which is {_fmt(res['layers'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The layers are {_fmt(inp.get('thickness_cm'))} over {_fmt(inp.get('hvl_cm'))}, which is {_fmt(res['layers'])}.", f"The reduction is two to the power of {_fmt(res['layers'])}, which is {_fmt(res['reduction'])}.", f"The transmitted dose is {_fmt(inp.get('dose'))} over {_fmt(res['reduction'])}, which is {_fmt(res['transmitted'])}."]
def alt_line(inp, res):
    return f"Check the transmitted dose the other way: the dose over the reduction is {_fmt(_r5(res['dose'] / res['reduction']))}, which is the transmitted dose."
def alt_agrees(inp, res):
    return abs(res['transmitted'] - (res['dose'] / res['reduction'])) <= 0.00001 * max(1, abs(res['transmitted']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"layers {_fmt(res['layers'])}", f"reduction {_fmt(res['reduction'])}", f"transmitted dose {_fmt(res['transmitted'])}", f"required thickness {_fmt(res['required_thickness'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"dose": rng.randrange(100, 1000001) / 100, "hvl_cm": rng.randrange(10, 2001) / 100, "thickness_cm": rng.randrange(0, 10001) / 100}
        res = calc_compute(inp)
        if "error" not in res and res['transmitted'] > 30:
            over += 1
    return f'100 seeded nuclear shielding calculators: {over} with transmitted dose over 30 and {100 - over} at or under it.'

inputs = {'dose': 1000, 'hvl_cm': 5, 'thickness_cm': 25}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

