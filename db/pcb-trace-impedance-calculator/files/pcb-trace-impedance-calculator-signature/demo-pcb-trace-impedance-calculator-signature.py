"""Demo program for the PCB Trace Impedance Calculator Database (pcb-trace-impedance-calculator-signature).
Run: python3 demo-pcb-trace-impedance-calculator-signature.py
The calculator computes from the numbers given.
"""
# pcb-trace-impedance-calculator-signature record 1: What A PCB Trace Impedance Calculator Is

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
    width_mm = inp.get("width_mm")
    height_mm = inp.get("height_mm")
    er = inp.get("er")
    thickness_mm = inp.get("thickness_mm")
    if not _is_num(width_mm) or width_mm <= 0 or width_mm > 2:
        return {"error": "The trace width must be a number greater than zero and no more than two."}
    if not _is_num(height_mm) or height_mm <= 0 or height_mm > 5:
        return {"error": "The height above ground must be a number greater than zero and no more than five."}
    if not _is_num(er) or er <= 0 or er > 12:
        return {"error": "The relative permittivity must be a number greater than zero and no more than twelve."}
    if not _is_num(thickness_mm) or thickness_mm <= 0 or thickness_mm > 0.2:
        return {"error": "The copper thickness must be a number greater than zero and no more than point two."}
    z0_ohm = _r5(87 / math.sqrt(er + 1.41) * math.log(5.98 * height_mm / (0.8 * width_mm + thickness_mm)))
    cap_pf_cm = _r5(0.67 * (er + 1.41) / math.log(5.98 * height_mm / (0.8 * width_mm + thickness_mm)))
    ind_nh_cm = _r5(0.4 * math.log(5.98 * height_mm / (0.8 * width_mm + thickness_mm)))
    eff_er = _r5((er + 1) / 2 + (er - 1) / 2 * (1 / math.sqrt(1 + 12 * height_mm / width_mm)))
    return {"width_mm": width_mm, "height_mm": height_mm, "er": er, "thickness_mm": thickness_mm, "z0_ohm": z0_ohm, "cap_pf_cm": cap_pf_cm, "ind_nh_cm": ind_nh_cm, "eff_er": eff_er}
def _inputs_phrase(inp):
    return f"a pcb trace impedance with {_fmt(inp.get('width_mm'))} millimetres, {_fmt(inp.get('height_mm'))} millimetres, {_fmt(inp.get('er'))} relative and {_fmt(inp.get('thickness_mm'))} millimetres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The impedance is eighty-seven over the square root of the permittivity plus one point four one, times the log of the height term, which is {_fmt(res['z0_ohm'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The impedance is eighty-seven over the square root of the permittivity plus one point four one, times the log of the height term, which is {_fmt(res['z0_ohm'])}" , f"The capacitance is sixty-seven hundredths times the permittivity plus one point four one over the log of the height term, which is {_fmt(res['cap_pf_cm'])}" , f"The inductance is four tenths times the log of the height term, which is {_fmt(res['ind_nh_cm'])}" ]
def alt_line(inp, res):
    return f"Check the effective permittivity the other way: the permittivity plus one over two plus the permittivity minus one over two times one over the square root of one plus twelve times the height over the width is {_fmt(_r5((res['er'] + 1) / 2 + (res['er'] - 1) / 2 * (1 / math.sqrt(1 + 12 * res['height_mm'] / res['width_mm']))))}, which is the effective permittivity." 
def alt_agrees(inp, res):
    return abs(res["eff_er"] - ((res["er"] + 1) / 2 + (res["er"] - 1) / 2 * (1 / math.sqrt(1 + 12 * res["height_mm"] / res["width_mm"])))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"impedance {_fmt(res['z0_ohm'])}", f"capacitance {_fmt(res['cap_pf_cm'])}", f"inductance {_fmt(res['ind_nh_cm'])}", f"effective permittivity {_fmt(res['eff_er'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['width_mm'] = rng.randrange(int(0.05 * 100), int(2 * 100) + 1) / 100.0
        d['height_mm'] = rng.randrange(int(0.5 * 100), int(5 * 100) + 1) / 100.0
        d['er'] = rng.randrange(int(1 * 100), int(12 * 100) + 1) / 100.0
        d['thickness_mm'] = rng.randrange(int(0.01 * 100), int(0.2 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['z0_ohm'] > 97.6996:
            over += 1
    return f'100 seeded pcb trace impedance: {over} with impedance over {_fmt(97.6996)} and {100 - over} at or under it.'

inputs = {'width_mm': 0.2, 'height_mm': 0.5, 'er': 4.5, 'thickness_mm': 0.035}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

