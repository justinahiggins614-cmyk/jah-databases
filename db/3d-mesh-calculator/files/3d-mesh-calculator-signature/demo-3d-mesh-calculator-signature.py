"""Demo program for the 3D Mesh Calculator Database (3d-mesh-calculator-signature).
Run: python3 demo-3d-mesh-calculator-signature.py
The calculator computes from the numbers given.
"""
# 3d-mesh-calculator-signature record 1: What A 3D Mesh Calculator Is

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
    vertices = inp.get("vertices")
    edges = inp.get("edges")
    faces = inp.get("faces")
    if not _is_whole(vertices) or vertices < 1 or vertices > 1000000:
        return {"error": "The vertices must be a whole number from one to one million."}
    if not _is_whole(edges) or edges < 0 or edges > 10000000:
        return {"error": "The edges must be a whole number from zero to ten million."}
    if not _is_whole(faces) or faces < 0 or faces > 10000000:
        return {"error": "The faces must be a whole number from zero to ten million."}
    vertices = int(vertices)
    edges = int(edges)
    faces = int(faces)
    chi = vertices - edges + faces
    face_vertices = 3 * faces
    avg_edges = _r5(2 * edges / vertices)
    triangles = faces
    return {"vertices": vertices, "edges": edges, "faces": faces,
            "euler_characteristic": chi, "face_vertices": face_vertices,
            "avg_edges_per_vertex": avg_edges, "triangles": triangles}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('vertices'))} vertices, {_fmt(inp.get('edges'))} edges, and "
            f"{_fmt(inp.get('faces'))} faces")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The Euler characteristic is the vertices minus the edges plus the faces, which is "
            f"{_fmt(res['vertices'])} minus {_fmt(res['edges'])} plus {_fmt(res['faces'])}, which is "
            f"{_fmt(res['euler_characteristic'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The Euler characteristic is {_fmt(inp.get('vertices'))} minus {_fmt(inp.get('edges'))} plus {_fmt(inp.get('faces'))}, which is {_fmt(res['euler_characteristic'])}.",
            f"The face vertices are three times {_fmt(inp.get('faces'))}, which is {_fmt(res['face_vertices'])}.",
            f"The average edges per vertex are twice {_fmt(inp.get('edges'))} over {_fmt(inp.get('vertices'))}, which is {_fmt(res['avg_edges_per_vertex'])}."]

def alt_line(inp, res):
    return (f"Work it from the edges: twice {_fmt(res['edges'])} over {_fmt(res['vertices'])} "
            f"is {_fmt(res['avg_edges_per_vertex'])}, the average edges per vertex.")

def alt_agrees(inp, res):
    return _r5(2 * res["edges"] / res["vertices"]) == res["avg_edges_per_vertex"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"Euler characteristic {_fmt(res['euler_characteristic'])}",
            f"face vertices {_fmt(res['face_vertices'])}",
            f"average edges per vertex {_fmt(res['avg_edges_per_vertex'])}",
            f"triangles {_fmt(res['triangles'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vertices = rng.randrange(4, 101)
        edges = rng.randrange(0, 201)
        faces = rng.randrange(0, 101)
        chi = vertices - edges + faces
        if chi == 2:
            over += 1
    return f"100 seeded meshes: {over} with an Euler characteristic of two and {100 - over} with another value."

inputs = {'vertices': 8, 'edges': 18, 'faces': 12}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

