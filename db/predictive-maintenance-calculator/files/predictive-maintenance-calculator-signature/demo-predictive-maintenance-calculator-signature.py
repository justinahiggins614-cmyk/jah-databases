"""Demo program for the Predictive Maintenance Calculator Database (predictive-maintenance-calculator-signature).
Run: python3 demo-predictive-maintenance-calculator-signature.py
The calculator computes from the numbers given.
"""
# predictive-maintenance-calculator-signature record 1: What A Predictive Maintenance Calculator Is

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
    m = inp.get("machines")
    r = inp.get("failure_rate")
    d = inp.get("detection")
    if not _is_whole(m) or m < 1 or m > 10000:
        return {"error": "The machines must be a whole number from one to ten thousand."}
    if not _is_num(r) or r < 0 or r > 1:
        return {"error": "The failure rate must be a number from zero to one."}
    if not _is_num(d) or d < 0 or d > 1:
        return {"error": "The detection rate must be a number from zero to one."}
    exp = _r5(m * r)
    det = _r5(exp * d)
    return {"machines": int(m), "failure_rate": r, "detection": d,
            "expected_failures": exp,
            "detected_failures": det,
            "missed_failures": _r5(exp - det)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('machines'))} machines with a failure rate of {_fmt(inp.get('failure_rate'))} "
            f"and detection of {_fmt(inp.get('detection'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The expected failures are {_fmt(inp.get('machines'))} machines times a failure rate of "
            f"{_fmt(inp.get('failure_rate'))}, which is {_fmt(res['expected_failures'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The expected failures are {_fmt(inp.get('machines'))} machines times a failure rate of {_fmt(inp.get('failure_rate'))}, which is {_fmt(res['expected_failures'])}.",
            f"The detected failures are {_fmt(res['expected_failures'])} times a detection rate of {_fmt(inp.get('detection'))}, which is {_fmt(res['detected_failures'])}.",
            f"The missed failures are {_fmt(res['expected_failures'])} minus {_fmt(res['detected_failures'])}, which is {_fmt(res['missed_failures'])}."]

def alt_line(inp, res):
    return ("Work the failures the other way, by adding the detected failures to the missed "
            "failures, and the sum agrees with the expected failures.")

def alt_agrees(inp, res):
    return abs(res["detected_failures"] + res["missed_failures"] - res["expected_failures"]) < 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"expected failures {_fmt(res['expected_failures'])}",
            f"detected failures {_fmt(res['detected_failures'])}",
            f"missed failures {_fmt(res['missed_failures'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.randrange(1, 10001)
        r = rng.randrange(0, 101) / 100
        d = rng.randrange(0, 101) / 100
        res = calc_compute({"machines": m, "failure_rate": r, "detection": d})
        if "error" not in res and res["detected_failures"] > 10:
            over += 1
    return f"100 seeded watches: {over} with more than ten detected failures and {100 - over} at or under it."

inputs = {'machines': 100, 'failure_rate': 0.2, 'detection': 0.9}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

