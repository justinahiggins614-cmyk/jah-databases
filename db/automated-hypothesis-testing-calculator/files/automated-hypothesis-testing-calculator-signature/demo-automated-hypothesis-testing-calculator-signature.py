"""Demo program for the Automated Hypothesis Testing Calculator Database (automated-hypothesis-testing-calculator-signature).
Run: python3 demo-automated-hypothesis-testing-calculator-signature.py
The calculator computes from the numbers given.
"""
# automated-hypothesis-testing-calculator-signature record 1: What An Automated Hypothesis Testing Calculator Is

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
    n = inp.get("tests")
    a = inp.get("alpha")
    if not _is_whole(n) or n < 0 or n > 100:
        return {"error": "The tests must be a whole number from zero to one hundred."}
    if not _is_num(a) or a <= 0 or a >= 1:
        return {"error": "The significance level must be a number more than zero and less than one."}
    n = int(n)
    a = float(a)
    return {"tests": n, "alpha": a,
            "expected_false_positives": _r5(n * a),
            "family_wise_error": _r5(1 - (1 - a) ** n),
            "bonferroni_alpha": _r5(a / n) if n > 0 else 0.0,
            "tests_per_false_positive": _r5(1 / a)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('tests'))} tests at significance level {_fmt(inp.get('alpha'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The expected false positives are {_fmt(inp.get('tests'))} times "
            f"{_fmt(inp.get('alpha'))}, which is {_fmt(res['expected_false_positives'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The expected false positives are {_fmt(inp.get('tests'))} times {_fmt(inp.get('alpha'))}, which is {_fmt(res['expected_false_positives'])}.",
            f"The family-wise error is one minus {_fmt(_r5(1 - float(inp.get('alpha'))))} to the power of {_fmt(inp.get('tests'))}, which is {_fmt(res['family_wise_error'])}.",
            f"The Bonferroni level is {_fmt(inp.get('alpha'))} over {_fmt(inp.get('tests'))}, which is {_fmt(res['bonferroni_alpha'])}."]

def alt_line(inp, res):
    return (f"Multiply back: the Bonferroni level times the tests are "
            f"{_fmt(res['bonferroni_alpha'])} times {_fmt(inp.get('tests'))}, which is "
            f"{_fmt(_r5(res['bonferroni_alpha'] * int(inp.get('tests'))))}, the significance level.")

def alt_agrees(inp, res):
    return _r5(res["bonferroni_alpha"] * int(inp.get("tests"))) == _r5(float(inp.get("alpha")))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"expected false positives {_fmt(res['expected_false_positives'])}",
            f"family-wise error {_fmt(res['family_wise_error'])}",
            f"Bonferroni level {_fmt(res['bonferroni_alpha'])}",
            f"tests per false positive {_fmt(res['tests_per_false_positive'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(0, 51)
        a = rng.randrange(1, 11) / 100.0
        if n * a > 2:
            over += 1
    return f"100 seeded test batches: {over} with more than two expected false positives and {100 - over} at or under it."

inputs = {'tests': 20, 'alpha': 0.05}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

