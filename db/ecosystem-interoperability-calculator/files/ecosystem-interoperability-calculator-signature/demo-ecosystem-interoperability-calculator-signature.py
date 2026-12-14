"""Demo program for the Ecosystem Interoperability Calculator Database (ecosystem-interoperability-calculator-signature).
Run: python3 demo-ecosystem-interoperability-calculator-signature.py
The calculator computes from the numbers given.
"""
# ecosystem-interoperability-calculator-signature record 1: What An Ecosystem Interoperability Calculator Is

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
    s = inp.get("systems")
    c = inp.get("compatible_pairs")
    if not _is_whole(s) or s < 1 or s > 100:
        return {"error": "The systems must be a whole number from one to one hundred."}
    if not _is_whole(c) or c < 0 or c > 4950:
        return {"error": "The compatible pairs must be a whole number from zero to four thousand nine hundred and fifty."}
    s = int(s)
    c = int(c)
    pairs = s * (s - 1) // 2
    if c > pairs:
        return {"error": "The compatible pairs cannot be more than the pairs of systems."}
    return {"systems": s, "compatible_pairs": c,
            "possible_pairs": pairs,
            "compatibility_rate": _r5(c / pairs * 100) if pairs > 0 else 0.0,
            "incompatible_pairs": pairs - c,
            "average_compatible_per_system": _r5(2 * c / s)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('systems'))} systems with {_fmt(inp.get('compatible_pairs'))} compatible pairs")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The possible pairs are {_fmt(inp.get('systems'))} times "
            f"{_fmt(int(inp.get('systems')) - 1)} over two, which is {_fmt(res['possible_pairs'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    s = int(inp.get("systems"))
    return [f"The possible pairs are {_fmt(s)} times {_fmt(s - 1)} over two, which is {_fmt(res['possible_pairs'])}.",
            f"The compatibility rate is {_fmt(inp.get('compatible_pairs'))} over {_fmt(res['possible_pairs'])}, as a share of one hundred, which is {_fmt(res['compatibility_rate'])}.",
            f"The incompatible pairs are {_fmt(res['possible_pairs'])} minus {_fmt(inp.get('compatible_pairs'))}, which is {_fmt(res['incompatible_pairs'])}."]

def alt_line(inp, res):
    return (f"Add them back: the compatible pairs plus the incompatible pairs are "
            f"{_fmt(inp.get('compatible_pairs'))} plus {_fmt(res['incompatible_pairs'])}, which is "
            f"{_fmt(int(inp.get('compatible_pairs')) + res['incompatible_pairs'])}, the possible pairs.")

def alt_agrees(inp, res):
    return int(inp.get("compatible_pairs")) + res["incompatible_pairs"] == res["possible_pairs"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"possible pairs {_fmt(res['possible_pairs'])}",
            f"compatibility rate {_fmt(res['compatibility_rate'])}",
            f"incompatible pairs {_fmt(res['incompatible_pairs'])}",
            f"average compatible per system {_fmt(res['average_compatible_per_system'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 31)
        pairs = s * (s - 1) // 2
        c = rng.randrange(0, pairs + 1)
        if pairs > 0 and c / pairs * 100 > 50:
            over += 1
    return f"100 seeded ecosystems: {over} with a compatibility rate over fifty and {100 - over} at or under it."

inputs = {'systems': 10, 'compatible_pairs': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

