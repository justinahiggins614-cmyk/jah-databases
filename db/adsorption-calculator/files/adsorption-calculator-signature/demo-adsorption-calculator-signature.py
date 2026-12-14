"""Demo program for the Adsorption Calculator Database (adsorption-calculator-signature).
Run: python3 demo-adsorption-calculator-signature.py
The calculator computes from the numbers given.
"""
# adsorption-calculator-signature record 1: What A Adsorption Calculator Is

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
    qmax = inp.get("max_capacity_mg_per_g")
    K = inp.get("langmuir_constant_l_per_mg")
    C = inp.get("concentration_mg_per_l")
    m = inp.get("adsorbent_mass_g")
    if not _is_num(qmax) or qmax < 10 or qmax > 500:
        return {"error": "The maximum capacity must be a number from ten to five hundred."}
    if not _is_num(K) or K < 0.001 or K > 1:
        return {"error": "The Langmuir constant must be a number from one thousandth to one."}
    if not _is_num(C) or C < 0.1 or C > 100:
        return {"error": "The concentration must be a number from one tenth to one hundred."}
    if not _is_num(m) or m < 0.1 or m > 100:
        return {"error": "The adsorbent mass must be a number from one tenth to one hundred."}
    kc = _r5(K * C)
    q = _r5(qmax * kc / (1 + kc))
    frac = _r5(q / qmax)
    ads = _r5(q * m)
    return {"max_capacity_mg_per_g": qmax, "langmuir_constant_l_per_mg": K,
            "concentration_mg_per_l": C, "adsorbent_mass_g": m,
            "kc_product": kc, "capacity_used_mg_per_g": q,
            "fraction_occupied": frac, "adsorbed_mg": ads}
def _inputs_phrase(inp):
    return f"a maximum capacity of {_fmt(inp.get('max_capacity_mg_per_g'))} milligrams per gram, a Langmuir constant of {_fmt(inp.get('langmuir_constant_l_per_mg'))} liters per milligram, a concentration of {_fmt(inp.get('concentration_mg_per_l'))} milligrams per liter, and an adsorbent mass of {_fmt(inp.get('adsorbent_mass_g'))} grams" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The capacity used is {_fmt(res['capacity_used_mg_per_g'])} milligrams per gram." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The constant times the concentration is {_fmt(res['kc_product'])}." , f"The capacity used is the maximum capacity times that product over one plus that product, which is {_fmt(res['capacity_used_mg_per_g'])} milligrams per gram." , f"The fraction occupied is {_fmt(res['fraction_occupied'])}, and the adsorbed amount is {_fmt(res['adsorbed_mg'])} milligrams." ]
def alt_line(inp, res):
    return f"Check the adsorbed amount the other way: the capacity used times the adsorbent mass is {_fmt(_r5(res['capacity_used_mg_per_g'] * inp.get('adsorbent_mass_g')))}, which is the adsorbed amount." 
def alt_agrees(inp, res):
    return abs(res["adsorbed_mg"] - res["capacity_used_mg_per_g"] * inp.get("adsorbent_mass_g")) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"constant times concentration {_fmt(res['kc_product'])}", f"capacity used {_fmt(res['capacity_used_mg_per_g'])}", f"fraction occupied {_fmt(res['fraction_occupied'])}", f"adsorbed amount {_fmt(res['adsorbed_mg'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        qmax = rng.randrange(10, 501)
        K = rng.randrange(1, 1001) / 1000
        C = rng.randrange(1, 1001) / 10
        q = qmax * K * C / (1 + K * C)
        if q / qmax > 0.5:
            over += 1
    return f'100 seeded adsorbers: {over} fill more than half their surface and {100 - over} fill less.'

inputs = {'max_capacity_mg_per_g': 100, 'langmuir_constant_l_per_mg': 0.05, 'concentration_mg_per_l': 20, 'adsorbent_mass_g': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

