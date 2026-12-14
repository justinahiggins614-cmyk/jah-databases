"""Demo program for the AI Interpretability Calculator Database (ai-interpretability-calculator-signature).
Run: python3 demo-ai-interpretability-calculator-signature.py
The calculator computes from the numbers given.
"""
# ai-interpretability-calculator-signature record 1: What A AI Interpretability Calculator Is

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
    features = inp.get("features")
    if not _is_whole(features) or features < 0 or features > 100000:
        return {"error": "The features must be a whole number from zero to one hundred thousand."}
    features = int(features)
    explained_features = inp.get("explained_features")
    if not _is_whole(explained_features) or explained_features < 0 or explained_features > 100000:
        return {"error": "The explained features must be a whole number from zero to one hundred thousand."}
    explained_features = int(explained_features)
    examples = inp.get("examples")
    if not _is_whole(examples) or examples < 0 or examples > 100000:
        return {"error": "The examples must be a whole number from zero to one hundred thousand."}
    examples = int(examples)
    if explained_features > features:
        return {"error": "The explained features cannot be more than the features."}
    coverage_percent = _r5(100 * explained_features / features) if features > 0 else 0.0
    unexplained_features = features - explained_features
    examples_per_feature = _r5(examples / features) if features > 0 else 0.0
    explained_per_example = _r5(explained_features / examples) if examples > 0 else 0.0
    return {"features": features, "explained_features": explained_features, "examples": examples, "coverage_percent": coverage_percent, "unexplained_features": unexplained_features, "examples_per_feature": examples_per_feature, "explained_per_example": explained_per_example}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('features'))} features, {_fmt(inp.get('explained_features'))} explained, {_fmt(inp.get('examples'))} examples"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The coverage percent is {_fmt(inp.get('explained_features'))} over {_fmt(inp.get('features'))}, times one hundred, which is {_fmt(res['coverage_percent'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The coverage percent is {_fmt(inp.get('explained_features'))} over {_fmt(inp.get('features'))}, times one hundred, which is {_fmt(res['coverage_percent'])}.",
            f"The unexplained features are {_fmt(inp.get('features'))} minus {_fmt(inp.get('explained_features'))}, which is {_fmt(res['unexplained_features'])}.",
            f"The examples per feature are {_fmt(inp.get('examples'))} over {_fmt(inp.get('features'))}, which is {_fmt(res['examples_per_feature'])}."]

def alt_line(inp, res):
    return f"Add them back: the explained features plus the unexplained features are {_fmt(inp.get('features'))} features in all."

def alt_agrees(inp, res):
    return int(inp.get("explained_features")) + res["unexplained_features"] == int(inp.get("features"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"coverage percent {_fmt(res['coverage_percent'])}",
            f"unexplained features {_fmt(res['unexplained_features'])}",
            f"examples per feature {_fmt(res['examples_per_feature'])}",
            f"explained per example {_fmt(res['explained_per_example'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.randrange(10, 101)
        e = rng.randrange(0, f + 1)
        if e * 100 // f > 50:
            over += 1
    return f"100 seeded models: {over} over fifty percent coverage and {100 - over} at or under it."

inputs = {'features': 50, 'explained_features': 40, 'examples': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

