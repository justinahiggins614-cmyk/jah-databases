"""Demo program for the Stochastic Optimization Calculator Database (stochastic-optimization-calculator-signature).
Run: python3 demo-stochastic-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# stochastic-optimization-calculator-signature record 1: What A Stochastic Optimization Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    dimensions = inp.get('dimensions')
    if not _is_whole(dimensions) or dimensions < 1 or dimensions > 100:
        return {"error": 'The dimensions must be a whole number from one to one hundred.'}
    samples = inp.get('samples')
    if not _is_whole(samples) or samples < 10 or samples > 10000:
        return {"error": 'The samples must be a whole number from ten to ten thousand.'}
    learning_rate = inp.get('learning_rate')
    if not _is_num(learning_rate) or learning_rate < 0.01 or learning_rate > 1:
        return {"error": 'The learning rate must be a number from one hundredth to one.'}
    grads = dimensions * samples
    step = _r5(learning_rate / math.sqrt(samples))
    improve = _r5(learning_rate * dimensions)
    iters = _r5(samples / dimensions)
    return {"dimensions": int(dimensions), "samples": int(samples),
            "learning_rate": learning_rate, "gradient_evaluations": grads,
            "step_size": step, "expected_improvement": improve,
            "iterations": iters}
def _inputs_phrase(inp):
    return f"a stochastic optimization of {_fmt(inp.get('dimensions'))} dimensions, {_fmt(inp.get('samples'))} samples, and learning rate {_fmt(inp.get('learning_rate'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The gradient evaluations are {_fmt(inp.get('dimensions'))} times {_fmt(inp.get('samples'))}, which is {_fmt(res['gradient_evaluations'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The gradient evaluations are {_fmt(inp.get('dimensions'))} times {_fmt(inp.get('samples'))}, which is {_fmt(res['gradient_evaluations'])}." , f"The step size is {_fmt(inp.get('learning_rate'))} over the square root of {_fmt(inp.get('samples'))}, which is {_fmt(res['step_size'])}." , f"The iterations are {_fmt(inp.get('samples'))} over {_fmt(inp.get('dimensions'))}, which is {_fmt(res['iterations'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the gradient evaluations over the samples is {_fmt(_r5(res['gradient_evaluations'] / res['samples']))}, which is the dimensions." 
def alt_agrees(inp, res):
    return abs(res["gradient_evaluations"] / res["samples"] - res["dimensions"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"gradient evaluations {_fmt(res['gradient_evaluations'])}", f"step size {_fmt(res['step_size'])}", f"expected improvement {_fmt(res['expected_improvement'])}", f"iterations {_fmt(res['iterations'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        dimensions = rng.randrange(1, 101)
        samples = rng.randrange(10, 10001)
        learning_rate = rng.randrange(1, 101) / 100
        r = calc_compute(dict(dimensions=dimensions, samples=samples, learning_rate=learning_rate))
        if r.get('gradient_evaluations', 0) > 400:
            over += 1
    return f'100 seeded stochastic Optimization Calculators: {over} with a gradient evaluations over {_fmt(400)} and {100 - over} at or under it.'

inputs = {'dimensions': 4, 'samples': 100, 'learning_rate': 0.1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

