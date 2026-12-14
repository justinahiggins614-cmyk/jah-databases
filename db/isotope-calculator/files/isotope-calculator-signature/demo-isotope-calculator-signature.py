"""Demo program for the Isotope Calculator Database (isotope-calculator-signature).
Run: python3 demo-isotope-calculator-signature.py
The calculator computes from the numbers given.
"""
# isotope-calculator-signature record 1: What An Isotope Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries (e.g. 0.015625
    # -> 0.01562 in Python, 0.01563 in JS).
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs (needed for solubility-product
    # constants and beam inertias, where 5-decimal printing loses precision).
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


def calc_compute(inp):
    m1 = inp.get("mass1")
    a1 = inp.get("abundance1_percent")
    m2 = inp.get("mass2")
    a2 = inp.get("abundance2_percent")
    if not _is_num(m1) or m1 <= 0:
        return {"error": "The first isotope mass must be a number larger than zero."}
    if not _is_num(m2) or m2 <= 0:
        return {"error": "The second isotope mass must be a number larger than zero."}
    if not _is_num(a1) or a1 < 0:
        return {"error": "The first abundance must be a number zero or larger."}
    if not _is_num(a2) or a2 < 0:
        return {"error": "The second abundance must be a number zero or larger."}
    if a1 + a2 <= 0:
        return {"error": "The abundances must add to more than zero."}
    total = a1 + a2
    avg = (m1 * a1 + m2 * a2) / total
    most = "isotope 1" if a1 > a2 else ("isotope 2" if a2 > a1 else "equal")
    return {"mass1": m1, "abundance1_percent": a1, "mass2": m2,
            "abundance2_percent": a2, "average_atomic_mass": _r5(avg),
            "abundance_total": _r5(total), "most_abundant_isotope": most}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("Two isotopes of masses " + _fmt(res["mass1"]) + " and " +
            _fmt(res["mass2"]) + ", with abundances " +
            _fmt(res["abundance1_percent"]) + " and " +
            _fmt(res["abundance2_percent"]) + " percent, give " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The average atomic mass is the mass times abundance sum over the "
            "abundance total: for these isotopes that is " +
            _fmt(res["average_atomic_mass"]) + ".")

def reject_line(inp, res):
    return (f"Two isotopes of masses {_fmt(inp.get('mass1'))} and "
            f"{_fmt(inp.get('mass2'))}, with abundances "
            f"{_fmt(inp.get('abundance1_percent'))} and "
            f"{_fmt(inp.get('abundance2_percent'))} percent, are rejected: {res['error']}")

def step_lines(inp, res):
    return ["Chlorine has isotopes of mass 34.96885 at 75.78 percent and mass 36.9659 at 24.22 percent.",
            "The weighted sum is 34.96885 times 75.78 plus 36.9659 times 24.22, which is 3545.25355.",
            "The abundance total is 100.",
            "The average atomic mass is 3545.25355 over 100, which is 35.45254."]

def alt_line(inp, res):
    return ("The average times the abundance total is " +
            _fmt(res["average_atomic_mass"] * res["abundance_total"]) +
            ", the same weighted sum.")

def alt_agrees(inp, res):
    return abs(res["average_atomic_mass"] * res["abundance_total"] -
               (res["mass1"] * res["abundance1_percent"] +
                res["mass2"] * res["abundance2_percent"])) <= 0.01

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"average atomic mass {_fmt(res['average_atomic_mass'])}",
            f"abundance total {_fmt(res['abundance_total'])}",
            f"most abundant {res['most_abundant_isotope']}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m1 = rng.uniform(1.0, 40.0)
        a1 = rng.uniform(0.0, 100.0)
        m2 = rng.uniform(1.0, 40.0)
        a2 = 100.0 - a1
        if (m1 * a1 + m2 * a2) / 100.0 > 20.0:
            over += 1
    return f"100 seeded isotope pairs: {over} with an average atomic mass over 20 and {100 - over} at or under it."

inputs = {'mass1': 34.96885, 'abundance1_percent': 75.78, 'mass2': 36.9659, 'abundance2_percent': 24.22}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

