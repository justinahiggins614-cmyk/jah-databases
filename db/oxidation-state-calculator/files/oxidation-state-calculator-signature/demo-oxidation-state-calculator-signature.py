"""Demo program for the Oxidation State Calculator Database (oxidation-state-calculator-signature).
Run: python3 demo-oxidation-state-calculator-signature.py
The calculator computes from the numbers given.
"""
# oxidation-state-calculator-signature record 1: What An Oxidation State Calculator Is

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
    u = inp.get("unknown_count")
    o = inp.get("oxygen_count")
    h = inp.get("hydrogen_count")
    oc = inp.get("other_count")
    os_ = inp.get("other_state")
    ch = inp.get("total_charge")
    if not _is_whole(u) or u < 1:
        return {"error": "The unknown atom count must be a whole number of one or more."}
    if not _is_whole(o) or o < 0:
        return {"error": "The oxygen count must be a whole number zero or larger."}
    if not _is_whole(h) or h < 0:
        return {"error": "The hydrogen count must be a whole number zero or larger."}
    if not _is_whole(oc) or oc < 0:
        return {"error": "The other atom count must be a whole number zero or larger."}
    if not _is_num(os_):
        return {"error": "The other oxidation state must be a number."}
    if not _is_num(ch):
        return {"error": "The total charge must be a number."}
    known = -2.0 * o + 1.0 * h + oc * os_
    x = (ch - known) / u
    return {"unknown_count": int(u), "oxygen_count": int(o),
            "hydrogen_count": int(h), "other_count": int(oc),
            "other_state": os_, "total_charge": ch,
            "oxidation_state": _r5(x), "known_sum": _r5(known),
            "charge_check": _r5(u * x + known)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A formula with " + _fmt(res["unknown_count"]) + " unknown atoms, " +
            _fmt(res["oxygen_count"]) + " oxygens, " + _fmt(res["hydrogen_count"]) +
            " hydrogens, and " + _fmt(res["other_count"]) + " other atoms at " +
            _fmt(res["other_state"]) + ", with a total charge of " +
            _fmt(res["total_charge"]) + ", gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The oxidation state is the total charge minus the known sum, over the "
            "unknown count: " + _fmt(res["total_charge"]) + " minus " +
            _fmt(res["known_sum"]) + ", over " + _fmt(res["unknown_count"]) +
            ", is " + _fmt(res["oxidation_state"]) + ".")

def reject_line(inp, res):
    return (f"A formula with {_fmt(inp.get('unknown_count'))} unknown atoms, "
            f"{_fmt(inp.get('oxygen_count'))} oxygens, {_fmt(inp.get('hydrogen_count'))} "
            f"hydrogens, and {_fmt(inp.get('other_count'))} other atoms at "
            f"{_fmt(inp.get('other_state'))}, with a total charge of "
            f"{_fmt(inp.get('total_charge'))}, is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Sulfuric acid has one unknown sulfur atom, four oxygens, and two hydrogens, with a total charge of zero.",
            "The known sum is four oxygens at minus two each, plus two hydrogens at plus one each, which is minus six.",
            "Zero minus minus six is six, over one unknown atom.",
            "The oxidation state of sulfur in sulfuric acid is plus six."]

def alt_line(inp, res):
    return ("The unknown atoms contribute " +
            _fmt(res["unknown_count"] * res["oxidation_state"]) +
            " and the known atoms contribute " + _fmt(res["known_sum"]) +
            ", which together make the total charge of " + _fmt(res["total_charge"]) + ".")

def alt_agrees(inp, res):
    return abs(res["charge_check"] - res["total_charge"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"oxidation state {_fmt(res['oxidation_state'])}",
            f"known sum {_fmt(res['known_sum'])}",
            f"charge check {_fmt(res['charge_check'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        u = rng.randrange(1, 4)
        o = rng.randrange(0, 8)
        h = rng.randrange(0, 3)
        x = (0 - (-2 * o + h)) / u
        if x >= 4.0:
            over += 1
    return f"100 seeded formulas: {over} with an oxidation state of four or more and {100 - over} under four."

inputs = {'unknown_count': 2, 'oxygen_count': 4, 'hydrogen_count': 2, 'other_count': 0, 'other_state': 0, 'total_charge': 0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

