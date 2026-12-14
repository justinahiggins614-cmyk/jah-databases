"""Demo program for the New Material Discovery Generator Database (new-material-discovery-generator-signature).
Run: python3 demo-new-material-discovery-generator-signature.py
The calculator computes from the numbers given.
"""
# new-material-discovery-generator-signature record 1: What A New Material Discovery Generator Is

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
    compounds = inp.get("compounds")
    hits = inp.get("hits")
    verified = inp.get("verified")
    if not _is_whole(samples) or samples < 2 or samples > 10000:
        return {"error": "The sample count must be a whole number from two to ten thousand."}
    if not _is_whole(compounds) or compounds < 2 or compounds > 100000:
        return {"error": "The compound count must be a whole number from two to one hundred thousand."}
    if not _is_whole(hits) or hits < 0 or hits > 1000:
        return {"error": "The hit count must be a whole number from zero to one thousand."}
    if not _is_whole(verified) or verified < 0 or verified > 1000:
        return {"error": "The verified count must be a whole number from zero to one thousand."}
    compounds_per_sample = _r5(inp.get("compounds") / inp.get("samples") if inp.get("samples") > 0 else 0)
    hit_rate = _r5(inp.get("hits") / inp.get("compounds") * 100 if inp.get("compounds") > 0 else 0)
    verified_share = _r5(inp.get("verified") / inp.get("hits") * 100 if inp.get("hits") > 0 else 0)
    total_work = _r5(inp.get("samples") + inp.get("compounds"))
    return {"samples": samples, "compounds": compounds, "hits": hits, "verified": verified, "compounds_per_sample": compounds_per_sample, "hit_rate": hit_rate, "verified_share": verified_share, "total_work": total_work}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('samples'))}, {_fmt(inp.get('compounds'))}, {_fmt(inp.get('hits'))}, and {_fmt(inp.get('verified'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The compounds per sample is {_fmt(res['compounds_per_sample'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The compounds per sample are the compounds over the samples, which is {_fmt(res['compounds_per_sample'])}." , f"The hit rate is the hits over the compounds, times one hundred, which is {_fmt(res['hit_rate'])}." , f"The verified share is the verified over the hits, times one hundred, which is {_fmt(res['verified_share'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the compounds per sample times the samples gives {_fmt(_r5(res['compounds_per_sample'] * (inp.get('samples'))))} which is the compound count." 
def alt_agrees(inp, res):
    return abs(_r5(res['compounds_per_sample'] * (inp.get('samples'))) - (inp.get('compounds'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"compounds per sample {_fmt(res['compounds_per_sample'])}", f"hit rate {_fmt(res['hit_rate'])}", f"verified share {_fmt(res['verified_share'])}", f"total work {_fmt(res['total_work'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'samples': rng.randrange(2, 10001), 'compounds': rng.randrange(2, 100001), 'hits': rng.randrange(0, 1001), 'verified': rng.randrange(0, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["compounds_per_sample"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a compounds per sample above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'samples': 100, 'compounds': 10000, 'hits': 200, 'verified': 150}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

