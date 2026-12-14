"""Demo program for the Megastructure Engineering Explorer Database (megastructure-engineering-explorer-signature).
Run: python3 demo-megastructure-engineering-explorer-signature.py
The calculator computes from the numbers given.
"""
# megastructure-engineering-explorer-signature record 1: What A Megastructure Engineering Explorer Is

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
    rings = inp.get("rings")
    segments = inp.get("segments")
    mass = inp.get("mass")
    spans = inp.get("spans")
    if not _is_whole(rings) or rings < 2 or rings > 1000:
        return {"error": "The ring count must be a whole number from two to one thousand."}
    if not _is_whole(segments) or segments < 2 or segments > 100000:
        return {"error": "The segment count must be a whole number from two to one hundred thousand."}
    if not _is_whole(mass) or mass < 2 or mass > 1000000:
        return {"error": "The mass count must be a whole number from two to one million."}
    if not _is_whole(spans) or spans < 2 or spans > 10000:
        return {"error": "The span count must be a whole number from two to ten thousand."}
    segments_per_ring = _r5(inp.get("segments") / inp.get("rings") if inp.get("rings") > 0 else 0)
    mass_per_segment = _r5(inp.get("mass") / inp.get("segments") if inp.get("segments") > 0 else 0)
    spans_per_ring = _r5(inp.get("spans") / inp.get("rings") if inp.get("rings") > 0 else 0)
    total_build = _r5(inp.get("mass") + inp.get("segments"))
    return {"rings": rings, "segments": segments, "mass": mass, "spans": spans, "segments_per_ring": segments_per_ring, "mass_per_segment": mass_per_segment, "spans_per_ring": spans_per_ring, "total_build": total_build}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('rings'))}, {_fmt(inp.get('segments'))}, {_fmt(inp.get('mass'))}, and {_fmt(inp.get('spans'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The segments per ring is {_fmt(res['segments_per_ring'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The segments per ring are the segments over the rings, which is {_fmt(res['segments_per_ring'])}." , f"The mass per segment are the mass over the segments, which is {_fmt(res['mass_per_segment'])}." , f"The spans per ring are the spans over the rings, which is {_fmt(res['spans_per_ring'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the segments per ring times the rings gives {_fmt(_r5(res['segments_per_ring'] * (inp.get('rings'))))} which is the segment count." 
def alt_agrees(inp, res):
    return abs(_r5(res['segments_per_ring'] * (inp.get('rings'))) - (inp.get('segments'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"segments per ring {_fmt(res['segments_per_ring'])}", f"mass per segment {_fmt(res['mass_per_segment'])}", f"spans per ring {_fmt(res['spans_per_ring'])}", f"total build {_fmt(res['total_build'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'rings': rng.randrange(2, 1001), 'segments': rng.randrange(2, 100001), 'mass': rng.randrange(2, 1000001), 'spans': rng.randrange(2, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["segments_per_ring"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a segments per ring above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'rings': 10, 'segments': 1000, 'mass': 10000, 'spans': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

