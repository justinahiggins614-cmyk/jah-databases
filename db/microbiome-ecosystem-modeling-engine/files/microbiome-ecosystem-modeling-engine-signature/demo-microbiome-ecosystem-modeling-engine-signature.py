"""Demo program for the Microbiome Ecosystem Modeling Engine Database (microbiome-ecosystem-modeling-engine-signature).
Run: python3 demo-microbiome-ecosystem-modeling-engine-signature.py
The calculator computes from the numbers given.
"""
# microbiome-ecosystem-modeling-engine-signature record 1: What A Microbiome Ecosystem Modeling Engine Is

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
    samples = inp.get("samples")
    genes = inp.get("genes")
    sites = inp.get("sites")
    if not _is_whole(species) or species < 2 or species > 1000:
        return {"error": "The species count must be a whole number from two to one thousand."}
    if not _is_whole(samples) or samples < 2 or samples > 10000:
        return {"error": "The sample count must be a whole number from two to ten thousand."}
    if not _is_whole(genes) or genes < 2 or genes > 100000:
        return {"error": "The gene count must be a whole number from two to one hundred thousand."}
    if not _is_whole(sites) or sites < 2 or sites > 100:
        return {"error": "The site count must be a whole number from two to one hundred."}
    species_per_site = _r5(inp.get("species") / inp.get("sites") if inp.get("sites") > 0 else 0)
    genes_per_species = _r5(inp.get("genes") / inp.get("species") if inp.get("species") > 0 else 0)
    samples_per_site = _r5(inp.get("samples") / inp.get("sites") if inp.get("sites") > 0 else 0)
    total_counts = _r5(inp.get("species") + inp.get("samples"))
    return {"species": species, "samples": samples, "genes": genes, "sites": sites, "species_per_site": species_per_site, "genes_per_species": genes_per_species, "samples_per_site": samples_per_site, "total_counts": total_counts}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('species'))}, {_fmt(inp.get('samples'))}, {_fmt(inp.get('genes'))}, and {_fmt(inp.get('sites'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The species per site is {_fmt(res['species_per_site'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The species per site are the species over the sites, which is {_fmt(res['species_per_site'])}." , f"The genes per species are the genes over the species, which is {_fmt(res['genes_per_species'])}." , f"The samples per site are the samples over the sites, which is {_fmt(res['samples_per_site'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the species per site times the sites gives {_fmt(_r5(res['species_per_site'] * (inp.get('sites'))))} which is the species count." 
def alt_agrees(inp, res):
    return abs(_r5(res['species_per_site'] * (inp.get('sites'))) - (inp.get('species'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"species per site {_fmt(res['species_per_site'])}", f"genes per species {_fmt(res['genes_per_species'])}", f"samples per site {_fmt(res['samples_per_site'])}", f"total counts {_fmt(res['total_counts'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'species': rng.randrange(2, 1001), 'samples': rng.randrange(2, 10001), 'genes': rng.randrange(2, 100001), 'sites': rng.randrange(2, 101)}
        res = calc_compute(vs)
        if "error" not in res and res["species_per_site"] > 20.0:
            over += 1
    return f'100 seeded sets: {over} have a species per site above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'species': 200, 'samples': 1000, 'genes': 20000, 'sites': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

