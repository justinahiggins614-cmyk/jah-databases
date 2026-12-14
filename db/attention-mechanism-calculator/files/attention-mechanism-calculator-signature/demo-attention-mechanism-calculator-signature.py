"""Demo program for the Attention Mechanism Calculator Database (attention-mechanism-calculator-signature).
Run: python3 demo-attention-mechanism-calculator-signature.py
The calculator computes from the numbers given.
"""
# attention-mechanism-calculator-signature record 1: What An Attention Mechanism Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries.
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

def _sigmoid(z):
    if z >= 0:
        return 1.0 / (1.0 + math.exp(-z))
    ez = math.exp(z)
    return ez / (1.0 + ez)

def calc_compute(inp):
    q = inp.get("q")
    k1 = inp.get("k1")
    k2 = inp.get("k2")
    v1 = inp.get("v1")
    v2 = inp.get("v2")
    dk = inp.get("d_k")
    for _v in (q, k1, k2, v1, v2, dk):
        if not _is_num(_v):
            return {"error": "Each input must be a number."}
    if dk <= 0:
        return {"error": "The head size must be above zero."}
    s1 = q * k1 / math.sqrt(dk)
    s2 = q * k2 / math.sqrt(dk)
    m = max(s1, s2)
    e1 = math.exp(s1 - m)
    e2 = math.exp(s2 - m)
    w1 = e1 / (e1 + e2)
    w2 = e2 / (e1 + e2)
    out = w1 * v1 + w2 * v2
    return {"q": q, "k1": k1, "k2": k2, "v1": v1, "v2": v2, "d_k": dk,
            "score1": _r5(s1), "score2": _r5(s2), "weight1": _r5(w1), "weight2": _r5(w2),
            "output": _r5(out)}

def _inputs_phrase(inp):
    return (f"a query of {_fmt(inp.get('q'))}, keys of {_fmt(inp.get('k1'))} and "
            f"{_fmt(inp.get('k2'))}, values of {_fmt(inp.get('v1'))} and {_fmt(inp.get('v2'))}, "
            f"and a head size of {_fmt(inp.get('d_k'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"the output is {_fmt(res['weight1'])} times {_fmt(inp.get('v1'))} plus "
            f"{_fmt(res['weight2'])} times {_fmt(inp.get('v2'))}, which is {_fmt(res['output'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    q = inp.get("q")
    k1 = inp.get("k1")
    k2 = inp.get("k2")
    v1 = inp.get("v1")
    v2 = inp.get("v2")
    dk = inp.get("d_k")
    return [f"The first score is {_fmt(q)} times {_fmt(k1)} over the square root of {_fmt(dk)}, which is {_fmt(res['score1'])}.",
            f"The second score is {_fmt(q)} times {_fmt(k2)} over the square root of {_fmt(dk)}, which is {_fmt(res['score2'])}.",
            f"The weights are the exponentials of the scores over their sum, which are {_fmt(res['weight1'])} and {_fmt(res['weight2'])}.",
            f"The output is {_fmt(res['weight1'])} times {_fmt(v1)} plus {_fmt(res['weight2'])} times {_fmt(v2)}.",
            f"The output is {_fmt(res['output'])}."]

def alt_line(inp, res):
    return (f"Work it from the weights: {_fmt(res['weight1'])} plus {_fmt(res['weight2'])} is "
            f"one, so the output is a weighted average of the two values.")

def alt_agrees(inp, res):
    return abs((res["weight1"] + res["weight2"]) - 1.0) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"first score {_fmt(res['score1'])}",
            f"second score {_fmt(res['score2'])}",
            f"first weight {_fmt(res['weight1'])}",
            f"second weight {_fmt(res['weight2'])}",
            f"output {_fmt(res['output'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        q = (rng.randrange(-10, 11)) / 2.0
        k1 = (rng.randrange(-10, 11)) / 2.0
        k2 = (rng.randrange(-10, 11)) / 2.0
        v1 = rng.randrange(-10, 21)
        v2 = rng.randrange(-10, 21)
        s1 = q * k1
        s2 = q * k2
        m = max(s1, s2)
        e1 = math.exp(s1 - m)
        e2 = math.exp(s2 - m)
        w1 = e1 / (e1 + e2)
        out = w1 * v1 + (1.0 - w1) * v2
        if out > 5:
            over += 1
    return f"100 seeded attentions: {over} with an output over 5 and {100 - over} at or under it."

inputs = {'q': 1, 'k1': 1, 'k2': 0, 'v1': 10, 'v2': 0, 'd_k': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

