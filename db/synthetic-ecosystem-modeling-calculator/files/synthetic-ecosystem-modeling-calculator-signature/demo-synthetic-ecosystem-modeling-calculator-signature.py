"""Demo program for the Synthetic Ecosystem Modeling Calculator Database (synthetic-ecosystem-modeling-calculator-signature).
Run: python3 demo-synthetic-ecosystem-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# synthetic-ecosystem-modeling-calculator-signature record 1: What A Synthetic Ecosystem Modeling Calculator Is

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
    species = inp.get("species")
    niches = inp.get("niches")
    flows = inp.get("flows")
    models = inp.get("models")
    if not _is_whole(species) or species < 2 or species > 1000:
        return {"error": "The species count must be a whole number from two to one thousand."}
    if not _is_whole(niches) or niches < 2 or niches > 100:
        return {"error": "The niche count must be a whole number from two to one hundred."}
    if not _is_whole(flows) or flows < 2 or flows > 100000:
        return {"error": "The flow count must be a whole number from two to one hundred thousand."}
    if not _is_whole(models) or models < 2 or models > 100:
        return {"error": "The model count must be a whole number from two to one hundred."}
    species_per_niche = _r5(inp.get("species") / inp.get("niches") if inp.get("niches") > 0 else 0)
    flows_per_species = _r5(inp.get("flows") / inp.get("species") if inp.get("species") > 0 else 0)
    models_per_niche = _r5(inp.get("models") / inp.get("niches") if inp.get("niches") > 0 else 0)
    total_elements = _r5(inp.get("species") + inp.get("flows"))
    return {"species": species, "niches": niches, "flows": flows, "models": models, "species_per_niche": species_per_niche, "flows_per_species": flows_per_species, "models_per_niche": models_per_niche, "total_elements": total_elements}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('species'))}, {_fmt(inp.get('niches'))}, {_fmt(inp.get('flows'))}, and {_fmt(inp.get('models'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The species per niche is {_fmt(res['species_per_niche'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The species per niche are the species over the niches, which is {_fmt(res['species_per_niche'])}." , f"The flows per species are the flows over the species, which is {_fmt(res['flows_per_species'])}." , f"The models per niche are the models over the niches, which is {_fmt(res['models_per_niche'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the species per niche times the niches gives {_fmt(_r5(res['species_per_niche'] * (inp.get('niches'))))} which is the species count." 
def alt_agrees(inp, res):
    return abs(_r5(res['species_per_niche'] * (inp.get('niches'))) - (inp.get('species'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"species per niche {_fmt(res['species_per_niche'])}", f"flows per species {_fmt(res['flows_per_species'])}", f"models per niche {_fmt(res['models_per_niche'])}", f"total elements {_fmt(res['total_elements'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'species': rng.randrange(2, 1001), 'niches': rng.randrange(2, 101), 'flows': rng.randrange(2, 100001), 'models': rng.randrange(2, 101)}
        res = calc_compute(vs)
        if "error" not in res and res["species_per_niche"] > 5.0:
            over += 1
    return f'100 seeded sets: {over} have a species per niche above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'species': 60, 'niches': 12, 'flows': 600, 'models': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

