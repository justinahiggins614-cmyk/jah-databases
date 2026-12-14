"""Demo program for the Crystallization Calculator Database (crystallization-calculator-signature).
Run: python3 demo-crystallization-calculator-signature.py
The calculator computes from the numbers given.
"""
# crystallization-calculator-signature record 1: What A Crystallization Calculator Is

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
    C0 = inp.get("initial_conc_g_per_l")
    Csat = inp.get("saturation_conc_g_per_l")
    C = inp.get("current_conc_g_per_l")
    k = inp.get("growth_constant")
    if not _is_num(C0) or C0 < 1 or C0 > 1000:
        return {"error": "The initial concentration must be a number from one to one thousand."}
    if not _is_num(Csat) or Csat < 0.1 or Csat > 500:
        return {"error": "The saturation concentration must be a number from one tenth to five hundred."}
    if not _is_num(C) or C < 0.1 or C > 1000:
        return {"error": "The current concentration must be a number from one tenth to one thousand."}
    if not _is_num(k) or k < 0.001 or k > 10:
        return {"error": "The growth constant must be a number from one thousandth to ten."}
    if Csat >= C0:
        return {"error": "The saturation concentration must be below the initial concentration."}
    if C <= Csat:
        return {"error": "The current concentration must be above the saturation concentration."}
    yld = _r5((C0 - Csat) / C0 * 100)
    S = _r5(C / Csat)
    G = _r5(k * (S - 1) ** 2)
    cryst = _r5(C0 - Csat)
    return {"initial_conc_g_per_l": C0, "saturation_conc_g_per_l": Csat,
            "current_conc_g_per_l": C, "growth_constant": k,
            "yield_pct": yld, "supersaturation": S, "growth_rate": G,
            "crystallized_g_per_l": cryst}
def _inputs_phrase(inp):
    return f"an initial concentration of {_fmt(inp.get('initial_conc_g_per_l'))} grams per liter, a saturation concentration of {_fmt(inp.get('saturation_conc_g_per_l'))} grams per liter, a current concentration of {_fmt(inp.get('current_conc_g_per_l'))} grams per liter, and a growth constant of {_fmt(inp.get('growth_constant'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The yield is {_fmt(res['yield_pct'])} percent." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The yield is the initial concentration minus the saturation concentration over the initial concentration times one hundred, which is {_fmt(res['yield_pct'])} percent." , f"The supersaturation is the current concentration over the saturation concentration, which is {_fmt(res['supersaturation'])}." , f"The growth rate is {_fmt(res['growth_rate'])}, and the crystallized amount is {_fmt(res['crystallized_g_per_l'])} grams per liter." ]
def alt_line(inp, res):
    return f"Check the crystallized amount the other way: the initial concentration minus the saturation concentration is {_fmt(_r5(inp.get('initial_conc_g_per_l') - inp.get('saturation_conc_g_per_l')))}, which is the crystallized amount." 
def alt_agrees(inp, res):
    return abs(res["crystallized_g_per_l"] - (inp.get("initial_conc_g_per_l") - inp.get("saturation_conc_g_per_l"))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"yield {_fmt(res['yield_pct'])}", f"supersaturation {_fmt(res['supersaturation'])}", f"growth rate {_fmt(res['growth_rate'])}", f"crystallized {_fmt(res['crystallized_g_per_l'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        C0 = rng.randrange(101, 1001)
        Csat = rng.randrange(1, 501) / 10
        C = rng.randrange(1, 10001) / 10
        k = rng.randrange(1, 10001) / 1000
        if Csat >= C0 or C <= Csat:
            continue
        yld = (C0 - Csat) / C0 * 100
        if yld > 50:
            over += 1
    return f'100 seeded crystallizers: {over} yield more than fifty percent and {100 - over} yield less.'

inputs = {'initial_conc_g_per_l': 200, 'saturation_conc_g_per_l': 100, 'current_conc_g_per_l': 150, 'growth_constant': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

