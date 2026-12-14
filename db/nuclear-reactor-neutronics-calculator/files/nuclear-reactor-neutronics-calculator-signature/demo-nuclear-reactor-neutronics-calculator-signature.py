"""Demo program for the Nuclear Reactor Neutronics Calculator Database (nuclear-reactor-neutronics-calculator-signature).
Run: python3 demo-nuclear-reactor-neutronics-calculator-signature.py
The calculator computes from the numbers given.
"""
# nuclear-reactor-neutronics-calculator-signature record 1: What A Nuclear Reactor Neutronics Calculator Is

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
    fission_neutrons = inp.get("fission_neutrons")
    absorption = inp.get("absorption")
    leakage = inp.get("leakage")
    if not _is_num(fission_neutrons) or fission_neutrons < 1 or fission_neutrons > 10:
        return {"error": "The fission neutrons must be a number from one to ten."}
    if not _is_num(absorption) or absorption < 0.1 or absorption > 5:
        return {"error": "The absorption must be a number from one tenth to five."}
    if not _is_num(leakage) or leakage < 0 or leakage > 2:
        return {"error": "The leakage must be a number from zero to two."}
    k_eff = _r5(fission_neutrons / (absorption + leakage))
    reactivity = _r5((k_eff - 1) / k_eff)
    neutrons_produced = _r5(fission_neutrons * 100)
    neutrons_lost = _r5((absorption + leakage) * 100)
    return {"fission_neutrons": fission_neutrons, "absorption": absorption, "leakage": leakage, "k_eff": k_eff, "reactivity": reactivity, "neutrons_produced": neutrons_produced, "neutrons_lost": neutrons_lost}
def _inputs_phrase(inp):
    return f"A nuclear reactor neutronics calculator with fission neutrons {_fmt(inp.get('fission_neutrons'))}, absorption {_fmt(inp.get('absorption'))}, leakage {_fmt(inp.get('leakage'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The multiplication factor is {_fmt(inp.get('fission_neutrons'))} over {_fmt(inp.get('absorption'))} plus {_fmt(inp.get('leakage'))}, which is {_fmt(res['k_eff'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The multiplication factor is {_fmt(inp.get('fission_neutrons'))} over {_fmt(inp.get('absorption'))} plus {_fmt(inp.get('leakage'))}, which is {_fmt(res['k_eff'])}.", f"The reactivity is {_fmt(res['k_eff'])} minus one over {_fmt(res['k_eff'])}, which is {_fmt(res['reactivity'])}.", f"The neutrons produced are {_fmt(inp.get('fission_neutrons'))} times one hundred, which is {_fmt(res['neutrons_produced'])}."]
def alt_line(inp, res):
    return f"Check the multiplication factor the other way: the fission neutrons over the absorption plus the leakage is {_fmt(_r5(res['fission_neutrons'] / (res['absorption'] + res['leakage'])))}, which is the multiplication factor."
def alt_agrees(inp, res):
    return abs(res['k_eff'] - (res['fission_neutrons'] / (res['absorption'] + res['leakage']))) <= 0.00001 * max(1, abs(res['k_eff']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"multiplication factor {_fmt(res['k_eff'])}", f"reactivity {_fmt(res['reactivity'])}", f"neutrons produced {_fmt(res['neutrons_produced'])}", f"neutrons lost {_fmt(res['neutrons_lost'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"fission_neutrons": rng.randrange(100, 1001) / 100, "absorption": rng.randrange(10, 501) / 100, "leakage": rng.randrange(0, 201) / 100}
        res = calc_compute(inp)
        if "error" not in res and res['k_eff'] > 1:
            over += 1
    return f'100 seeded nuclear reactor neutronics calculators: {over} with multiplication factor over 1 and {100 - over} at or under it.'

inputs = {'fission_neutrons': 2.5, 'absorption': 1, 'leakage': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

