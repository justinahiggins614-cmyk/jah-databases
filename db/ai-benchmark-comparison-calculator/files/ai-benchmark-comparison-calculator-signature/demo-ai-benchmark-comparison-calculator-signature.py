"""Demo program for the AI Benchmark Comparison Calculator Database (ai-benchmark-comparison-calculator-signature).
Run: python3 demo-ai-benchmark-comparison-calculator-signature.py
The calculator computes from the numbers given.
"""
# ai-benchmark-comparison-calculator-signature record 1: What A AI Benchmark Comparison Calculator Is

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
    score_a = inp.get("score_a")
    if not _is_num(score_a) or score_a < 0 or score_a > 100000:
        return {"error": "The score of model A must be a number from zero to one hundred thousand."}
    score_a = float(score_a)
    score_b = inp.get("score_b")
    if not _is_num(score_b) or score_b < 0 or score_b > 100000:
        return {"error": "The score of model B must be a number from zero to one hundred thousand."}
    score_b = float(score_b)
    benchmarks = inp.get("benchmarks")
    if not _is_whole(benchmarks) or benchmarks < 1 or benchmarks > 1000:
        return {"error": "The benchmarks must be a whole number from one to one thousand."}
    benchmarks = int(benchmarks)
    difference = _r5(score_a - score_b)
    ratio = _r5(score_a / score_b) if score_b > 0 else 0.0
    average_score = _r5((score_a + score_b) / 2)
    difference_per_benchmark = _r5(difference / benchmarks)
    return {"score_a": score_a, "score_b": score_b, "benchmarks": benchmarks, "difference": difference, "ratio": ratio, "average_score": average_score, "difference_per_benchmark": difference_per_benchmark}

def _inputs_phrase(inp):
    return f"model A at {_fmt(inp.get('score_a'))} and model B at {_fmt(inp.get('score_b'))} over {_fmt(inp.get('benchmarks'))} benchmarks"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The difference is {_fmt(inp.get('score_a'))} minus {_fmt(inp.get('score_b'))}, which is {_fmt(res['difference'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The difference is {_fmt(inp.get('score_a'))} minus {_fmt(inp.get('score_b'))}, which is {_fmt(res['difference'])}.",
            f"The ratio is {_fmt(inp.get('score_a'))} over {_fmt(inp.get('score_b'))}, which is {_fmt(res['ratio'])}.",
            f"The average score is {_fmt(inp.get('score_a'))} plus {_fmt(inp.get('score_b'))} over two, which is {_fmt(res['average_score'])}."]

def alt_line(inp, res):
    return f"Work it again from the average: the score of model A plus the score of model B over two are {_fmt(res['average_score'])} average score."

def alt_agrees(inp, res):
    return _r5((float(inp.get("score_a")) + float(inp.get("score_b"))) / 2) == res["average_score"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"difference {_fmt(res['difference'])}",
            f"ratio {_fmt(res['ratio'])}",
            f"average score {_fmt(res['average_score'])}",
            f"difference per benchmark {_fmt(res['difference_per_benchmark'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 101)
        b = rng.randrange(0, 101)
        if a - b > 0:
            over += 1
    return f"100 seeded comparisons: {over} with model A ahead and {100 - over} with model A behind or tied."

inputs = {'score_a': 80, 'score_b': 70, 'benchmarks': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

