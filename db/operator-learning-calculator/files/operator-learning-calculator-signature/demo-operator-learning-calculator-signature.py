"""Demo program for the Operator Learning Calculator Database (operator-learning-calculator-signature).
Run: python3 demo-operator-learning-calculator-signature.py
The calculator computes from the numbers given.
"""
# operator-learning-calculator-signature record 1: What An Operator Learning Calculator Is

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
    operators = inp.get("operators")
    samples = inp.get("samples")
    input_dim = inp.get("input_dim")
    output_dim = inp.get("output_dim")
    if not _is_whole(operators) or operators < 1 or operators > 1000:
        return {"error": "The operator count must be a whole number from one to one thousand."}
    if not _is_whole(samples) or samples < 1 or samples > 100000:
        return {"error": "The sample count must be a whole number from one to one hundred thousand."}
    if not _is_whole(input_dim) or input_dim < 1 or input_dim > 10000:
        return {"error": "The input size must be a whole number from one to ten thousand."}
    if not _is_whole(output_dim) or output_dim < 1 or output_dim > 10000:
        return {"error": "The output size must be a whole number from one to ten thousand."}
    samples_per_operator = _r5(inp.get("samples") / inp.get("operators") if inp.get("operators") > 0 else 0)
    io_total = _r5(inp.get("input_dim") + inp.get("output_dim"))
    dim_ratio = _r5(inp.get("input_dim") / inp.get("output_dim") if inp.get("output_dim") > 0 else 0)
    total_samples = _r5(inp.get("samples") * inp.get("operators"))
    return {"operators": operators, "samples": samples, "input_dim": input_dim, "output_dim": output_dim, "samples_per_operator": samples_per_operator, "io_total": io_total, "dim_ratio": dim_ratio, "total_samples": total_samples}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('operators'))}, {_fmt(inp.get('samples'))}, {_fmt(inp.get('input_dim'))}, and {_fmt(inp.get('output_dim'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The samples per operator is {_fmt(res['samples_per_operator'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The samples per operator are the samples over the operators, which is {_fmt(res['samples_per_operator'])}." , f"The total size is the input size plus the output size, which is {_fmt(res['io_total'])}." , f"The size ratio is the input size over the output size, which is {_fmt(res['dim_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the samples per operator times the operators gives {_fmt(_r5(res['samples_per_operator'] * (inp.get('operators'))))} which is the sample count." 
def alt_agrees(inp, res):
    return abs(_r5(res['samples_per_operator'] * (inp.get('operators'))) - (inp.get('samples'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"samples per operator {_fmt(res['samples_per_operator'])}", f"total size {_fmt(res['io_total'])}", f"size ratio {_fmt(res['dim_ratio'])}", f"total samples {_fmt(res['total_samples'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'operators': rng.randrange(1, 1001), 'samples': rng.randrange(1, 100001), 'input_dim': rng.randrange(1, 10001), 'output_dim': rng.randrange(1, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["samples_per_operator"] > 500.0:
            over += 1
    return f'100 seeded sets: {over} have a samples per operator above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'operators': 10, 'samples': 5000, 'input_dim': 100, 'output_dim': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

