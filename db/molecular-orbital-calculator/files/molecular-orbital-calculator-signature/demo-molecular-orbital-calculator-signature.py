"""Demo program for the Molecular Orbital Calculator Database (molecular-orbital-calculator-signature).
Run: python3 demo-molecular-orbital-calculator-signature.py
The calculator computes from the numbers given.
"""
# molecular-orbital-calculator-signature record 1: What A Molecular Orbital Calculator Is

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
    bonding = inp.get("bonding")
    antibonding = inp.get("antibonding")
    gap = inp.get("gap")
    if not _is_whole(bonding) or bonding < 0 or bonding > 20:
        return {"error": "The bonding electrons must be a whole number in its working range."}
    if not _is_whole(antibonding) or antibonding < 0 or antibonding > 20:
        return {"error": "The antibonding electrons must be a whole number in its working range."}
    if not _is_num(gap) or gap < 0.1 or gap > 20:
        return {"error": "The energy gap must be a number in its working range."}
    bond_order = _r5((bonding - antibonding) / 2)
    total_electrons = _r5(bonding + antibonding)
    excitation_energy = _r5(gap)
    wavelength = _r5(1240 / gap)
    return {"bonding": int(bonding), "antibonding": int(antibonding), "gap": gap, "bond_order": bond_order, "total_electrons": total_electrons, "excitation_energy": excitation_energy, "wavelength": wavelength}
def _inputs_phrase(inp):
    return f"a molecular orbital of {_fmt(inp.get('bonding'))} electrons, {_fmt(inp.get('antibonding'))} electrons and {_fmt(inp.get('gap'))} electronvolts" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The wavelength from these inputs is {_fmt(res['wavelength'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The bond order is {_fmt(inp.get('bonding'))} minus {_fmt(inp.get('antibonding'))} over two, which is {_fmt(res['bond_order'])}." , f"The total electrons are {_fmt(inp.get('bonding'))} plus {_fmt(inp.get('antibonding'))}, which is {_fmt(res['total_electrons'])}." , f"The wavelength is twelve hundred and forty over {_fmt(inp.get('gap'))}, which is {_fmt(res['wavelength'])}." ]
def alt_line(inp, res):
    return f"Check the wavelength the other way: {_fmt(_r5(1240 / res['gap']))} from the rounded measures, which is the wavelength." 
def alt_agrees(inp, res):
    return abs(res["wavelength"] - _r5(1240 / res['gap'])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"bond order {_fmt(res['bond_order'])}", f"total electrons {_fmt(res['total_electrons'])}", f"excitation energy {_fmt(res['excitation_energy'])}", f"wavelength {_fmt(res['wavelength'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(0, 21)
        v1 = rng.randrange(0, 21)
        v2 = rng.randrange(10, 2001) / 100
        r = calc_compute({"bonding": v0, "antibonding": v1, "gap": v2})
        if 'bond_order' in r and r['bond_order'] > 1:
            over += 1
    return f'100 seeded molecular orbital calculators: {over} with a bond order over one and {100 - over} at or under it.'

inputs = {'bonding': 8, 'antibonding': 2, 'gap': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

