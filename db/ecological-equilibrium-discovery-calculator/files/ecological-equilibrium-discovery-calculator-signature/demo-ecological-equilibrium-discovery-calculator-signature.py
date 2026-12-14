"""Demo program for the Ecological Equilibrium Discovery Calculator Database (ecological-equilibrium-discovery-calculator-signature).
Run: python3 demo-ecological-equilibrium-discovery-calculator-signature.py
The calculator computes from the numbers given.
"""
# ecological-equilibrium-discovery-calculator-signature record 1: What An Ecological Equilibrium Discovery Calculator Is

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
    habitats = inp.get("habitats")
    resources = inp.get("resources")
    predators = inp.get("predators")
    if not _is_whole(species) or species < 2 or species > 1000:
        return {"error": "The species count must be a whole number from two to one thousand."}
    if not _is_whole(habitats) or habitats < 2 or habitats > 100:
        return {"error": "The habitat count must be a whole number from two to one hundred."}
    if not _is_whole(resources) or resources < 2 or resources > 100000:
        return {"error": "The resource count must be a whole number from two to one hundred thousand."}
    if not _is_whole(predators) or predators < 2 or predators > 1000:
        return {"error": "The predator count must be a whole number from two to one thousand."}
    species_per_habitat = _r5(inp.get("species") / inp.get("habitats") if inp.get("habitats") > 0 else 0)
    resources_per_species = _r5(inp.get("resources") / inp.get("species") if inp.get("species") > 0 else 0)
    predators_per_species = _r5(inp.get("predators") / inp.get("species") if inp.get("species") > 0 else 0)
    total_links = _r5(inp.get("species") + inp.get("habitats"))
    return {"species": species, "habitats": habitats, "resources": resources, "predators": predators, "species_per_habitat": species_per_habitat, "resources_per_species": resources_per_species, "predators_per_species": predators_per_species, "total_links": total_links}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('species'))}, {_fmt(inp.get('habitats'))}, {_fmt(inp.get('resources'))}, and {_fmt(inp.get('predators'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The species per habitat is {_fmt(res['species_per_habitat'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The species per habitat are the species over the habitats, which is {_fmt(res['species_per_habitat'])}." , f"The resources per species are the resources over the species, which is {_fmt(res['resources_per_species'])}." , f"The predators per species are the predators over the species, which is {_fmt(res['predators_per_species'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the species per habitat times the habitats gives {_fmt(_r5(res['species_per_habitat'] * (inp.get('habitats'))))} which is the species count." 
def alt_agrees(inp, res):
    return abs(_r5(res['species_per_habitat'] * (inp.get('habitats'))) - (inp.get('species'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"species per habitat {_fmt(res['species_per_habitat'])}", f"resources per species {_fmt(res['resources_per_species'])}", f"predators per species {_fmt(res['predators_per_species'])}", f"total links {_fmt(res['total_links'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'species': rng.randrange(2, 1001), 'habitats': rng.randrange(2, 101), 'resources': rng.randrange(2, 100001), 'predators': rng.randrange(2, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["species_per_habitat"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a species per habitat above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'species': 80, 'habitats': 8, 'resources': 1600, 'predators': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

