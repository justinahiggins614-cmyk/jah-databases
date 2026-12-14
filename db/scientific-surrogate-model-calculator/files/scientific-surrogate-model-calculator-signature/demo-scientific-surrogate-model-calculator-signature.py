"""Demo program for the Scientific Surrogate Model Calculator Database (scientific-surrogate-model-calculator-signature).
Run: python3 demo-scientific-surrogate-model-calculator-signature.py
The calculator computes from the numbers given.
"""
# scientific-surrogate-model-calculator-signature record 1: What A Scientific Surrogate Model Calculator Is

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
    samples = inp.get("samples")
    features = inp.get("features")
    err = inp.get("err")
    runs = inp.get("runs")
    if not _is_whole(samples) or samples < 1 or samples > 100000:
        return {"error": "The sample count must be a whole number from one to one hundred thousand."}
    if not _is_whole(features) or features < 1 or features > 1000:
        return {"error": "The feature count must be a whole number from one to one thousand."}
    if not _is_num(err) or err < 0 or err > 100:
        return {"error": "The error must be a number from zero to one hundred."}
    if not _is_whole(runs) or runs < 1 or runs > 10000:
        return {"error": "The run count must be a whole number from one to ten thousand."}
    samples_per_feature = _r5(inp.get("samples") / inp.get("features") if inp.get("features") > 0 else 0)
    error_per_sample = _r5(inp.get("err") / inp.get("samples") if inp.get("samples") > 0 else 0)
    total_work = _r5(inp.get("samples") * inp.get("runs"))
    runs_per_feature = _r5(inp.get("runs") / inp.get("features") if inp.get("features") > 0 else 0)
    return {"samples": samples, "features": features, "err": err, "runs": runs, "samples_per_feature": samples_per_feature, "error_per_sample": error_per_sample, "total_work": total_work, "runs_per_feature": runs_per_feature}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('samples'))}, {_fmt(inp.get('features'))}, {_fmt(inp.get('err'))}, and {_fmt(inp.get('runs'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The samples per feature is {_fmt(res['samples_per_feature'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The samples per feature are the samples over the features, which is {_fmt(res['samples_per_feature'])}." , f"The error per sample is the error over the samples, which is {_fmt(res['error_per_sample'])}." , f"The total work is the samples times the runs, which is {_fmt(res['total_work'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the samples per feature times the features gives {_fmt(_r5(res['samples_per_feature'] * (inp.get('features'))))} which is the sample count." 
def alt_agrees(inp, res):
    return abs(_r5(res['samples_per_feature'] * (inp.get('features'))) - (inp.get('samples'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"samples per feature {_fmt(res['samples_per_feature'])}", f"error per sample {_fmt(res['error_per_sample'])}", f"total work {_fmt(res['total_work'])}", f"runs per feature {_fmt(res['runs_per_feature'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'samples': rng.randrange(1, 100001), 'features': rng.randrange(1, 1001), 'err': rng.randrange(0, 10001) / 100, 'runs': rng.randrange(1, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["samples_per_feature"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a samples per feature above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'samples': 1000, 'features': 10, 'err': 5, 'runs': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

