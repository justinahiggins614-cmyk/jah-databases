"""Demo program for the Probabilistic Computing Calculator Database (probabilistic-computing-calculator-signature).
Run: python3 demo-probabilistic-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# probabilistic-computing-calculator-signature record 1: What A Probabilistic Computing Calculator Is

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
    n = inp.get("trials")
    p = inp.get("probability")
    t = inp.get("attempts")
    if not _is_whole(n) or n < 1 or n > 100000:
        return {"error": "The trials must be a whole number from one to one hundred thousand."}
    if not _is_num(p) or p <= 0 or p >= 1:
        return {"error": "The probability must be a number more than zero and less than one."}
    if not _is_whole(t) or t < 1 or t > 100:
        return {"error": "The attempts must be a whole number from one to one hundred."}
    n = int(n)
    p = float(p)
    t = int(t)
    var = _r5(n * p * (1 - p))
    return {"trials": n, "probability": p, "attempts": t,
            "expected_ones": _r5(n * p),
            "variance": var,
            "std_dev": _r5(math.sqrt(var)),
            "success_probability": _r5(1 - (1 - p) ** t)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('trials'))} trials with probability {_fmt(inp.get('probability'))} "
            f"over {_fmt(inp.get('attempts'))} attempts")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The expected ones are {_fmt(inp.get('trials'))} times "
            f"{_fmt(inp.get('probability'))}, which is {_fmt(res['expected_ones'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The expected ones are {_fmt(inp.get('trials'))} times {_fmt(inp.get('probability'))}, which is {_fmt(res['expected_ones'])}.",
            f"The variance is {_fmt(inp.get('trials'))} times {_fmt(inp.get('probability'))} times one minus {_fmt(inp.get('probability'))}, which is {_fmt(res['variance'])}.",
            f"The success probability is one minus one minus {_fmt(inp.get('probability'))} to the power of {_fmt(inp.get('attempts'))}, which is {_fmt(res['success_probability'])}."]

def alt_line(inp, res):
    return (f"Divide back: the expected ones over the trials are "
            f"{_fmt(res['expected_ones'])} over {_fmt(inp.get('trials'))}, which is "
            f"{_fmt(_r5(res['expected_ones'] / int(inp.get('trials'))))}, the probability.")

def alt_agrees(inp, res):
    return _r5(res["expected_ones"] / int(inp.get("trials"))) == _r5(inp.get("probability"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"expected ones {_fmt(res['expected_ones'])}",
            f"variance {_fmt(res['variance'])}",
            f"standard deviation {_fmt(res['std_dev'])}",
            f"success probability {_fmt(res['success_probability'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 10001)
        p = rng.randrange(1, 100) / 100.0
        if n * p > 1000:
            over += 1
    return f"100 seeded probabilistic runs: {over} with expected ones over a thousand and {100 - over} at or under it."

inputs = {'trials': 100, 'probability': 0.4, 'attempts': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

