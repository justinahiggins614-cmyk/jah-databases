"""Demo program for the Secret Sharing Calculator Database (secret-sharing-calculator-signature).
Run: python3 demo-secret-sharing-calculator-signature.py
The calculator computes from the numbers given.
"""
# secret-sharing-calculator-signature record 1: What A Secret Sharing Calculator Is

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
    n = inp.get("shares")
    k = inp.get("threshold")
    if not _is_whole(n) or n < 1 or n > 30:
        return {"error": "The shares must be a whole number from one to thirty."}
    if not _is_whole(k) or k < 1 or k > 30:
        return {"error": "The threshold must be a whole number from one to thirty."}
    n = int(n)
    k = int(k)
    if k > n:
        return {"error": "The threshold cannot be more than the shares."}
    unauth = sum(math.comb(n, i) for i in range(k))
    total = 2 ** n
    return {"shares": n, "threshold": k, "combinations": math.comb(n, k),
            "unauthorized_sets": unauth, "authorized_sets": total - unauth,
            "total_subsets": total}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('shares'))} shares with a threshold of "
            f"{_fmt(inp.get('threshold'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The combinations are the shares choose the threshold, "
            f"which is {_fmt(res['combinations'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The combinations are the shares choose the threshold, which is {_fmt(res['combinations'])}.",
            f"The unauthorized sets add the choices under the threshold, which is {_fmt(res['unauthorized_sets'])}.",
            f"The authorized sets are the total subsets minus the unauthorized sets, which is {_fmt(res['authorized_sets'])}."]

def alt_line(inp, res):
    return (f"Check the sets the other way: the authorized sets plus the "
            f"unauthorized sets return the total subsets, exactly.")

def alt_agrees(inp, res):
    return res["authorized_sets"] + res["unauthorized_sets"] == res["total_subsets"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"combinations {_fmt(res['combinations'])}",
            f"unauthorized sets {_fmt(res['unauthorized_sets'])}",
            f"authorized sets {_fmt(res['authorized_sets'])}",
            f"total subsets {_fmt(res['total_subsets'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 31)
        k = rng.randrange(1, n + 1)
        res = calc_compute({"shares": n, "threshold": k})
        if "error" not in res and res["authorized_sets"] > 500:
            over += 1
    return f"100 seeded sharings: {over} with more than five hundred authorized sets and {100 - over} at or under it."

inputs = {'shares': 10, 'threshold': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

