"""Demo program for the Clinical Genomics Calculator Database (clinical-genomics-calculator-signature).
Run: python3 demo-clinical-genomics-calculator-signature.py
The calculator computes from the numbers given.
"""
# clinical-genomics-calculator-signature record 1: What A Clinical Genomics Calculator Is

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
    tot = inp.get("total_reads")
    mapr = inp.get("mapped_reads")
    tgt = inp.get("target_mb")
    var = inp.get("variants")
    dep = inp.get("mean_depth")
    for k, val, lo, hi in (("total reads", tot, 1000, 100000000), ("mapped reads", mapr, 1000, 100000000), ("target megabases", tgt, 0.1, 10000), ("variants", var, 0, 1000000), ("mean depth", dep, 0.1, 1000)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    rate = _r5(mapr / tot * 100)
    vpm = _r5(var / tgt)
    rpm = _r5(tot / tgt)
    dpv = _r5(dep / var) if var > 0 else 0
    return {"total_reads": tot, "mapped_reads": mapr, "target_mb": tgt, "variants": var, "mean_depth": dep,
            "mapping_rate": rate, "variants_per_mb": vpm, "reads_per_mb": rpm, "depth_per_variant": dpv}
def _inputs_phrase(inp):
    return f"total reads {_fmt(inp.get('total_reads'))}, mapped reads {_fmt(inp.get('mapped_reads'))}, target {_fmt(inp.get('target_mb'))}, variants {_fmt(inp.get('variants'))}, and depth {_fmt(inp.get('mean_depth'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The mapping rate is the mapped reads over the total reads times one hundred, which is {_fmt(res['mapping_rate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The mapping rate is the mapped reads over the total reads times one hundred, which is {_fmt(res['mapping_rate'])}." , f"The variants per target is the variants over the target, which is {_fmt(res['variants_per_mb'])}." , f"The reads per target is the total reads over the target, which is {_fmt(res['reads_per_mb'])}." ]
def alt_line(inp, res):
    return f"Check the reads per target the other way: the total reads over the target is {_fmt(res['reads_per_mb'])}." 
def alt_agrees(inp, res):
    return abs(_r5(res["total_reads"] / res["target_mb"]) - res["reads_per_mb"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mapping rate {_fmt(res['mapping_rate'])}", f"variants per target {_fmt(res['variants_per_mb'])}", f"reads per target {_fmt(res['reads_per_mb'])}", f"depth per variant {_fmt(res['depth_per_variant'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        tot = rng.randrange(1000, 100000001)
        mapr = rng.randrange(1000, tot + 1)
        if mapr / tot * 100 > 80:
            over += 1
    return f'100 seeded genomes: {over} map more than eighty in a hundred reads and {100 - over} map eighty or less.'

inputs = {'total_reads': 1000000, 'mapped_reads': 900000, 'target_mb': 100, 'variants': 5000, 'mean_depth': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

