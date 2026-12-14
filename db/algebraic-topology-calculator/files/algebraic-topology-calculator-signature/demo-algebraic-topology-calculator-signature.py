"""Demo program for the Algebraic Topology Calculator Database (algebraic-topology-calculator-signature).
Run: python3 demo-algebraic-topology-calculator-signature.py
The calculator computes from the numbers given.
"""
# algebraic-topology-calculator-signature record 1: What An Algebraic Topology Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    V = inp.get("V")
    E = inp.get("E")
    F = inp.get("F")
    if not _is_whole(V) or V < 1 or V > 1000000:
        return {"error": "The vertices must be a whole number from 1 to 1000000."}
    if not _is_whole(E) or E < 1 or E > 1000000:
        return {"error": "The edges must be a whole number from 1 to 1000000."}
    if not _is_whole(F) or F < 1 or F > 1000000:
        return {"error": "The faces must be a whole number from 1 to 1000000."}
    euler = _r5(V - E + F)
    edges_minus_vertices = _r5(E - V)
    vertices_plus_faces = _r5(V + F)
    return {"V": V, "E": E, "F": F, "euler": euler, "edges_minus_vertices": edges_minus_vertices, "vertices_plus_faces": vertices_plus_faces}
def _inputs_phrase(inp):
    return f"a algebraic topology calculator with vertices {_fmt(inp.get('V'))}, edges {_fmt(inp.get('E'))} and faces {_fmt(inp.get('F'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The Euler characteristic is {_fmt(res['euler'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The Euler characteristic is {_fmt(res['euler'])}.", f"The edges minus vertices is {_fmt(res['edges_minus_vertices'])}.", f"The faces is {_fmt(res['F'])}."]
def alt_line(inp, res):
    return f"Check the Euler characteristic the other way: the vertices minus the edges plus the faces is {_fmt(_r5(res['V'] - res['E'] + res['F']))}, which is the Euler characteristic."
def alt_agrees(inp, res):
    return abs(res["euler"] - (res["V"] - res["E"] + res["F"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"Euler characteristic {_fmt(res['euler'])}", f"edges minus vertices {_fmt(res['edges_minus_vertices'])}", f"faces {_fmt(res['F'])}", f"vertices plus faces {_fmt(res['vertices_plus_faces'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['V'] = rng.randrange(1, 1000000 + 1)
        inp['E'] = rng.randrange(1, 1000000 + 1)
        inp['F'] = rng.randrange(1, 1000000 + 1)
        res = calc_compute(inp)
        if "error" not in res and res['euler'] > 2:
            over += 1
    return f'100 seeded algebraic topology calculators: {over} with Euler characteristic over 2 and {100 - over} at or under it.'

inputs = {'V': 4, 'E': 6, 'F': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

