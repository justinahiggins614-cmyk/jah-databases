"""Demo program for the Mesh Optimization Calculator Database (mesh-optimization-calculator-signature).
Run: python3 demo-mesh-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# mesh-optimization-calculator-signature record 1: What A Mesh Optimization Calculator Is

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
    vb = inp.get("vertices_before")
    va = inp.get("vertices_after")
    fb = inp.get("faces_before")
    fa = inp.get("faces_after")
    if not _is_whole(vb) or vb < 1 or vb > 1000000:
        return {"error": "The vertices before must be a whole number from one to one million."}
    if not _is_whole(va) or va < 0 or va > 1000000:
        return {"error": "The vertices after must be a whole number from zero to one million."}
    if not _is_whole(fb) or fb < 1 or fb > 10000000:
        return {"error": "The faces before must be a whole number from one to ten million."}
    if not _is_whole(fa) or fa < 0 or fa > 10000000:
        return {"error": "The faces after must be a whole number from zero to ten million."}
    vb = int(vb)
    va = int(va)
    fb = int(fb)
    fa = int(fa)
    v_red = _r5((vb - va) / vb * 100)
    v_ratio = _r5(vb / va) if va > 0 else 0
    f_red = _r5((fb - fa) / fb * 100)
    kept = _r5(va / vb * 100)
    return {"vertices_before": vb, "vertices_after": va, "faces_before": fb,
            "faces_after": fa, "vertex_reduction_percent": v_red,
            "vertex_ratio": v_ratio, "face_reduction_percent": f_red,
            "kept_percent": kept}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('vertices_before'))} vertices down to {_fmt(inp.get('vertices_after'))}, "
            f"{_fmt(inp.get('faces_before'))} faces down to {_fmt(inp.get('faces_after'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The vertex reduction is the vertices before minus the vertices after over the vertices "
            f"before times one hundred, which is {_fmt(res['vertices_before'])} minus "
            f"{_fmt(res['vertices_after'])} over {_fmt(res['vertices_before'])} times one hundred, which is "
            f"{_fmt(res['vertex_reduction_percent'])} percent.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    lines = [f"The vertex reduction is {_fmt(inp.get('vertices_before'))} minus {_fmt(inp.get('vertices_after'))} over {_fmt(inp.get('vertices_before'))} times one hundred, which is {_fmt(res['vertex_reduction_percent'])} percent."]
    if inp.get("vertices_after"):
        lines.append(f"The vertex ratio is {_fmt(inp.get('vertices_before'))} over {_fmt(inp.get('vertices_after'))}, which is {_fmt(res['vertex_ratio'])}.")
    else:
        lines.append("With no vertices left there is no ratio to take.")
    lines.append(f"The kept share is {_fmt(inp.get('vertices_after'))} over {_fmt(inp.get('vertices_before'))} times one hundred, which is {_fmt(res['kept_percent'])} percent.")
    return lines

def alt_line(inp, res):
    return (f"Work it from the kept share: {_fmt(res['vertices_after'])} over {_fmt(res['vertices_before'])} "
            f"times one hundred is {_fmt(res['kept_percent'])}, the kept percent.")

def alt_agrees(inp, res):
    return _r5(res["vertices_after"] / res["vertices_before"] * 100) == res["kept_percent"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"vertex reduction {_fmt(res['vertex_reduction_percent'])} percent",
            f"vertex ratio {_fmt(res['vertex_ratio'])}",
            f"face reduction {_fmt(res['face_reduction_percent'])} percent",
            f"kept {_fmt(res['kept_percent'])} percent"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vb = rng.randrange(1000, 10001)
        va = rng.randrange(100, 1001)
        if _r5((vb - va) / vb * 100) > 80:
            over += 1
    return f"100 seeded meshes: {over} with a vertex reduction over eighty percent and {100 - over} at or under it."

inputs = {'vertices_before': 10000, 'vertices_after': 2500, 'faces_before': 20000, 'faces_after': 5000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

