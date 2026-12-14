"""Demo program for the Neural Architecture Search Calculator Database (neural-architecture-search-calculator-signature).
Run: python3 demo-neural-architecture-search-calculator-signature.py
The calculator computes from the numbers given.
"""
# neural-architecture-search-calculator-signature record 1: What A Neural Architecture Search Calculator Is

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

def _fdiv(a, b):
    return a // b

def _pow(a, b):
    return pow(a, b)

def _isqrt(n):
    return math.isqrt(n)

def _sind(d):
    return math.sin(math.radians(d))

def _cosd(d):
    return math.cos(math.radians(d))

def _ceil_log2(n):
    return (n - 1).bit_length() if n > 1 else 0

def calc_compute(inp):
    candidates = inp.get("candidates")
    if not _is_whole(candidates) or candidates < 0 or candidates > 1000:
        return {"error": "The candidates must be a whole number from zero to one thousand."}
    candidates = int(candidates)
    evaluations_per_candidate = inp.get("evaluations_per_candidate")
    if not _is_whole(evaluations_per_candidate) or evaluations_per_candidate < 0 or evaluations_per_candidate > 1000:
        return {"error": "The evaluations per candidate must be a whole number from zero to one thousand."}
    evaluations_per_candidate = int(evaluations_per_candidate)
    hours_per_evaluation = inp.get("hours_per_evaluation")
    if not _is_whole(hours_per_evaluation) or hours_per_evaluation < 0 or hours_per_evaluation > 1000:
        return {"error": "The hours per evaluation must be a whole number from zero to one thousand."}
    hours_per_evaluation = int(hours_per_evaluation)
    total_evaluations = candidates * evaluations_per_candidate
    total_hours = total_evaluations * hours_per_evaluation
    evaluations_per_hour = _r5(total_evaluations / total_hours) if total_hours > 0 else 0.0
    hours_per_candidate = _r5(total_hours / candidates) if candidates > 0 else 0.0
    return {"candidates": candidates, "evaluations_per_candidate": evaluations_per_candidate, "hours_per_evaluation": hours_per_evaluation, "total_evaluations": total_evaluations, "total_hours": total_hours, "evaluations_per_hour": evaluations_per_hour, "hours_per_candidate": hours_per_candidate}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('candidates'))} candidates at {_fmt(inp.get('evaluations_per_candidate'))} evaluations each, {_fmt(inp.get('hours_per_evaluation'))} hours per evaluation"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The total evaluations are {_fmt(inp.get('candidates'))} times {_fmt(inp.get('evaluations_per_candidate'))}, which is {_fmt(res['total_evaluations'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total evaluations are {_fmt(inp.get('candidates'))} times {_fmt(inp.get('evaluations_per_candidate'))}, which is {_fmt(res['total_evaluations'])}.",
            f"The total hours are the total evaluations times {_fmt(inp.get('hours_per_evaluation'))}, which is {_fmt(res['total_hours'])}.",
            f"The evaluations per hour are the total evaluations over the total hours, which is {_fmt(res['evaluations_per_hour'])}."]

def alt_line(inp, res):
    return f"Work it again from the hours: the total evaluations times the hours per evaluation are {_fmt(res['total_hours'])} total hours."

def alt_agrees(inp, res):
    return res["total_evaluations"] * int(inp.get("hours_per_evaluation")) == res["total_hours"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total evaluations {_fmt(res['total_evaluations'])}",
            f"total hours {_fmt(res['total_hours'])}",
            f"evaluations per hour {_fmt(res['evaluations_per_hour'])}",
            f"hours per candidate {_fmt(res['hours_per_candidate'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(1, 51)
        e = rng.randrange(1, 11)
        if c * e > 50:
            over += 1
    return f"100 seeded searches: {over} over fifty evaluations and {100 - over} at or under it."

inputs = {'candidates': 20, 'evaluations_per_candidate': 4, 'hours_per_evaluation': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

