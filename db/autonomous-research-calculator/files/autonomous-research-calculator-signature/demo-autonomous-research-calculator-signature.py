"""Demo program for the Autonomous Research Calculator Database (autonomous-research-calculator-signature).
Run: python3 demo-autonomous-research-calculator-signature.py
The calculator computes from the numbers given.
"""
# autonomous-research-calculator-signature record 1: What An Autonomous Research Calculator Is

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
    t = inp.get("topics")
    h = inp.get("hypotheses")
    e = inp.get("experiments")
    if not _is_whole(t) or t < 1 or t > 50:
        return {"error": "The topics must be a whole number from one to fifty."}
    if not _is_whole(h) or h < 0 or h > 500:
        return {"error": "The hypotheses must be a whole number from zero to five hundred."}
    if not _is_whole(e) or e < 0 or e > 5000:
        return {"error": "The experiments must be a whole number from zero to five thousand."}
    t = int(t)
    h = int(h)
    e = int(e)
    papers = e // 20
    return {"topics": t, "hypotheses": h, "experiments": e,
            "hypotheses_per_topic": _r5(h / t),
            "experiments_per_hypothesis": _r5(e / h) if h > 0 else 0.0,
            "papers": papers,
            "discovery_rate": _r5(papers / e * 100) if e > 0 else 0.0}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('topics'))} topics with {_fmt(inp.get('hypotheses'))} "
            f"hypotheses and {_fmt(inp.get('experiments'))} experiments")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The papers are {_fmt(inp.get('experiments'))} experiments at one paper "
            f"per twenty experiments, which is {_fmt(res['papers'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The hypotheses per topic are {_fmt(inp.get('hypotheses'))} over {_fmt(inp.get('topics'))}, which is {_fmt(res['hypotheses_per_topic'])}.",
            f"The experiments per hypothesis are {_fmt(inp.get('experiments'))} over {_fmt(inp.get('hypotheses'))}, which is {_fmt(res['experiments_per_hypothesis'])}.",
            f"The papers are {_fmt(inp.get('experiments'))} experiments at one paper per twenty experiments, which is {_fmt(res['papers'])}."]

def alt_line(inp, res):
    return (f"Multiply back: the topics times the hypotheses per topic are "
            f"{_fmt(inp.get('topics'))} times {_fmt(res['hypotheses_per_topic'])}, which is "
            f"{_fmt(_r5(int(inp.get('topics')) * res['hypotheses_per_topic']))}, the hypotheses.")

def alt_agrees(inp, res):
    return _r5(int(inp.get("topics")) * res["hypotheses_per_topic"]) == _r5(inp.get("hypotheses"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"hypotheses per topic {_fmt(res['hypotheses_per_topic'])}",
            f"experiments per hypothesis {_fmt(res['experiments_per_hypothesis'])}",
            f"papers {_fmt(res['papers'])}",
            f"discovery rate {_fmt(res['discovery_rate'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = rng.randrange(1, 11)
        h = rng.randrange(0, 51)
        e = rng.randrange(0, 501)
        if e // 20 > 10:
            over += 1
    return f"100 seeded research programs: {over} with more than ten papers and {100 - over} at or under it."

inputs = {'topics': 6, 'hypotheses': 24, 'experiments': 120}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

