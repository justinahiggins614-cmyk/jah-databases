"""Demo program for the AI Knowledge Retention Calculator Database (ai-knowledge-retention-calculator-signature).
Run: python3 demo-ai-knowledge-retention-calculator-signature.py
The calculator computes from the numbers given.
"""
# ai-knowledge-retention-calculator-signature record 1: What A AI Knowledge Retention Calculator Is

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
    facts_learned = inp.get("facts_learned")
    if not _is_whole(facts_learned) or facts_learned < 0 or facts_learned > 100000:
        return {"error": "The facts learned must be a whole number from zero to one hundred thousand."}
    facts_learned = int(facts_learned)
    facts_retained = inp.get("facts_retained")
    if not _is_whole(facts_retained) or facts_retained < 0 or facts_retained > 100000:
        return {"error": "The facts retained must be a whole number from zero to one hundred thousand."}
    facts_retained = int(facts_retained)
    tests = inp.get("tests")
    if not _is_whole(tests) or tests < 0 or tests > 1000:
        return {"error": "The tests must be a whole number from zero to one thousand."}
    tests = int(tests)
    if facts_retained > facts_learned:
        return {"error": "The facts retained cannot be more than the facts learned."}
    retention_percent = _r5(100 * facts_retained / facts_learned) if facts_learned > 0 else 0.0
    facts_lost = facts_learned - facts_retained
    retention_per_test = _r5(facts_retained / tests) if tests > 0 else 0.0
    lost_percent = _r5(100 * facts_lost / facts_learned) if facts_learned > 0 else 0.0
    return {"facts_learned": facts_learned, "facts_retained": facts_retained, "tests": tests, "retention_percent": retention_percent, "facts_lost": facts_lost, "retention_per_test": retention_per_test, "lost_percent": lost_percent}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('facts_learned'))} facts learned, {_fmt(inp.get('facts_retained'))} retained, {_fmt(inp.get('tests'))} tests"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The retention percent is {_fmt(inp.get('facts_retained'))} over {_fmt(inp.get('facts_learned'))}, times one hundred, which is {_fmt(res['retention_percent'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The retention percent is {_fmt(inp.get('facts_retained'))} over {_fmt(inp.get('facts_learned'))}, times one hundred, which is {_fmt(res['retention_percent'])}.",
            f"The facts lost are {_fmt(inp.get('facts_learned'))} minus {_fmt(inp.get('facts_retained'))}, which is {_fmt(res['facts_lost'])}.",
            f"The retention per test is {_fmt(inp.get('facts_retained'))} over {_fmt(inp.get('tests'))}, which is {_fmt(res['retention_per_test'])}."]

def alt_line(inp, res):
    return f"Work it again from the lost: a hundred times the facts lost over the facts learned are {_fmt(res['lost_percent'])} percent lost."

def alt_agrees(inp, res):
    return _r5(100 * (int(inp.get("facts_learned")) - int(inp.get("facts_retained"))) / int(inp.get("facts_learned"))) == res["lost_percent"] if int(inp.get("facts_learned")) > 0 else res["lost_percent"] == 0.0

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"retention percent {_fmt(res['retention_percent'])}",
            f"facts lost {_fmt(res['facts_lost'])}",
            f"retention per test {_fmt(res['retention_per_test'])}",
            f"lost percent {_fmt(res['lost_percent'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        l = rng.randrange(1, 201)
        r = rng.randrange(0, l + 1)
        if r * 100 // l > 50:
            over += 1
    return f"100 seeded minds: {over} over fifty percent retention and {100 - over} at or under it."

inputs = {'facts_learned': 200, 'facts_retained': 170, 'tests': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

