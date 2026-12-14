"""Demo program for the Chemical Speciation Calculator Database (chemical-speciation-calculator-signature).
Run: python3 demo-chemical-speciation-calculator-signature.py
The calculator computes from the numbers given.
"""
# chemical-speciation-calculator-signature record 1: What A Chemical Speciation Calculator Is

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
    ph = inp.get("ph")
    pka = inp.get("pka")
    tot = inp.get("total_concentration")
    if not _is_num(ph) or ph < 0 or ph > 14:
        return {"error": "The pH must be a number from zero to fourteen."}
    if not _is_num(pka) or pka < 0 or pka > 14:
        return {"error": "The pKa must be a number from zero to fourteen."}
    if not _is_num(tot) or tot < 0.001 or tot > 1:
        return {"error": "The total concentration must be a number from one thousandth to one."}
    a_ha = _r5(1 / (1 + 10 ** (ph - pka)))
    a_a = _r5(1 - a_ha)
    c_ha = _r5(tot * a_ha)
    c_a = _r5(tot * a_a)
    return {"ph": ph, "pka": pka, "total_concentration": tot,
            "alpha_ha": a_ha, "alpha_a": a_a,
            "conc_ha": c_ha, "conc_a": c_a}
def _inputs_phrase(inp):
    return f"a pH of {_fmt(inp.get('ph'))}, a pKa of {_fmt(inp.get('pka'))}, and a total concentration of {_fmt(inp.get('total_concentration'))} moles per liter" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The acid fraction is {_fmt(res['alpha_ha'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The acid fraction is one over one plus ten to the pH minus the pKa, which is {_fmt(res['alpha_ha'])}." , f"The anion fraction is {_fmt(res['alpha_a'])}." , f"The acid concentration is {_fmt(res['conc_ha'])} moles per liter, and the anion concentration is {_fmt(res['conc_a'])} moles per liter." ]
def alt_line(inp, res):
    return f"Check the split the other way: the acid fraction plus the anion fraction is {_fmt(_r5(res['alpha_ha'] + res['alpha_a']))}, which is one." 
def alt_agrees(inp, res):
    return abs(res["alpha_ha"] + res["alpha_a"] - 1) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"acid fraction {_fmt(res['alpha_ha'])}", f"anion fraction {_fmt(res['alpha_a'])}", f"acid concentration {_fmt(res['conc_ha'])}", f"anion concentration {_fmt(res['conc_a'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        ph = rng.randrange(0, 1401) / 100
        pka = rng.randrange(0, 1401) / 100
        if 1 / (1 + 10 ** (ph - pka)) > 0.5:
            over += 1
    return f'100 seeded speciations: {over} are mostly acid and {100 - over} are mostly anion.'

inputs = {'ph': 7, 'pka': 4.76, 'total_concentration': 0.1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

