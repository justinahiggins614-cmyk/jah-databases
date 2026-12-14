"""Demo program for the Ecosystem Dependency Calculator Database (ecosystem-dependency-calculator-signature).
Run: python3 demo-ecosystem-dependency-calculator-signature.py
The calculator computes from the numbers given.
"""
# ecosystem-dependency-calculator-signature record 1: What An Ecosystem Dependency Calculator Is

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

def _letter_sum(v):
    total = 0
    for ch in str(v):
        if "A" <= ch <= "Z":
            total += ord(ch) - 64
        elif "a" <= ch <= "z":
            total += ord(ch) - 96
    return total

def _count_letters(v):
    return sum(1 for ch in str(v) if ("A" <= ch <= "Z") or ("a" <= ch <= "z"))

def _count_vowels(v):
    return sum(1 for ch in str(v) if ch in "aeiouAEIOU")

def calc_compute(inp):
    packages = inp.get("packages")
    direct = inp.get("direct_dependencies")
    transitive = inp.get("transitive_dependencies")
    conflicts = inp.get("conflicts")
    if not _is_whole(packages) or packages < 1:
        return {"error": "The packages must be a whole number of one or more."}
    if not _is_whole(direct) or direct < 0:
        return {"error": "The direct dependencies must be a whole number that is not negative."}
    if not _is_whole(transitive) or transitive < 0:
        return {"error": "The transitive dependencies must be a whole number that is not negative."}
    if not _is_whole(conflicts) or conflicts < 0:
        return {"error": "The conflicts must be a whole number that is not negative."}
    total = int(direct) + int(transitive)
    if conflicts > total:
        return {"error": "The conflicts cannot be more than the total dependencies."}
    return {"packages": int(packages), "direct_dependencies": int(direct),
            "transitive_dependencies": int(transitive), "conflicts": int(conflicts),
            "total_dependencies": total,
            "average_per_package": _r5(total / packages),
            "transitive_share": _r5(transitive / total) if total > 0 else 0,
            "conflict_rate": _r5(conflicts / packages),
            "resolved_dependencies": total - int(conflicts),
            "direct_share": _r5(direct / total) if total > 0 else 0}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('packages'))} packages with {_fmt(inp.get('direct_dependencies'))} direct dependencies")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"{_fmt(inp.get('direct_dependencies'))} direct plus {_fmt(inp.get('transitive_dependencies'))} transitive "
            f"dependencies give {_fmt(res['total_dependencies'])} total dependencies.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total dependencies are {_fmt(inp.get('direct_dependencies'))} direct plus {_fmt(inp.get('transitive_dependencies'))} transitive, which is {_fmt(res['total_dependencies'])}.",
            f"The average per package is {_fmt(res['total_dependencies'])} over {_fmt(inp.get('packages'))} packages, which is {_fmt(res['average_per_package'])}.",
            f"The resolved dependencies are {_fmt(res['total_dependencies'])} total minus {_fmt(inp.get('conflicts'))} conflicts, which is {_fmt(res['resolved_dependencies'])}."]

def alt_line(inp, res):
    return (f"Add the shares again: {_fmt(res['direct_share'])} direct plus {_fmt(res['transitive_share'])} transitive "
            f"give the whole of one.")

def alt_agrees(inp, res):
    total = int(inp.get("direct_dependencies")) + int(inp.get("transitive_dependencies"))
    return total == res["total_dependencies"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total dependencies {_fmt(res['total_dependencies'])}",
            f"average per package {_fmt(res['average_per_package'])}",
            f"transitive share {_fmt(res['transitive_share'])}",
            f"conflict rate {_fmt(res['conflict_rate'])}",
            f"resolved dependencies {_fmt(res['resolved_dependencies'])}",
            f"direct share {_fmt(res['direct_share'])}"]

def seeded_hundred():
    rng = random.Random(715)
    over = 0
    for _ in range(100):
        direct = rng.randrange(0, 41)
        transitive = rng.randrange(0, 41)
        total = direct + transitive
        if total > 0 and transitive / total > 0.5:
            over += 1
    return f"100 seeded dependency sets: {over} with a transitive share over one half and {100 - over} at or under it."

inputs = {'packages': 10, 'direct_dependencies': 20, 'transitive_dependencies': 30, 'conflicts': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

