"""Demo program for the Principal Component Analysis Calculator Database (principal-component-analysis-calculator-signature).
Run: python3 demo-principal-component-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# principal-component-analysis-calculator-signature record 1: What A Principal Component Analysis Calculator Is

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
    vx = inp.get("var_x")
    vy = inp.get("var_y")
    cov = inp.get("covariance")
    if not _is_num(vx):
        return {"error": "The first variance must be a number."}
    if not _is_num(vy):
        return {"error": "The second variance must be a number."}
    if not _is_num(cov):
        return {"error": "The covariance must be a number."}
    if vx < 0:
        return {"error": "The first variance cannot be negative, since a variance is never negative."}
    if vy < 0:
        return {"error": "The second variance cannot be negative, since a variance is never negative."}
    if cov * cov > vx * vy:
        return {"error": "The covariance is too large for the variances, since its square cannot pass their product."}
    tr = vx + vy
    disc = (vx - vy) ** 2 + 4 * cov * cov
    sq = math.sqrt(disc)
    l1 = _r5((tr + sq) / 2)
    l2 = _r5((tr - sq) / 2)
    tot = _r5(tr)
    return {"var_x": vx, "var_y": vy, "covariance": cov,
            "lambda_one": l1, "lambda_two": l2,
            "ratio_one": _r5(l1 / tot) if tot != 0 else 0.0,
            "total_variance": tot,
            "angle_degrees": _r5(math.degrees(0.5 * math.atan2(2 * cov, vx - vy)))}

def _inputs_phrase(inp):
    return (f"Variances of {_fmt(inp.get('var_x'))} and {_fmt(inp.get('var_y'))} with "
            f"a covariance of {_fmt(inp.get('covariance'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The first component is the total plus the root of the discriminant, "
            f"over two, which is {_fmt(res['lambda_one'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The first component is {_fmt(res['lambda_one'])}.",
            f"The second component is {_fmt(res['lambda_two'])}.",
            f"The first ratio is {_fmt(res['lambda_one'])} over {_fmt(res['total_variance'])}, which is {_fmt(res['ratio_one'])}."]

def alt_line(inp, res):
    return (f"Add the components: {_fmt(res['lambda_one'])} plus "
            f"{_fmt(res['lambda_two'])} is {_fmt(res['total_variance'])}, the total variance.")

def alt_agrees(inp, res):
    return _r5(res["lambda_one"] + res["lambda_two"]) == res["total_variance"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"first component {_fmt(res['lambda_one'])}",
            f"second component {_fmt(res['lambda_two'])}",
            f"first ratio {_fmt(res['ratio_one'])}",
            f"total variance {_fmt(res['total_variance'])}",
            f"angle {_fmt(res['angle_degrees'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vx = rng.randrange(1, 6)
        vy = rng.randrange(1, 6)
        cov = rng.randrange(0, min(vx, vy) + 1)
        tr = vx + vy
        disc = (vx - vy) ** 2 + 4 * cov * cov
        l1 = (tr + math.sqrt(disc)) / 2
        if l1 / tr > 0.9:
            over += 1
    return f"100 seeded components: {over} with a first ratio above nine tenths and {100 - over} at or under it."

inputs = {'var_x': 4.0, 'var_y': 1.0, 'covariance': 0.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

