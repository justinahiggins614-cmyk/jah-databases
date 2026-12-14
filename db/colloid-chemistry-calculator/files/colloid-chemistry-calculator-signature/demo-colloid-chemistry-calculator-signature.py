"""Demo program for the Colloid Chemistry Calculator Database (colloid-chemistry-calculator-signature).
Run: python3 demo-colloid-chemistry-calculator-signature.py
The calculator computes from the numbers given.
"""
# colloid-chemistry-calculator-signature record 1: What A Colloid Chemistry Calculator Is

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
    T = inp.get("temperature_k")
    eta = inp.get("viscosity_pa_s")
    r = inp.get("radius_nm")
    if not _is_num(T) or T < 100 or T > 1000:
        return {"error": "The temperature must be a number from one hundred to one thousand."}
    if not _is_num(eta) or eta < 0.0001 or eta > 1:
        return {"error": "The viscosity must be a number from one ten thousandth to one."}
    if not _is_num(r) or r < 1 or r > 1000:
        return {"error": "The radius must be a number from one to one thousand."}
    D = _r5(1.380649e-23 * T * 1e21 / (6 * math.pi * eta * r))
    rms = _r5(math.sqrt(2 * D))
    time = _r5(1 / (2 * D))
    vratio = _r5(eta / 0.001)
    return {"temperature_k": T, "viscosity_pa_s": eta, "radius_nm": r,
            "diffusion_um2_per_s": D, "rms_1s_um": rms,
            "time_1um_s": time, "viscosity_ratio": vratio}
def _inputs_phrase(inp):
    return f"a temperature of {_fmt(inp.get('temperature_k'))} kelvin, a viscosity of {_fmt(inp.get('viscosity_pa_s'))} pascal seconds, and a radius of {_fmt(inp.get('radius_nm'))} nanometers" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The diffusion is {_fmt(res['diffusion_um2_per_s'])} square microns per second." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The diffusion is the Boltzmann constant times the temperature over six pi times the viscosity times the radius, which is {_fmt(res['diffusion_um2_per_s'])} square microns per second." , f"The wandering in one second is {_fmt(res['rms_1s_um'])} microns." , f"The time to cross one micron is {_fmt(res['time_1um_s'])} seconds, and the viscosity ratio is {_fmt(res['viscosity_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the wandering the other way: the square root of twice the diffusion is {_fmt(_r5(math.sqrt(2 * res['diffusion_um2_per_s'])))}, which is the wandering in one second." 
def alt_agrees(inp, res):
    return abs(res["rms_1s_um"] - math.sqrt(2 * res["diffusion_um2_per_s"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"diffusion {_fmt(res['diffusion_um2_per_s'])}", f"wandering in one second {_fmt(res['rms_1s_um'])}", f"time to cross one micron {_fmt(res['time_1um_s'])}", f"viscosity ratio {_fmt(res['viscosity_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        T = rng.randrange(100, 1001)
        eta = rng.randrange(1, 10001) / 10000
        r = rng.randrange(1, 1001)
        D = 1.380649e-23 * T * 1e21 / (6 * math.pi * eta * r)
        if D > 1:
            over += 1
    return f'100 seeded colloids: {over} diffuse more than one square micron per second and {100 - over} diffuse less.'

inputs = {'temperature_k': 300, 'viscosity_pa_s': 0.001, 'radius_nm': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

