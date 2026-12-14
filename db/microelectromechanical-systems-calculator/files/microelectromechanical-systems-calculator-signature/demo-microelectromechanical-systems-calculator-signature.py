"""Demo program for the Microelectromechanical Systems Calculator Database (microelectromechanical-systems-calculator-signature).
Run: python3 demo-microelectromechanical-systems-calculator-signature.py
The calculator computes from the numbers given.
"""
# microelectromechanical-systems-calculator-signature record 1: What A Microelectromechanical Systems Calculator Is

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
    mass_ug = inp.get("mass_ug")
    stiffness_n_m = inp.get("stiffness_n_m")
    force_un = inp.get("force_un")
    damping_ns_m = inp.get("damping_ns_m")
    acceleration_g = inp.get("acceleration_g")
    if not _is_num(mass_ug) or mass_ug <= 0 or mass_ug > 10000:
        return {"error": "The mass must be a number greater than zero and no more than ten thousand."}
    if not _is_num(stiffness_n_m) or stiffness_n_m <= 0 or stiffness_n_m > 10000:
        return {"error": "The stiffness must be a number greater than zero and no more than ten thousand."}
    if not _is_num(force_un) or force_un <= 0 or force_un > 100000:
        return {"error": "The force must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(damping_ns_m) or damping_ns_m <= 0 or damping_ns_m > 10:
        return {"error": "The damping must be a number greater than zero and no more than ten."}
    if not _is_num(acceleration_g) or acceleration_g <= 0 or acceleration_g > 1000:
        return {"error": "The acceleration must be a number greater than zero and no more than one thousand."}
    resonant_freq_hz = _r5(1 / (2 * math.pi) * math.sqrt(stiffness_n_m / (mass_ug * 1e-9)))
    displacement_um = _r5(force_un * 1e-6 / stiffness_n_m * 1e6)
    accel_sensitivity_um_g = _r5(displacement_um / acceleration_g)
    quality_factor = _r5(math.sqrt(stiffness_n_m * mass_ug * 1e-9) / damping_ns_m)
    return {"mass_ug": mass_ug, "stiffness_n_m": stiffness_n_m, "force_un": force_un, "damping_ns_m": damping_ns_m, "acceleration_g": acceleration_g, "resonant_freq_hz": resonant_freq_hz, "displacement_um": displacement_um, "accel_sensitivity_um_g": accel_sensitivity_um_g, "quality_factor": quality_factor}
def _inputs_phrase(inp):
    return f"a microelectromechanical systems with {_fmt(inp.get('mass_ug'))} micrograms, {_fmt(inp.get('stiffness_n_m'))} newtons per metre, {_fmt(inp.get('force_un'))} micronewtons, {_fmt(inp.get('damping_ns_m'))} newton-seconds per metre and {_fmt(inp.get('acceleration_g'))} g" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The resonant frequency is one over two pi times the square root of the stiffness over the mass in kilograms, which is {_fmt(res['resonant_freq_hz'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The resonant frequency is one over two pi times the square root of the stiffness over the mass in kilograms, which is {_fmt(res['resonant_freq_hz'])}" , f"The displacement is the force over the stiffness, in micrometres, which is {_fmt(res['displacement_um'])}" , f"The acceleration sensitivity is the displacement over the acceleration, which is {_fmt(res['accel_sensitivity_um_g'])}" ]
def alt_line(inp, res):
    return f"Check the displacement the other way: the force over the stiffness, in micrometres, is {_fmt(_r5(res['force_un'] * 1e-6 / res['stiffness_n_m'] * 1e6))}, which is the displacement." 
def alt_agrees(inp, res):
    return abs(res["displacement_um"] - res["force_un"] * 1e-6 / res["stiffness_n_m"] * 1e6) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"resonant frequency {_fmt(res['resonant_freq_hz'])}", f"displacement {_fmt(res['displacement_um'])}", f"acceleration sensitivity {_fmt(res['accel_sensitivity_um_g'])}", f"quality factor {_fmt(res['quality_factor'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['mass_ug'] = rng.randrange(int(0.01 * 100), int(10000 * 100) + 1) / 100.0
        d['stiffness_n_m'] = rng.randrange(int(0.01 * 100), int(10000 * 100) + 1) / 100.0
        d['force_un'] = rng.randrange(int(0.01 * 100), int(100000 * 100) + 1) / 100.0
        d['damping_ns_m'] = rng.randrange(int(0.0001 * 100), int(10 * 100) + 1) / 100.0
        d['acceleration_g'] = rng.randrange(int(0.01 * 100), int(1000 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['resonant_freq_hz'] > 5032.92121:
            over += 1
    return f'100 seeded microelectromechanical systems: {over} with resonant frequency over {_fmt(5032.92121)} and {100 - over} at or under it.'

inputs = {'mass_ug': 10, 'stiffness_n_m': 10, 'force_un': 10, 'damping_ns_m': 0.001, 'acceleration_g': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

