"""Demo program for the Magnetic Confinement Calculator Database (magnetic-confinement-calculator-signature).
Run: python3 demo-magnetic-confinement-calculator-signature.py
The calculator computes from the numbers given.
"""
# magnetic-confinement-calculator-signature record 1: What A Magnetic Confinement Calculator Is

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
    field_t = inp.get("field_t")
    radius_m = inp.get("radius_m")
    temp_kev = inp.get("temp_kev")
    if not _is_num(field_t) or field_t < 0.1 or field_t > 20:
        return {"error": "The field must be a number from one tenth to twenty."}
    if not _is_num(radius_m) or radius_m < 0.1 or radius_m > 10:
        return {"error": "The radius must be a number from one tenth to ten."}
    if not _is_num(temp_kev) or temp_kev < 1 or temp_kev > 100:
        return {"error": "The temperature must be a number from one to one hundred."}
    larmor_radius_m = _r5(0.0144 * math.sqrt(temp_kev * 1000) / field_t)
    beta_pct = _r5(temp_kev / (field_t * field_t) * 2)
    gyro_freq_mhz = _r5(field_t * 15.2)
    confinement_proxy = _r5(radius_m * field_t / math.sqrt(temp_kev))
    return {"field_t": field_t, "radius_m": radius_m, "temp_kev": temp_kev, "larmor_radius_m": larmor_radius_m, "beta_pct": beta_pct, "gyro_freq_mhz": gyro_freq_mhz, "confinement_proxy": confinement_proxy}
def _inputs_phrase(inp):
    return f"A magnetic confinement calculator with field {_fmt(inp.get('field_t'))} teslas, radius {_fmt(inp.get('radius_m'))} metres, temperature {_fmt(inp.get('temp_kev'))} kiloelectronvolts"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The Larmor radius is nought point nought one four four times the square root of {_fmt(inp.get('temp_kev'))} times one thousand, over {_fmt(inp.get('field_t'))}, which is {_fmt(res['larmor_radius_m'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The Larmor radius is nought point nought one four four times the square root of {_fmt(inp.get('temp_kev'))} times one thousand, over {_fmt(inp.get('field_t'))}, which is {_fmt(res['larmor_radius_m'])}.", f"The beta is {_fmt(inp.get('temp_kev'))} over {_fmt(inp.get('field_t'))} squared times two, which is {_fmt(res['beta_pct'])}.", f"The gyro frequency is {_fmt(inp.get('field_t'))} times fifteen point two, which is {_fmt(res['gyro_freq_mhz'])}."]
def alt_line(inp, res):
    return f"Check the Larmor radius the other way: nought point nought one four four times the square root of the temperature times one thousand, over the field is {_fmt(_r5(0.0144 * math.sqrt(res['temp_kev'] * 1000) / res['field_t']))}, which is the Larmor radius."
def alt_agrees(inp, res):
    return abs(res['larmor_radius_m'] - (0.0144 * math.sqrt(res['temp_kev'] * 1000) / res['field_t'])) <= 0.00001 * max(1, abs(res['larmor_radius_m']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"Larmor radius {_fmt(res['larmor_radius_m'])}", f"beta {_fmt(res['beta_pct'])}", f"gyro frequency {_fmt(res['gyro_freq_mhz'])}", f"confinement proxy {_fmt(res['confinement_proxy'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"field_t": rng.randrange(10, 2001) / 100, "radius_m": rng.randrange(10, 1001) / 100, "temp_kev": rng.randrange(100, 10001) / 100}
        res = calc_compute(inp)
        if "error" not in res and res['larmor_radius_m'] > 0.3:
            over += 1
    return f'100 seeded magnetic confinement calculators: {over} with Larmor radius over 0.3 and {100 - over} at or under it.'

inputs = {'field_t': 5, 'radius_m': 2, 'temp_kev': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

