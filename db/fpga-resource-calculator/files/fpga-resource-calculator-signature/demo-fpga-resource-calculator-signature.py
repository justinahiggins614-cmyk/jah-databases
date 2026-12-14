"""Demo program for the FPGA Resource Calculator Database (fpga-resource-calculator-signature).
Run: python3 demo-fpga-resource-calculator-signature.py
The calculator computes from the numbers given.
"""
# fpga-resource-calculator-signature record 1: What An FPGA Resource Calculator Is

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
    total_luts = inp.get("total_luts")
    used_luts = inp.get("used_luts")
    total_bram = inp.get("total_bram")
    used_bram = inp.get("used_bram")
    if not _is_whole(total_luts) or total_luts < 100 or total_luts > 1000000:
        return {"error": "The total logic cells must be a whole number from one hundred to one million."}
    if not _is_whole(used_luts) or used_luts < 0 or used_luts > 1000000:
        return {"error": "The used logic cells must be a whole number from zero to one million."}
    if not _is_whole(total_bram) or total_bram < 1 or total_bram > 10000:
        return {"error": "The total memory blocks must be a whole number from one to ten thousand."}
    if not _is_whole(used_bram) or used_bram < 0 or used_bram > 10000:
        return {"error": "The used memory blocks must be a whole number from zero to ten thousand."}
    if not (used_luts <= total_luts):
        return {"error": "The used logic cells must not exceed the total logic cells."}
    if not (used_bram <= total_bram):
        return {"error": "The used memory blocks must not exceed the total memory blocks."}
    lut_util_pct = _r5(used_luts / total_luts * 100)
    bram_util_pct = _r5(used_bram / total_bram * 100)
    total_resources = _r5(total_luts + total_bram * 100)
    avg_util_pct = _r5((lut_util_pct + bram_util_pct) / 2)
    return {"total_luts": int(total_luts), "used_luts": int(used_luts), "total_bram": int(total_bram), "used_bram": int(used_bram), "lut_util_pct": lut_util_pct, "bram_util_pct": bram_util_pct, "total_resources": total_resources, "avg_util_pct": avg_util_pct}
def _inputs_phrase(inp):
    return f"a fpga resource with {_fmt(inp.get('total_luts'))} logic cells, {_fmt(inp.get('used_luts'))} logic cells, {_fmt(inp.get('total_bram'))} memory blocks and {_fmt(inp.get('used_bram'))} memory blocks" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The logic utilization is the used logic cells over the total logic cells times a hundred, which is {_fmt(res['lut_util_pct'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The logic utilization is the used logic cells over the total logic cells times a hundred, which is {_fmt(res['lut_util_pct'])}" , f"The memory utilization is the used memory blocks over the total memory blocks times a hundred, which is {_fmt(res['bram_util_pct'])}" , f"The total resources is the total logic cells plus the total memory blocks times a hundred, which is {_fmt(res['total_resources'])}" ]
def alt_line(inp, res):
    return f"Check the average utilization the other way: the logic utilization plus the memory utilization over two is {_fmt(_r5((res['lut_util_pct'] + res['bram_util_pct']) / 2))}, which is the average utilization." 
def alt_agrees(inp, res):
    return abs(res["avg_util_pct"] - (res["lut_util_pct"] + res["bram_util_pct"]) / 2) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"logic utilization {_fmt(res['lut_util_pct'])}", f"memory utilization {_fmt(res['bram_util_pct'])}", f"total resources {_fmt(res['total_resources'])}", f"average utilization {_fmt(res['avg_util_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['total_luts'] = rng.randrange(100, 1000000 + 1)
        d['used_luts'] = rng.randrange(0, 1000000 + 1)
        d['total_bram'] = rng.randrange(1, 10000 + 1)
        d['used_bram'] = rng.randrange(0, 10000 + 1)
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['lut_util_pct'] > 40.0:
            over += 1
    return f'100 seeded fpga resource: {over} with logic utilization over {_fmt(40.0)} and {100 - over} at or under it.'

inputs = {'total_luts': 10000, 'used_luts': 4000, 'total_bram': 100, 'used_bram': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

