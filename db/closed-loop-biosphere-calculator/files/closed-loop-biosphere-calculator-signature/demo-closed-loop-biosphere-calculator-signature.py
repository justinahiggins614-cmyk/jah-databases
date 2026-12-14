"""Demo program for the Closed-Loop Biosphere Calculator Database (closed-loop-biosphere-calculator-signature).
Run: python3 demo-closed-loop-biosphere-calculator-signature.py
The calculator computes from the numbers given.
"""
# closed-loop-biosphere-calculator-signature record 1: What A Closed-Loop Biosphere Calculator Is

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
    domes = inp.get("domes")
    species = inp.get("species")
    cycles = inp.get("cycles")
    oxygen = inp.get("oxygen")
    if not _is_whole(domes) or domes < 2 or domes > 1000:
        return {"error": "The dome count must be a whole number from two to one thousand."}
    if not _is_whole(species) or species < 2 or species > 10000:
        return {"error": "The species count must be a whole number from two to ten thousand."}
    if not _is_whole(cycles) or cycles < 2 or cycles > 10000:
        return {"error": "The cycle count must be a whole number from two to ten thousand."}
    if not _is_whole(oxygen) or oxygen < 2 or oxygen > 1000000:
        return {"error": "The oxygen count must be a whole number from two to one million."}
    species_per_dome = _r5(inp.get("species") / inp.get("domes") if inp.get("domes") > 0 else 0)
    cycles_per_dome = _r5(inp.get("cycles") / inp.get("domes") if inp.get("domes") > 0 else 0)
    oxygen_per_species = _r5(inp.get("oxygen") / inp.get("species") if inp.get("species") > 0 else 0)
    total_flow = _r5(inp.get("oxygen") + inp.get("cycles"))
    return {"domes": domes, "species": species, "cycles": cycles, "oxygen": oxygen, "species_per_dome": species_per_dome, "cycles_per_dome": cycles_per_dome, "oxygen_per_species": oxygen_per_species, "total_flow": total_flow}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('domes'))}, {_fmt(inp.get('species'))}, {_fmt(inp.get('cycles'))}, and {_fmt(inp.get('oxygen'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The species per dome is {_fmt(res['species_per_dome'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The species per dome are the species over the domes, which is {_fmt(res['species_per_dome'])}." , f"The cycles per dome are the cycles over the domes, which is {_fmt(res['cycles_per_dome'])}." , f"The oxygen per species are the oxygen over the species, which is {_fmt(res['oxygen_per_species'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the species per dome times the domes gives {_fmt(_r5(res['species_per_dome'] * (inp.get('domes'))))} which is the species count." 
def alt_agrees(inp, res):
    return abs(_r5(res['species_per_dome'] * (inp.get('domes'))) - (inp.get('species'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"species per dome {_fmt(res['species_per_dome'])}", f"cycles per dome {_fmt(res['cycles_per_dome'])}", f"oxygen per species {_fmt(res['oxygen_per_species'])}", f"total flow {_fmt(res['total_flow'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'domes': rng.randrange(2, 1001), 'species': rng.randrange(2, 10001), 'cycles': rng.randrange(2, 10001), 'oxygen': rng.randrange(2, 1000001)}
        res = calc_compute(vs)
        if "error" not in res and res["species_per_dome"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a species per dome above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'domes': 10, 'species': 100, 'cycles': 200, 'oxygen': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

