"""Demo program for the Adaptive Signal Processing Calculator Database (adaptive-signal-processing-calculator-signature).
Run: python3 demo-adaptive-signal-processing-calculator-signature.py
The calculator computes from the numbers given.
"""
# adaptive-signal-processing-calculator-signature record 1: What An Adaptive Signal Processing Calculator Is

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
    mu = inp.get("step_size")
    p = inp.get("input_power")
    L = inp.get("filter_length")
    if not _is_num(mu) or mu <= 0 or mu > 0.1:
        return {"error": "The step size must be a number greater than zero and no more than one tenth."}
    if not _is_num(p) or p <= 0 or p > 10:
        return {"error": "The input power must be a number greater than zero and no more than ten."}
    if not _is_whole(L) or L < 1 or L > 100:
        return {"error": "The filter length must be a whole number from one to one hundred."}
    mu_max = _r5(2 / (L * p))
    misadj = _r5(mu * L * p / 2)
    tau = _r5(1 / (mu * p))
    margin = _r5(mu_max - mu)
    return {"step_size": mu, "input_power": p, "filter_length": int(L),
            "max_step": mu_max, "misadjustment": misadj,
            "time_constant": tau, "stability_margin": margin}
def _inputs_phrase(inp):
    return f"a filter with a step size of {_fmt(inp.get('step_size'))}, an input power of {_fmt(inp.get('input_power'))}, and a length of {_fmt(inp.get('filter_length'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The largest stable step is two over {_fmt(inp.get('filter_length'))} times {_fmt(inp.get('input_power'))}, which is {_fmt(res['max_step'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The largest stable step is two over {_fmt(inp.get('filter_length'))} times {_fmt(inp.get('input_power'))}, which is {_fmt(res['max_step'])}." , f"The misadjustment is {_fmt(inp.get('step_size'))} times {_fmt(inp.get('filter_length'))} times {_fmt(inp.get('input_power'))} over two, which is {_fmt(res['misadjustment'])}." , f"The time constant is one over {_fmt(inp.get('step_size'))} times {_fmt(inp.get('input_power'))}, which is {_fmt(res['time_constant'])}." ]
def alt_line(inp, res):
    return f"Check the stability margin the other way: the largest stable step minus the step size is {_fmt(_r5(res['max_step'] - res['step_size']))}, which is the stability margin." 
def alt_agrees(inp, res):
    return abs(res["stability_margin"] - (res["max_step"] - res["step_size"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"largest stable step {_fmt(res['max_step'])}", f"misadjustment {_fmt(res['misadjustment'])}", f"time constant {_fmt(res['time_constant'])}", f"stability margin {_fmt(res['stability_margin'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        mu = rng.randrange(1, 101) / 1000
        p = rng.randrange(1, 101) / 10
        L = rng.randrange(1, 101)
        if mu * L * p / 2 > 0.1:
            over += 1
    return f'100 seeded filters: {over} with a misadjustment over one tenth and {100 - over} at or under it.'

inputs = {'step_size': 0.01, 'input_power': 2, 'filter_length': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

