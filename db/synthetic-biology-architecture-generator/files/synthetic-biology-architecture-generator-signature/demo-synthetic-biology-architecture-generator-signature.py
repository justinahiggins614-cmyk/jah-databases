"""Demo program for the Synthetic Biology Architecture Generator Database (synthetic-biology-architecture-generator-signature).
Run: python3 demo-synthetic-biology-architecture-generator-signature.py
The calculator computes from the numbers given.
"""
# synthetic-biology-architecture-generator-signature record 1: What A Synthetic Biology Architecture Generator Is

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
    circuits = inp.get("circuits")
    genes = inp.get("genes")
    parts = inp.get("parts")
    strains = inp.get("strains")
    if not _is_whole(circuits) or circuits < 2 or circuits > 10000:
        return {"error": "The circuit count must be a whole number from two to ten thousand."}
    if not _is_whole(genes) or genes < 2 or genes > 100000:
        return {"error": "The gene count must be a whole number from two to one hundred thousand."}
    if not _is_whole(parts) or parts < 2 or parts > 10000:
        return {"error": "The part count must be a whole number from two to ten thousand."}
    if not _is_whole(strains) or strains < 2 or strains > 1000:
        return {"error": "The strain count must be a whole number from two to one thousand."}
    genes_per_circuit = _r5(inp.get("genes") / inp.get("circuits") if inp.get("circuits") > 0 else 0)
    parts_per_circuit = _r5(inp.get("parts") / inp.get("circuits") if inp.get("circuits") > 0 else 0)
    strains_per_circuit = _r5(inp.get("strains") / inp.get("circuits") if inp.get("circuits") > 0 else 0)
    total_units = _r5(inp.get("genes") + inp.get("parts"))
    return {"circuits": circuits, "genes": genes, "parts": parts, "strains": strains, "genes_per_circuit": genes_per_circuit, "parts_per_circuit": parts_per_circuit, "strains_per_circuit": strains_per_circuit, "total_units": total_units}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('circuits'))}, {_fmt(inp.get('genes'))}, {_fmt(inp.get('parts'))}, and {_fmt(inp.get('strains'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The genes per circuit is {_fmt(res['genes_per_circuit'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The genes per circuit are the genes over the circuits, which is {_fmt(res['genes_per_circuit'])}." , f"The parts per circuit are the parts over the circuits, which is {_fmt(res['parts_per_circuit'])}." , f"The strains per circuit are the strains over the circuits, which is {_fmt(res['strains_per_circuit'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the genes per circuit times the circuits gives {_fmt(_r5(res['genes_per_circuit'] * (inp.get('circuits'))))} which is the gene count." 
def alt_agrees(inp, res):
    return abs(_r5(res['genes_per_circuit'] * (inp.get('circuits'))) - (inp.get('genes'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"genes per circuit {_fmt(res['genes_per_circuit'])}", f"parts per circuit {_fmt(res['parts_per_circuit'])}", f"strains per circuit {_fmt(res['strains_per_circuit'])}", f"total units {_fmt(res['total_units'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'circuits': rng.randrange(2, 10001), 'genes': rng.randrange(2, 100001), 'parts': rng.randrange(2, 10001), 'strains': rng.randrange(2, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["genes_per_circuit"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a genes per circuit above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'circuits': 20, 'genes': 200, 'parts': 100, 'strains': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

