"""Demo program for the Systems Engineering Calculator Database (systems-engineering-calculator-signature).
Run: python3 demo-systems-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# systems-engineering-calculator-signature record 1: What A Systems Engineering Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries.
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs.
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


def calc_compute(inp):
    s = inp.get("subsystems")
    i = inp.get("interfaces")
    r = inp.get("requirements")
    v = inp.get("verified_requirements")
    if not _is_whole(s) or s < 1:
        return {"error": "The subsystem count must be a whole number of one or more."}
    if not _is_whole(i) or i < 0:
        return {"error": "The interface count must be a whole number zero or larger."}
    if not _is_whole(r) or r < 1:
        return {"error": "The requirement count must be a whole number of one or more."}
    if not _is_whole(v) or v < 0 or v > r:
        return {"error": "The verified count must be a whole number from zero up to the requirement count."}
    return {"subsystems": int(s), "interfaces": int(i),
            "requirements": int(r), "verified_requirements": int(v),
            "interfaces_per_subsystem": _r5(i / s),
            "verification_percent": _r5(100.0 * v / r),
            "unverified_requirements": int(r - v)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A system of " + _fmt(res["subsystems"]) + " subsystems joined by " +
            _fmt(res["interfaces"]) + " interfaces, with " +
            _fmt(res["requirements"]) + " requirements of which " +
            _fmt(res["verified_requirements"]) + " are verified, gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The verification share is one hundred times the verified count over " +
            "the requirement count: one hundred times " +
            _fmt(res["verified_requirements"]) + " over " +
            _fmt(res["requirements"]) + " is " +
            _fmt(res["verification_percent"]) + " percent.")

def reject_line(inp, res):
    return (f"A system of {_fmt(inp.get('subsystems'))} subsystems joined by "
            f"{_fmt(inp.get('interfaces'))} interfaces, with "
            f"{_fmt(inp.get('requirements'))} requirements of which "
            f"{_fmt(inp.get('verified_requirements'))} are verified, is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Four subsystems share twelve interfaces, so each subsystem carries three interfaces on average.",
            "One hundred and eighty of two hundred requirements are verified.",
            "One hundred times one hundred and eighty over two hundred is ninety percent verified.",
            "Two hundred minus one hundred and eighty leaves twenty requirements unverified."]

def alt_line(inp, res):
    return ("The verified share plus the unverified share is " +
            _fmt(res["verification_percent"] + _r5(100.0 * res["unverified_requirements"] / res["requirements"])) +
            " percent, the whole requirement set.")

def alt_agrees(inp, res):
    return abs((res["verification_percent"] + _r5(100.0 * res["unverified_requirements"] / res["requirements"])) - 100.0) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"interfaces per subsystem {_fmt(res['interfaces_per_subsystem'])}",
            f"verification {_fmt(res['verification_percent'])} percent",
            f"unverified requirements {_fmt(res['unverified_requirements'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 11)
        i = rng.randrange(0, 41)
        r = rng.randrange(10, 501)
        v = rng.randrange(0, r + 1)
        if 100.0 * v / r >= 90.0:
            over += 1
    return f"100 seeded systems: {over} with verification of ninety percent or more and {100 - over} under it."

inputs = {'subsystems': 4, 'interfaces': 12, 'requirements': 200, 'verified_requirements': 180}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

