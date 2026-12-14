"""Demo program for the Marginal Revenue Calculator Database (marginal-revenue-calculator-signature).
Run: python3 demo-marginal-revenue-calculator-signature.py
The calculator computes from the numbers given.
"""
# marginal-revenue-calculator-signature record 1: What A Marginal Revenue Calculator Is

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
    tr1 = inp.get("total_revenue1")
    tr2 = inp.get("total_revenue2")
    q1 = inp.get("quantity1")
    q2 = inp.get("quantity2")
    if not _is_num(tr1) or tr1 < 0 or tr1 > 1000000:
        return {"error": "The first total revenue must be a number from zero to one million."}
    if not _is_num(tr2) or tr2 < 0 or tr2 > 1000000:
        return {"error": "The second total revenue must be a number from zero to one million."}
    if not _is_whole(q1) or q1 < 0 or q1 > 1000000:
        return {"error": "The first quantity must be a whole number from zero to one million."}
    if not _is_whole(q2) or q2 < 0 or q2 > 1000000 or q2 <= q1:
        return {"error": "The second quantity must be a whole number greater than the first, up to one million."}
    tr1 = float(tr1)
    tr2 = float(tr2)
    q1 = int(q1)
    q2 = int(q2)
    mr = _r5((tr2 - tr1) / (q2 - q1))
    ar1 = _r5(tr1 / q1) if q1 > 0 else 0
    ar2 = _r5(tr2 / q2)
    return {"total_revenue1": tr1, "total_revenue2": tr2, "quantity1": q1,
            "quantity2": q2, "marginal_revenue": mr, "average_revenue1": ar1,
            "average_revenue2": ar2}

def _inputs_phrase(inp):
    return (f"total revenue {_fmt(inp.get('total_revenue1'))} at {_fmt(inp.get('quantity1'))} and "
            f"total revenue {_fmt(inp.get('total_revenue2'))} at {_fmt(inp.get('quantity2'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The marginal revenue is the second total revenue minus the first over the second "
            f"quantity minus the first, which is {_fmt(res['total_revenue2'])} minus "
            f"{_fmt(res['total_revenue1'])} over {_fmt(res['quantity2'])} minus "
            f"{_fmt(res['quantity1'])}, which is {_fmt(res['marginal_revenue'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    lines = [f"The marginal revenue is {_fmt(inp.get('total_revenue2'))} minus {_fmt(inp.get('total_revenue1'))} over {_fmt(inp.get('quantity2'))} minus {_fmt(inp.get('quantity1'))}, which is {_fmt(res['marginal_revenue'])}."]
    if inp.get("quantity1"):
        lines.append(f"The first average revenue is {_fmt(inp.get('total_revenue1'))} over {_fmt(inp.get('quantity1'))}, which is {_fmt(res['average_revenue1'])}.")
    else:
        lines.append("With no first quantity there is no first average revenue to take.")
    lines.append(f"The second average revenue is {_fmt(inp.get('total_revenue2'))} over {_fmt(inp.get('quantity2'))}, which is {_fmt(res['average_revenue2'])}.")
    return lines

def alt_line(inp, res):
    return (f"Work it from the second average revenue: {_fmt(res['total_revenue2'])} over "
            f"{_fmt(res['quantity2'])} is {_fmt(res['average_revenue2'])}, the second average revenue.")

def alt_agrees(inp, res):
    return _r5(res["total_revenue2"] / res["quantity2"]) == res["average_revenue2"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"marginal revenue {_fmt(res['marginal_revenue'])}",
            f"first average revenue {_fmt(res['average_revenue1'])}",
            f"second average revenue {_fmt(res['average_revenue2'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        tr1 = rng.randrange(1000, 5001)
        tr2 = rng.randrange(1200, 6001)
        q1 = rng.randrange(100, 201)
        q2 = q1 + rng.randrange(10, 21)
        if _r5((tr2 - tr1) / (q2 - q1)) > 20:
            over += 1
    return f"100 seeded firms: {over} with a marginal revenue over twenty and {100 - over} at or under it."

inputs = {'total_revenue1': 2000, 'total_revenue2': 2200, 'quantity1': 100, 'quantity2': 110}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

