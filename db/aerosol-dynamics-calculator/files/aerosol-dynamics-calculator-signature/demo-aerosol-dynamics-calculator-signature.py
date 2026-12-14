"""Demo program for the Aerosol Dynamics Calculator Database (aerosol-dynamics-calculator-signature).
Run: python3 demo-aerosol-dynamics-calculator-signature.py
The calculator computes from the numbers given.
"""
# aerosol-dynamics-calculator-signature record 1: What A Aerosol Dynamics Calculator Is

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
    d = inp.get("particle_diameter_um")
    rho = inp.get("particle_density_kg_m3")
    if not _is_num(d) or d <= 0 or d > 1000:
        return {"error": "The particle diameter must be a number greater than zero and no more than one thousand."}
    if not _is_num(rho) or rho <= 0 or rho > 10000:
        return {"error": "The particle density must be a number greater than zero and no more than ten thousand."}
    v = _r5(9.81 * (d * 1e-6) ** 2 * (rho - 1.2) / (18 * 1.81e-5) * 1000)
    vmh = _r5(v * 0.0036)
    time100 = _r5(100000 / v) if v > 0 else 0
    dnm = _r5(d * 1000)
    return {"particle_diameter_um": d, "particle_density_kg_m3": rho,
            "settling_velocity_mm_s": v, "settling_velocity_m_h": vmh,
            "time_to_fall_100m_s": time100, "diameter_nm": dnm}
def _inputs_phrase(inp):
    return f"a speck {_fmt(inp.get('particle_diameter_um'))} micrometres wide with a density of {_fmt(inp.get('particle_density_kg_m3'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The settling velocity is nine point eight one times {_fmt(inp.get('particle_diameter_um'))} times ten to the minus six squared times {_fmt(inp.get('particle_density_kg_m3'))} minus one point two, over eighteen times one point eight one times ten to the minus five, times one thousand, which is {_fmt(res['settling_velocity_mm_s'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The settling velocity is nine point eight one times {_fmt(inp.get('particle_diameter_um'))} times ten to the minus six squared times {_fmt(inp.get('particle_density_kg_m3'))} minus one point two, over eighteen times one point eight one times ten to the minus five, times one thousand, which is {_fmt(res['settling_velocity_mm_s'])}." , f"The settling velocity in metres per hour is {_fmt(res['settling_velocity_mm_s'])} times zero point zero zero three six, which is {_fmt(res['settling_velocity_m_h'])}." , f"The time to fall one hundred metres is one hundred thousand over {_fmt(res['settling_velocity_mm_s'])}, which is {_fmt(res['time_to_fall_100m_s'])}." ]
def alt_line(inp, res):
    return f"Check the velocity the other way: the velocity in metres per hour over zero point zero zero three six is {_fmt(_r5(res['settling_velocity_m_h'] / 0.0036))}, near the velocity in millimetres per second." 
def alt_agrees(inp, res):
    return abs(res["settling_velocity_m_h"] / 0.0036 - res["settling_velocity_mm_s"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"settling velocity {_fmt(res['settling_velocity_mm_s'])}", f"settling velocity per hour {_fmt(res['settling_velocity_m_h'])}", f"time to fall one hundred metres {_fmt(res['time_to_fall_100m_s'])}", f"diameter in nanometres {_fmt(res['diameter_nm'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(1, 100001) / 100
        rho = rng.randrange(1, 1000001) / 100
        v = 9.81 * (d * 1e-6) ** 2 * (rho - 1.2) / (18 * 1.81e-5) * 1000
        if v > 1:
            over += 1
    return f'100 seeded specks: {over} settling faster than one millimetre per second and {100 - over} at or under it.'

inputs = {'particle_diameter_um': 10, 'particle_density_kg_m3': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

