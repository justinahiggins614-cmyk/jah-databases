"""Demo program for the Metabolic Network Discovery Engine Database (metabolic-network-discovery-engine-signature).
Run: python3 demo-metabolic-network-discovery-engine-signature.py
The calculator computes from the numbers given.
"""
# metabolic-network-discovery-engine-signature record 1: What A Metabolic Network Discovery Engine Is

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
    metabolites = inp.get("metabolites")
    reactions = inp.get("reactions")
    enzymes = inp.get("enzymes")
    fluxes = inp.get("fluxes")
    if not _is_whole(metabolites) or metabolites < 2 or metabolites > 10000:
        return {"error": "The metabolite count must be a whole number from two to ten thousand."}
    if not _is_whole(reactions) or reactions < 2 or reactions > 100000:
        return {"error": "The reaction count must be a whole number from two to one hundred thousand."}
    if not _is_whole(enzymes) or enzymes < 2 or enzymes > 10000:
        return {"error": "The enzyme count must be a whole number from two to ten thousand."}
    if not _is_whole(fluxes) or fluxes < 2 or fluxes > 100000:
        return {"error": "The flux count must be a whole number from two to one hundred thousand."}
    reactions_per_metabolite = _r5(inp.get("reactions") / inp.get("metabolites") if inp.get("metabolites") > 0 else 0)
    enzymes_per_metabolite = _r5(inp.get("enzymes") / inp.get("metabolites") if inp.get("metabolites") > 0 else 0)
    fluxes_per_reaction = _r5(inp.get("fluxes") / inp.get("reactions") if inp.get("reactions") > 0 else 0)
    total_flow = _r5(inp.get("fluxes") + inp.get("reactions"))
    return {"metabolites": metabolites, "reactions": reactions, "enzymes": enzymes, "fluxes": fluxes, "reactions_per_metabolite": reactions_per_metabolite, "enzymes_per_metabolite": enzymes_per_metabolite, "fluxes_per_reaction": fluxes_per_reaction, "total_flow": total_flow}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('metabolites'))}, {_fmt(inp.get('reactions'))}, {_fmt(inp.get('enzymes'))}, and {_fmt(inp.get('fluxes'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The reactions per metabolite is {_fmt(res['reactions_per_metabolite'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The reactions per metabolite are the reactions over the metabolites, which is {_fmt(res['reactions_per_metabolite'])}." , f"The enzymes per metabolite are the enzymes over the metabolites, which is {_fmt(res['enzymes_per_metabolite'])}." , f"The fluxes per reaction are the fluxes over the reactions, which is {_fmt(res['fluxes_per_reaction'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the reactions per metabolite times the metabolites gives {_fmt(_r5(res['reactions_per_metabolite'] * (inp.get('metabolites'))))} which is the reaction count." 
def alt_agrees(inp, res):
    return abs(_r5(res['reactions_per_metabolite'] * (inp.get('metabolites'))) - (inp.get('reactions'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"reactions per metabolite {_fmt(res['reactions_per_metabolite'])}", f"enzymes per metabolite {_fmt(res['enzymes_per_metabolite'])}", f"fluxes per reaction {_fmt(res['fluxes_per_reaction'])}", f"total flow {_fmt(res['total_flow'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'metabolites': rng.randrange(2, 10001), 'reactions': rng.randrange(2, 100001), 'enzymes': rng.randrange(2, 10001), 'fluxes': rng.randrange(2, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["reactions_per_metabolite"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a reactions per metabolite above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'metabolites': 20, 'reactions': 200, 'enzymes': 40, 'fluxes': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

