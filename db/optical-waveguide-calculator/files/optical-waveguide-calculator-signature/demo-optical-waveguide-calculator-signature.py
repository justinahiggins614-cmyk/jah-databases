"""Demo program for the Optical Waveguide Calculator Database (optical-waveguide-calculator-signature).
Run: python3 demo-optical-waveguide-calculator-signature.py
The calculator computes from the numbers given.
"""
# optical-waveguide-calculator-signature record 1: What An Optical Waveguide Calculator Is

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
    core = inp.get("core_index")
    clad = inp.get("cladding_index")
    W = inp.get("width_um")
    lam = inp.get("wavelength_nm")
    if not _is_num(core) or core < 0.5 or core > 5:
        return {"error": "The core index must be a number from one half to five."}
    if not _is_num(clad) or clad < 0.5 or clad > 5:
        return {"error": "The cladding index must be a number from one half to five."}
    if not _is_num(W) or W < 0.1 or W > 100:
        return {"error": "The width must be a number from one tenth to one hundred."}
    if not _is_num(lam) or lam < 100 or lam > 10000:
        return {"error": "The wavelength must be a number from one hundred to ten thousand."}
    if clad >= core:
        return {"error": "The cladding index must be below the core index."}
    na = _r5(math.sqrt(core * core - clad * clad))
    V = _r5((2 * math.pi * (W / 2) / (lam / 1000)) * na)
    modes = _r5(V * V / 2)
    crit = _r5(math.degrees(math.asin(clad / core)))
    return {"core_index": core, "cladding_index": clad, "width_um": W, "wavelength_nm": lam,
            "numerical_aperture": na, "v_number": V, "modes": modes,
            "critical_angle_deg": crit}
def _inputs_phrase(inp):
    return f"a guide with a core of {_fmt(inp.get('core_index'))} and a cladding of {_fmt(inp.get('cladding_index'))}, {_fmt(inp.get('width_um'))} wide, at {_fmt(inp.get('wavelength_nm'))} nanometres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The numerical aperture is the root of the core squared minus the cladding squared, which is {_fmt(res['numerical_aperture'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The numerical aperture is the root of {_fmt(inp.get('core_index'))} squared minus {_fmt(inp.get('cladding_index'))} squared, which is {_fmt(res['numerical_aperture'])}." , f"The V number is two pi times {_fmt(inp.get('width_um'))} over two over {_fmt(inp.get('wavelength_nm'))} in micrometres times {_fmt(res['numerical_aperture'])}, which is {_fmt(res['v_number'])}." , f"The modes are {_fmt(res['v_number'])} squared over two, which is {_fmt(res['modes'])}." ]
def alt_line(inp, res):
    return f"Check the critical angle the other way: the arcsine of {_fmt(inp.get('cladding_index'))} over {_fmt(inp.get('core_index'))}, in degrees, is {_fmt(_r5(math.degrees(math.asin(inp.get('cladding_index') / inp.get('core_index')))))}, which is the critical angle." 
def alt_agrees(inp, res):
    return abs(res["critical_angle_deg"] - math.degrees(math.asin(inp["cladding_index"] / inp["core_index"]))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"numerical aperture {_fmt(res['numerical_aperture'])}", f"V number {_fmt(res['v_number'])}", f"modes {_fmt(res['modes'])}", f"critical angle {_fmt(res['critical_angle_deg'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        core = rng.randrange(5, 51) / 10
        clad = rng.randrange(5, 51) / 10
        if clad < core and math.sqrt(core * core - clad * clad) > 0.5:
            over += 1
    return f'100 seeded guides: {over} with an aperture over one half and {100 - over} at or under it.'

inputs = {'core_index': 1.5, 'cladding_index': 1.45, 'width_um': 5, 'wavelength_nm': 1550}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

