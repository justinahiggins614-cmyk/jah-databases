"""Demo program for the Chemical Solvent Calculator Database (chemical-solvent-calculator-signature).
Run: python3 demo-chemical-solvent-calculator-signature.py
The calculator computes from the numbers given.
"""
# chemical-solvent-calculator-signature record 1: What A Chemical Solvent Calculator Is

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
    solute = inp.get("solute_g")
    sol = inp.get("solubility_g_per_l")
    vol = inp.get("volume_l")
    if not _is_num(solute) or solute < 1 or solute > 10000:
        return {"error": "The solute must be a number from one to ten thousand."}
    if not _is_num(sol) or sol < 0.1 or sol > 1000:
        return {"error": "The solubility must be a number from one tenth to one thousand."}
    if not _is_num(vol) or vol < 0.1 or vol > 100:
        return {"error": "The volume must be a number from one tenth to one hundred."}
    cap = _r5(sol * vol)
    diss = _r5(min(solute, cap))
    undiss = _r5(solute - diss)
    conc = _r5(diss / vol)
    sat = 1 if diss >= cap else 0
    return {"solute_g": solute, "solubility_g_per_l": sol, "volume_l": vol,
            "capacity_g": cap, "dissolved_g": diss, "undissolved_g": undiss,
            "concentration_g_per_l": conc, "saturated": sat}
def _inputs_phrase(inp):
    return f"{_fmt(inp.get('solute_g'))} grams of solute, a solubility of {_fmt(inp.get('solubility_g_per_l'))} grams per liter, and a volume of {_fmt(inp.get('volume_l'))} liters" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The dissolved amount is {_fmt(res['dissolved_g'])} grams." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The capacity is the solubility times the volume, which is {_fmt(res['capacity_g'])} grams." , f"The dissolved amount is the smaller of the solute and the capacity, which is {_fmt(res['dissolved_g'])} grams." , f"The undissolved amount is {_fmt(res['undissolved_g'])} grams, the concentration is {_fmt(res['concentration_g_per_l'])} grams per liter, and the saturated flag is {_fmt(res['saturated'])}." ]
def alt_line(inp, res):
    return f"Check the undissolved amount the other way: the solute minus the dissolved is {_fmt(_r5(inp.get('solute_g') - res['dissolved_g']))}, which is the undissolved amount." 
def alt_agrees(inp, res):
    return abs(res["undissolved_g"] - (inp.get("solute_g") - res["dissolved_g"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"dissolved {_fmt(res['dissolved_g'])}", f"undissolved {_fmt(res['undissolved_g'])}", f"concentration {_fmt(res['concentration_g_per_l'])}", f"saturated {_fmt(res['saturated'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        solute = rng.randrange(1, 10001)
        sol = rng.randrange(1, 10001) / 10
        vol = rng.randrange(1, 1001) / 10
        cap = sol * vol
        diss = min(solute, cap)
        if diss >= cap:
            over += 1
    return f'100 seeded solvents: {over} are saturated and {100 - over} are not.'

inputs = {'solute_g': 500, 'solubility_g_per_l': 50, 'volume_l': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

