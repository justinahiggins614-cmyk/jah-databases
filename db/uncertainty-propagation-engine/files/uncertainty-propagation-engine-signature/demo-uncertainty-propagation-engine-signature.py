"""Demo program for the Uncertainty Propagation Engine Database (uncertainty-propagation-engine-signature).
Run: python3 demo-uncertainty-propagation-engine-signature.py
The calculator computes from the numbers given.
"""
# uncertainty-propagation-engine-signature record 1: What An Uncertainty Propagation Engine Is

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
    sources = inp.get("sources")
    samples = inp.get("samples")
    errors = inp.get("errors")
    stages = inp.get("stages")
    if not _is_whole(sources) or sources < 2 or sources > 1000:
        return {"error": "The source count must be a whole number from two to one thousand."}
    if not _is_whole(samples) or samples < 2 or samples > 100000:
        return {"error": "The sample count must be a whole number from two to one hundred thousand."}
    if not _is_whole(errors) or errors < 2 or errors > 10000:
        return {"error": "The error count must be a whole number from two to ten thousand."}
    if not _is_whole(stages) or stages < 2 or stages > 1000:
        return {"error": "The stage count must be a whole number from two to one thousand."}
    samples_per_source = _r5(inp.get("samples") / inp.get("sources") if inp.get("sources") > 0 else 0)
    errors_per_sample = _r5(inp.get("errors") / inp.get("samples") if inp.get("samples") > 0 else 0)
    stages_per_source = _r5(inp.get("stages") / inp.get("sources") if inp.get("sources") > 0 else 0)
    total_points = _r5(inp.get("samples") + inp.get("errors"))
    return {"sources": sources, "samples": samples, "errors": errors, "stages": stages, "samples_per_source": samples_per_source, "errors_per_sample": errors_per_sample, "stages_per_source": stages_per_source, "total_points": total_points}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('sources'))}, {_fmt(inp.get('samples'))}, {_fmt(inp.get('errors'))}, and {_fmt(inp.get('stages'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The samples per source is {_fmt(res['samples_per_source'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The samples per source are the samples over the sources, which is {_fmt(res['samples_per_source'])}." , f"The errors per sample are the errors over the samples, which is {_fmt(res['errors_per_sample'])}." , f"The stages per source are the stages over the sources, which is {_fmt(res['stages_per_source'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the samples per source times the sources gives {_fmt(_r5(res['samples_per_source'] * (inp.get('sources'))))} which is the sample count." 
def alt_agrees(inp, res):
    return abs(_r5(res['samples_per_source'] * (inp.get('sources'))) - (inp.get('samples'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"samples per source {_fmt(res['samples_per_source'])}", f"errors per sample {_fmt(res['errors_per_sample'])}", f"stages per source {_fmt(res['stages_per_source'])}", f"total points {_fmt(res['total_points'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'sources': rng.randrange(2, 1001), 'samples': rng.randrange(2, 100001), 'errors': rng.randrange(2, 10001), 'stages': rng.randrange(2, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["samples_per_source"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a samples per source above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'sources': 10, 'samples': 1000, 'errors': 100, 'stages': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

