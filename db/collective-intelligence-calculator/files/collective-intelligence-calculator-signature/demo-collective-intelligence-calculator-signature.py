"""Demo program for the Collective Intelligence Calculator Database (collective-intelligence-calculator-signature).
Run: python3 demo-collective-intelligence-calculator-signature.py
The calculator computes from the numbers given.
"""
# collective-intelligence-calculator-signature record 1: What A Collective Intelligence Calculator Is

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
    n = inp.get("agents")
    p = inp.get("accuracy")
    if not _is_whole(n) or n < 1 or n > 101:
        return {"error": "The agents must be a whole number from one to one hundred one."}
    if not _is_num(p) or p <= 0 or p >= 1:
        return {"error": "The individual accuracy must be a number greater than zero and less than one."}
    need = n // 2 + 1
    maj = 0.0
    for k in range(need, n + 1):
        maj += _comb(n, k) * (p ** k) * ((1 - p) ** (n - k))
    maj = _r5(maj)
    gain = _r5(maj - p)
    err = _r5(1 - maj)
    div = _r5(p * (1 - p))
    return {"agents": int(n), "accuracy": p,
            "majority_accuracy": maj, "wisdom_gain": gain,
            "error_rate": err, "diversity": div}
def _inputs_phrase(inp):
    return f"a crowd of {_fmt(inp.get('agents'))} agents, each right {_fmt(inp.get('accuracy'))} of the time" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The majority accuracy is the binomial sum of correct majorities for {_fmt(inp.get('agents'))} agents at {_fmt(inp.get('accuracy'))}, which is {_fmt(res['majority_accuracy'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The majority accuracy is the binomial sum of correct majorities for {_fmt(inp.get('agents'))} agents at {_fmt(inp.get('accuracy'))}, which is {_fmt(res['majority_accuracy'])}." , f"The wisdom gain is {_fmt(res['majority_accuracy'])} minus {_fmt(inp.get('accuracy'))}, which is {_fmt(res['wisdom_gain'])}." , f"The error is one minus {_fmt(res['majority_accuracy'])}, which is {_fmt(res['error_rate'])}." ]
def alt_line(inp, res):
    return f"Check the diversity the other way: the accuracy times one minus the accuracy is {_fmt(_r5(res['accuracy'] * (1 - res['accuracy'])))}, which is the diversity." 
def alt_agrees(inp, res):
    return abs(res["diversity"] - res["accuracy"] * (1 - res["accuracy"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"majority accuracy {_fmt(res['majority_accuracy'])}", f"wisdom gain {_fmt(res['wisdom_gain'])}", f"error rate {_fmt(res['error_rate'])}", f"diversity {_fmt(res['diversity'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 102)
        p = rng.randrange(1, 100) / 100
        if p > 0.5:
            over += 1
    return f'100 seeded crowds: {over} with an individual accuracy over one half and {100 - over} at or under it.'

inputs = {'agents': 4, 'accuracy': 0.4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

