"""Demo program for the Dark Energy Model Calculator Database (dark-energy-model-calculator-signature).
Run: python3 demo-dark-energy-model-calculator-signature.py
The calculator computes from the numbers given.
"""
# dark-energy-model-calculator-signature record 1: What A Dark Energy Model Calculator Is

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
    om = inp.get("omega_m")
    ol = inp.get("omega_l")
    H = inp.get("hubble")
    z = inp.get("redshift")
    if not _is_num(om) or om < 0 or om > 1:
        return {"error": "The matter density must be a number from zero to one."}
    if not _is_num(ol) or ol < 0 or ol > 1:
        return {"error": "The dark energy density must be a number from zero to one."}
    if not _is_num(H) or H < 25 or H > 200:
        return {"error": "The Hubble constant must be a number from twenty-five to two hundred."}
    if not _is_num(z) or z < 0 or z > 10:
        return {"error": "The redshift must be a number from zero to ten."}
    ok = _r5(1 - om - ol)
    q0 = _r5(om / 2 - ol)
    hz = _r5(H * math.sqrt(om * (1 + z) * (1 + z) * (1 + z) + ol))
    ht = _r5(977.8 / H)
    return {"omega_m": om, "omega_l": ol, "hubble": H, "redshift": z,
            "omega_k": ok, "q0": q0, "hubble_z": hz,
            "hubble_time_gyr": ht}
def _inputs_phrase(inp):
    return f"a universe with matter {_fmt(inp.get('omega_m'))} and dark energy {_fmt(inp.get('omega_l'))}, Hubble {_fmt(inp.get('hubble'))}, at redshift {_fmt(inp.get('redshift'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The curvature is one minus {_fmt(inp.get('omega_m'))} minus {_fmt(inp.get('omega_l'))}, which is {_fmt(res['omega_k'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The curvature is one minus {_fmt(inp.get('omega_m'))} minus {_fmt(inp.get('omega_l'))}, which is {_fmt(res['omega_k'])}." , f"The deceleration is {_fmt(inp.get('omega_m'))} over two minus {_fmt(inp.get('omega_l'))}, which is {_fmt(res['q0'])}." , f"The Hubble time is nine hundred and seventy-seven point eight over {_fmt(inp.get('hubble'))}, which is {_fmt(res['hubble_time_gyr'])} billion years." ]
def alt_line(inp, res):
    return f"Check the densities the other way: the matter plus dark energy plus curvature is {_fmt(_r5(res['omega_m'] + res['omega_l'] + res['omega_k']))}, which is one." 
def alt_agrees(inp, res):
    return abs((res["omega_m"] + res["omega_l"] + res["omega_k"]) - 1) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"curvature {_fmt(res['omega_k'])}", f"deceleration {_fmt(res['q0'])}", f"Hubble at redshift {_fmt(res['hubble_z'])}", f"Hubble time {_fmt(res['hubble_time_gyr'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        om = rng.randrange(0, 101) / 100
        if om > 0.3:
            over += 1
    return f'100 seeded universes: {over} with a matter density over three tenths and {100 - over} at or under it.'

inputs = {'omega_m': 0.3, 'omega_l': 0.4, 'hubble': 70, 'redshift': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

