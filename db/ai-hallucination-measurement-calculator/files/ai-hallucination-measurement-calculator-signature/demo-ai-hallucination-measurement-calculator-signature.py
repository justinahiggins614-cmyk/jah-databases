"""Demo program for the AI Hallucination Measurement Calculator Database (ai-hallucination-measurement-calculator-signature).
Run: python3 demo-ai-hallucination-measurement-calculator-signature.py
The calculator computes from the numbers given.
"""
# ai-hallucination-measurement-calculator-signature record 1: What A AI Hallucination Measurement Calculator Is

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
    statements = inp.get("statements")
    if not _is_whole(statements) or statements < 0 or statements > 100000:
        return {"error": "The statements must be a whole number from zero to one hundred thousand."}
    statements = int(statements)
    hallucinations = inp.get("hallucinations")
    if not _is_whole(hallucinations) or hallucinations < 0 or hallucinations > 100000:
        return {"error": "The hallucinations must be a whole number from zero to one hundred thousand."}
    hallucinations = int(hallucinations)
    checks = inp.get("checks")
    if not _is_whole(checks) or checks < 0 or checks > 10000:
        return {"error": "The checks must be a whole number from zero to ten thousand."}
    checks = int(checks)
    if hallucinations > statements:
        return {"error": "The hallucinations cannot be more than the statements."}
    hallucination_rate = _r5(100 * hallucinations / statements) if statements > 0 else 0.0
    accurate_statements = statements - hallucinations
    accuracy = _r5(100 - hallucination_rate)
    hallucinations_per_check = _r5(hallucinations / checks) if checks > 0 else 0.0
    return {"statements": statements, "hallucinations": hallucinations, "checks": checks, "hallucination_rate": hallucination_rate, "accurate_statements": accurate_statements, "accuracy": accuracy, "hallucinations_per_check": hallucinations_per_check}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('statements'))} statements, {_fmt(inp.get('hallucinations'))} hallucinations, {_fmt(inp.get('checks'))} checks"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The hallucination rate is {_fmt(inp.get('hallucinations'))} over {_fmt(inp.get('statements'))}, times one hundred, which is {_fmt(res['hallucination_rate'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The hallucination rate is {_fmt(inp.get('hallucinations'))} over {_fmt(inp.get('statements'))}, times one hundred, which is {_fmt(res['hallucination_rate'])}.",
            f"The accurate statements are {_fmt(inp.get('statements'))} minus {_fmt(inp.get('hallucinations'))}, which is {_fmt(res['accurate_statements'])}.",
            f"The accuracy is one hundred minus the hallucination rate, which is {_fmt(res['accuracy'])}."]

def alt_line(inp, res):
    return f"Add them back: the accurate statements plus the hallucinations are {_fmt(inp.get('statements'))} statements in all."

def alt_agrees(inp, res):
    return res["accurate_statements"] + int(inp.get("hallucinations")) == int(inp.get("statements"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"hallucination rate {_fmt(res['hallucination_rate'])}",
            f"accurate statements {_fmt(res['accurate_statements'])}",
            f"accuracy {_fmt(res['accuracy'])}",
            f"hallucinations per check {_fmt(res['hallucinations_per_check'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(10, 201)
        h = rng.randrange(0, s + 1)
        if h * 100 // s < 10:
            over += 1
    return f"100 seeded checks: {over} under ten percent hallucination and {100 - over} at or over it."

inputs = {'statements': 200, 'hallucinations': 10, 'checks': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

