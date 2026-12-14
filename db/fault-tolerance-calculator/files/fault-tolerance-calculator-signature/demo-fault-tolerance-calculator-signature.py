"""Demo program for the Fault Tolerance Calculator Database (fault-tolerance-calculator-signature).
Run: python3 demo-fault-tolerance-calculator-signature.py
The calculator computes from the numbers given.
"""
# fault-tolerance-calculator-signature record 1: What A Fault Tolerance Calculator Is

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
    # NOTE: floor(x*100000+0.5) is NOT Math.round once x*100000 reaches
    # 2**52: the scaled value is then an exact integer, and adding 0.5
    # rounds it up by ties-to-even, so Python would overshoot JS by one
    # unit in the last place (caught by the wave-106 probe on a difficulty
    # of 2**55 hashes). Compare the fraction instead.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    m = float(v) * 100000
    fl = math.floor(m)
    r = (fl if (m - fl) < 0.5 else math.ceil(m)) / 100000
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
    n = inp.get("nodes")
    f = inp.get("tolerated_failures")
    if not _is_whole(n) or n < 1 or n > 1000:
        return {"error": "The number of nodes must be a whole number from one to one thousand."}
    if not _is_whole(f) or f < 0 or f > 1000:
        return {"error": "The failures to tolerate must be a whole number from zero to one thousand."}
    n = int(n)
    f = int(f)
    if f > (n - 1) // 2:
        return {"error": "The failures to tolerate cannot be more than half of one less than the nodes."}
    return {"nodes": n, "tolerated_failures": f,
            "quorum": n // 2 + 1, "max_failures": (n - 1) // 2,
            "replicas_needed": 2 * f + 1}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('nodes'))} nodes tolerating {_fmt(inp.get('tolerated_failures'))} failures")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The quorum is half of {_fmt(inp.get('nodes'))} rounded down, plus one, "
            f"which is {_fmt(res['quorum'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    n = int(inp.get("nodes"))
    f = int(inp.get("tolerated_failures"))
    return [f"The quorum is half of {_fmt(n)} rounded down, plus one, which is {_fmt(res['quorum'])}.",
            f"The most failures are half of one less than {_fmt(n)}, rounded down, which is {_fmt(res['max_failures'])}.",
            f"The replicas needed are twice {_fmt(f)} plus one, which is {_fmt(res['replicas_needed'])}."]

def alt_line(inp, res):
    return ("Work the replicas the other way, by counting twice the failures plus one, "
            "and the replicas needed agree.")

def alt_agrees(inp, res):
    return res["replicas_needed"] == 2 * int(inp.get("tolerated_failures")) + 1 and res["quorum"] == int(inp.get("nodes")) // 2 + 1

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"quorum {_fmt(res['quorum'])}",
            f"most failures {_fmt(res['max_failures'])}",
            f"replicas needed {_fmt(res['replicas_needed'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 1001)
        f = rng.randrange(0, (n - 1) // 2 + 1)
        res = calc_compute({"nodes": n, "tolerated_failures": f})
        if "error" not in res and res["quorum"] > 10:
            over += 1
    return f"100 seeded tolerances: {over} with a quorum over ten and {100 - over} at or under it."

inputs = {'nodes': 8, 'tolerated_failures': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

