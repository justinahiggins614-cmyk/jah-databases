"""Demo program for the Topological Quantum Matter Calculator Database (topological-quantum-matter-calculator-signature).
Run: python3 demo-topological-quantum-matter-calculator-signature.py
The calculator computes from the numbers given.
"""
# topological-quantum-matter-calculator-signature record 1: What A Topological Quantum Matter Calculator Is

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
    lattices = inp.get("lattices")
    anyons = inp.get("anyons")
    braids = inp.get("braids")
    gates = inp.get("gates")
    if not _is_whole(lattices) or lattices < 2 or lattices > 1000:
        return {"error": "The lattice count must be a whole number from two to one thousand."}
    if not _is_whole(anyons) or anyons < 2 or anyons > 10000:
        return {"error": "The anyon count must be a whole number from two to ten thousand."}
    if not _is_whole(braids) or braids < 0 or braids > 100000:
        return {"error": "The braid count must be a whole number from zero to one hundred thousand."}
    if not _is_whole(gates) or gates < 0 or gates > 10000:
        return {"error": "The gate count must be a whole number from zero to ten thousand."}
    anyons_per_lattice = _r5(inp.get("anyons") / inp.get("lattices") if inp.get("lattices") > 0 else 0)
    braids_per_anyon = _r5(inp.get("braids") / inp.get("anyons") if inp.get("anyons") > 0 else 0)
    gates_per_braid = _r5(inp.get("gates") / inp.get("braids") if inp.get("braids") > 0 else 0)
    total_parts = _r5(inp.get("lattices") + inp.get("anyons"))
    return {"lattices": lattices, "anyons": anyons, "braids": braids, "gates": gates, "anyons_per_lattice": anyons_per_lattice, "braids_per_anyon": braids_per_anyon, "gates_per_braid": gates_per_braid, "total_parts": total_parts}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('lattices'))}, {_fmt(inp.get('anyons'))}, {_fmt(inp.get('braids'))}, and {_fmt(inp.get('gates'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The anyons per lattice is {_fmt(res['anyons_per_lattice'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The anyons per lattice are the anyons over the lattices, which is {_fmt(res['anyons_per_lattice'])}." , f"The braids per anyon are the braids over the anyons, which is {_fmt(res['braids_per_anyon'])}." , f"The gates per braid are the gates over the braids, which is {_fmt(res['gates_per_braid'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the anyons per lattice times the lattices gives {_fmt(_r5(res['anyons_per_lattice'] * (inp.get('lattices'))))} which is the anyon count." 
def alt_agrees(inp, res):
    return abs(_r5(res['anyons_per_lattice'] * (inp.get('lattices'))) - (inp.get('anyons'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"anyons per lattice {_fmt(res['anyons_per_lattice'])}", f"braids per anyon {_fmt(res['braids_per_anyon'])}", f"gates per braid {_fmt(res['gates_per_braid'])}", f"total parts {_fmt(res['total_parts'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'lattices': rng.randrange(2, 1001), 'anyons': rng.randrange(2, 10001), 'braids': rng.randrange(0, 100001), 'gates': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["anyons_per_lattice"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a anyons per lattice above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'lattices': 10, 'anyons': 1000, 'braids': 10000, 'gates': 5000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

