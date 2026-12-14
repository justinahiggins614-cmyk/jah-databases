"""Demo program for the Cosmological Parameter Calculator Database (cosmological-parameter-calculator-signature).
Run: python3 demo-cosmological-parameter-calculator-signature.py
The calculator computes from the numbers given.
"""
# cosmological-parameter-calculator-signature record 1: What A Cosmological Parameter Calculator Is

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
    H = inp.get("hubble")
    rho = inp.get("density")
    om = inp.get("omega_m")
    if not _is_num(H) or H < 25 or H > 200:
        return {"error": "The Hubble constant must be a number from twenty-five to two hundred."}
    if not _is_num(rho) or rho < 0.1 or rho > 100:
        return {"error": "The density must be a number from one tenth to one hundred."}
    if not _is_num(om) or om < 0.01 or om > 2:
        return {"error": "The matter density must be a number from one hundredth to two."}
    ht = _r5(977.8 / H)
    crit = _r5(3 * (H * 1000 / 3.0857e22) * (H * 1000 / 3.0857e22) / (8 * math.pi * 6.674e-11) / 1e-27)
    omega_total = _r5(rho / crit)
    age = _r5(ht * 2 / (3 * math.sqrt(om)))
    return {"hubble": H, "density": rho, "omega_m": om,
            "hubble_time_gyr": ht, "critical_density": crit,
            "omega_total": omega_total, "age_gyr": age}
def _inputs_phrase(inp):
    return f"a universe with Hubble {_fmt(inp.get('hubble'))}, density {_fmt(inp.get('density'))}, and matter {_fmt(inp.get('omega_m'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The Hubble time is nine hundred and seventy-seven point eight over {_fmt(inp.get('hubble'))}, which is {_fmt(res['hubble_time_gyr'])} billion years." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The Hubble time is nine hundred and seventy-seven point eight over {_fmt(inp.get('hubble'))}, which is {_fmt(res['hubble_time_gyr'])} billion years." , f"The critical density is three times the Hubble rate squared over eight pi times the gravitational constant, which is {_fmt(res['critical_density'])}." , f"The age is {_fmt(res['hubble_time_gyr'])} times two over three times the square root of {_fmt(inp.get('omega_m'))}, which is {_fmt(res['age_gyr'])} billion years." ]
def alt_line(inp, res):
    return f"Check the Hubble time the other way: the Hubble time times the Hubble constant is {_fmt(_r5(res['hubble_time_gyr'] * res['hubble']))}, which is nine hundred and seventy-seven point eight." 
def alt_agrees(inp, res):
    return abs(res["hubble_time_gyr"] * res["hubble"] - 977.8) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"Hubble time {_fmt(res['hubble_time_gyr'])}", f"critical density {_fmt(res['critical_density'])}", f"total density {_fmt(res['omega_total'])}", f"age {_fmt(res['age_gyr'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        H = rng.randrange(50, 101)
        if H > 70:
            over += 1
    return f'100 seeded universes: {over} with a Hubble constant over seventy and {100 - over} at or under it.'

inputs = {'hubble': 70, 'density': 2.76, 'omega_m': 0.3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

