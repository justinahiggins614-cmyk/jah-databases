"""Demo program for the Aircraft Weight and Balance Calculator Database (aircraft-weight-and-balance-calculator-signature).
Run: python3 demo-aircraft-weight-and-balance-calculator-signature.py
The calculator computes from the numbers given.
"""
# aircraft-weight-and-balance-calculator-signature record 1: What A Aircraft Weight and Balance Calculator Is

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
    ew = inp.get("empty_weight")
    ea = inp.get("empty_arm")
    pw = inp.get("pilot_weight")
    pa = inp.get("pilot_arm")
    fw = inp.get("fuel_weight")
    fa = inp.get("fuel_arm")
    bw = inp.get("baggage_weight")
    ba = inp.get("baggage_arm")
    for key, val, lo, hi, msg in (
            ("empty_weight", ew, 0, 100000, "The empty weight must be a number from zero to one hundred thousand."),
            ("empty_arm", ea, 0, 200, "The empty arm must be a number from zero to two hundred."),
            ("pilot_weight", pw, 0, 1000, "The pilot weight must be a number from zero to one thousand."),
            ("pilot_arm", pa, 0, 200, "The pilot arm must be a number from zero to two hundred."),
            ("fuel_weight", fw, 0, 50000, "The fuel weight must be a number from zero to fifty thousand."),
            ("fuel_arm", fa, 0, 200, "The fuel arm must be a number from zero to two hundred."),
            ("baggage_weight", bw, 0, 5000, "The baggage weight must be a number from zero to five thousand."),
            ("baggage_arm", ba, 0, 200, "The baggage arm must be a number from zero to two hundred.")):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": msg}
    total_w = _r5(ew + pw + fw + bw)
    em = _r5(ew * ea)
    pm = _r5(pw * pa)
    fm = _r5(fw * fa)
    bm = _r5(bw * ba)
    total_m = _r5(em + pm + fm + bm)
    cg = _r5(total_m / total_w) if total_w > 0 else 0.0
    share = _r5(pw / total_w) if total_w > 0 else 0.0
    return {"empty_weight": _r5(ew), "empty_arm": _r5(ea),
            "pilot_weight": _r5(pw), "pilot_arm": _r5(pa),
            "fuel_weight": _r5(fw), "fuel_arm": _r5(fa),
            "baggage_weight": _r5(bw), "baggage_arm": _r5(ba),
            "total_weight": total_w, "total_moment": total_m,
            "centre_of_gravity": cg, "pilot_share": share,
            "empty_moment": em, "pilot_moment": pm,
            "fuel_moment": fm, "baggage_moment": bm}

def _inputs_phrase(inp):
    return (f"empty {_fmt(inp.get('empty_weight'))} kilograms at {_fmt(inp.get('empty_arm'))}, "
            f"pilot {_fmt(inp.get('pilot_weight'))} kilograms at {_fmt(inp.get('pilot_arm'))}, "
            f"fuel {_fmt(inp.get('fuel_weight'))} kilograms at {_fmt(inp.get('fuel_arm'))}, "
            f"baggage {_fmt(inp.get('baggage_weight'))} kilograms at {_fmt(inp.get('baggage_arm'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The centre of gravity is the total moment over the total weight, "
            f"which is {_fmt(res['total_moment'])} over {_fmt(res['total_weight'])}, "
            f"which is {_fmt(res['centre_of_gravity'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total weight is {_fmt(inp.get('empty_weight'))} plus {_fmt(inp.get('pilot_weight'))} plus {_fmt(inp.get('fuel_weight'))} plus {_fmt(inp.get('baggage_weight'))}, which is {_fmt(res['total_weight'])} kilograms.",
            f"The total moment is {_fmt(res['empty_moment'])} plus {_fmt(res['pilot_moment'])} plus {_fmt(res['fuel_moment'])} plus {_fmt(res['baggage_moment'])}, which is {_fmt(res['total_moment'])}.",
            f"The centre of gravity is {_fmt(res['total_moment'])} over {_fmt(res['total_weight'])}, which is {_fmt(res['centre_of_gravity'])}."]

def alt_line(inp, res):
    return (f"Add the moments back: {_fmt(res['empty_moment'])} plus {_fmt(res['pilot_moment'])} "
            f"plus {_fmt(res['fuel_moment'])} plus {_fmt(res['baggage_moment'])} is "
            f"{_fmt(res['total_moment'])}, the total moment.")

def alt_agrees(inp, res):
    return _r5(res["empty_moment"] + res["pilot_moment"] + res["fuel_moment"] + res["baggage_moment"]) == res["total_moment"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total weight {_fmt(res['total_weight'])} kilograms",
            f"total moment {_fmt(res['total_moment'])}",
            f"centre of gravity {_fmt(res['centre_of_gravity'])}",
            f"pilot share {_fmt(res['pilot_share'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        ew = rng.randrange(800, 1201)
        ea = rng.randrange(3500, 4501) / 100.0
        pw = rng.randrange(100, 251)
        pa = rng.randrange(4000, 5001) / 100.0
        fw = rng.randrange(100, 401)
        fa = rng.randrange(3800, 4601) / 100.0
        bw = rng.randrange(0, 101)
        ba = rng.randrange(5500, 6501) / 100.0
        total_w = _r5(ew + pw + fw + bw)
        total_m = _r5(_r5(ew * ea) + _r5(pw * pa) + _r5(fw * fa) + _r5(bw * ba))
        cg = _r5(total_m / total_w) if total_w > 0 else 0.0
        if cg > 42:
            over += 1
    return f"100 seeded loadings: {over} with a centre of gravity over forty-two and {100 - over} at or under it."

inputs = {'empty_weight': 1000, 'empty_arm': 40, 'pilot_weight': 180, 'pilot_arm': 45, 'fuel_weight': 300, 'fuel_arm': 42, 'baggage_weight': 50, 'baggage_arm': 60}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

