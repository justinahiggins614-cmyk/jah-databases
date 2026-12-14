"""Demo program for the Finite Element Calculator Database (finite-element-calculator-signature).
Run: python3 demo-finite-element-calculator-signature.py
The calculator computes from the numbers given.
"""
# finite-element-calculator-signature record 1: What A Finite Element Calculator Is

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
    E = inp.get("modulus")
    A = inp.get("area")
    L = inp.get("length")
    F = inp.get("load")
    if not _is_num(E):
        return {"error": "The modulus must be a number."}
    if not _is_num(A):
        return {"error": "The area must be a number."}
    if not _is_num(L):
        return {"error": "The length must be a number."}
    if not _is_num(F):
        return {"error": "The load must be a number."}
    if E <= 0:
        return {"error": "The modulus must be larger than zero."}
    if A <= 0:
        return {"error": "The area must be larger than zero."}
    if L <= 0:
        return {"error": "The length must be larger than zero."}
    k = _r5(E * A / L)
    u = _r5(F / k)
    return {"modulus": E, "area": A, "length": L, "load": F,
            "stiffness": k, "displacement": u,
            "strain": _r5(u / L), "stress": _r5(F / A)}

def _inputs_phrase(inp):
    return (f"A modulus of {_fmt(inp.get('modulus'))} with an area of {_fmt(inp.get('area'))}, "
            f"a length of {_fmt(inp.get('length'))}, and a load of {_fmt(inp.get('load'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The stiffness is {_fmt(inp.get('modulus'))} times {_fmt(inp.get('area'))}, "
            f"over {_fmt(inp.get('length'))}, which is {_fmt(res['stiffness'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The stiffness is {_fmt(inp.get('modulus'))} times {_fmt(inp.get('area'))}, over {_fmt(inp.get('length'))}, which is {_fmt(res['stiffness'])}.",
            f"The displacement is {_fmt(inp.get('load'))} over {_fmt(res['stiffness'])}, which is {_fmt(res['displacement'])}.",
            f"The strain is {_fmt(res['displacement'])} over {_fmt(inp.get('length'))}, which is {_fmt(res['strain'])}."]

def alt_line(inp, res):
    return (f"Multiply the stiffness by the displacement: {_fmt(res['stiffness'])} times "
            f"{_fmt(res['displacement'])} is {_fmt(res['load'])}, the load.")

def alt_agrees(inp, res):
    return _r5(res["stiffness"] * res["displacement"]) == res["load"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"stiffness {_fmt(res['stiffness'])}",
            f"displacement {_fmt(res['displacement'])}",
            f"strain {_fmt(res['strain'])}",
            f"stress {_fmt(res['stress'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        E = rng.choice([50, 100, 200])
        A = rng.randrange(1, 6)
        L = rng.randrange(1, 6)
        F = rng.randrange(1, 21)
        u = F / (E * A / L)
        if u > 1:
            over += 1
    return f"100 seeded elements: {over} with a displacement above one and {100 - over} at or under it."

inputs = {'modulus': 200.0, 'area': 2.0, 'length': 4.0, 'load': 10.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

