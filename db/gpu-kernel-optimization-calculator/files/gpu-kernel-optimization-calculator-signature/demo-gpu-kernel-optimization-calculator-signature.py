"""Demo program for the GPU Kernel Optimization Calculator Database (gpu-kernel-optimization-calculator-signature).
Run: python3 demo-gpu-kernel-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# gpu-kernel-optimization-calculator-signature record 1: What A GPU Kernel Optimization Calculator Is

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
    threads = inp.get("threads")
    blocks = inp.get("blocks")
    occ = inp.get("occupancy")
    if not _is_whole(threads) or threads < 32 or threads > 100000:
        return {"error": "The threads must be a whole number from thirty-two to one hundred thousand."}
    if not _is_whole(blocks) or blocks < 1 or blocks > 10000:
        return {"error": "The blocks must be a whole number from one to ten thousand."}
    if not _is_num(occ) or occ < 0.1 or occ > 1:
        return {"error": "The occupancy must be a number from one tenth to one."}
    total = _r5(threads * blocks)
    active = _r5(total * occ)
    warps = _r5(total / 32)
    eff = _r5(occ * 100)
    return {"threads": threads, "blocks": blocks, "occupancy": occ,
            "total_threads": total, "active_threads": active,
            "warps": warps, "efficiency": eff}
def _inputs_phrase(inp):
    return f"a kernel with {_fmt(inp.get('threads'))} threads and {_fmt(inp.get('blocks'))} blocks at occupancy {_fmt(inp.get('occupancy'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total threads are {_fmt(inp.get('threads'))} times {_fmt(inp.get('blocks'))}, which is {_fmt(res['total_threads'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total threads are {_fmt(inp.get('threads'))} times {_fmt(inp.get('blocks'))}, which is {_fmt(res['total_threads'])}." , f"The active threads are {_fmt(res['total_threads'])} times {_fmt(inp.get('occupancy'))}, which is {_fmt(res['active_threads'])}." , f"The warps are {_fmt(res['total_threads'])} over thirty-two, which is {_fmt(res['warps'])}." ]
def alt_line(inp, res):
    return f"Check the total threads the other way: the warps times thirty-two is {_fmt(_r5(res['warps'] * 32))}, which is close to the total threads." 
def alt_agrees(inp, res):
    return abs(res["total_threads"] - res["warps"] * 32) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total threads {_fmt(res['total_threads'])}", f"active threads {_fmt(res['active_threads'])}", f"warps {_fmt(res['warps'])}", f"efficiency {_fmt(res['efficiency'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"threads": rng.randrange(32, 100001), "blocks": rng.randrange(1, 10001), "occupancy": rng.randrange(10, 101) / 100}
        res = calc_compute(inp)
        if res["total_threads"] > 1000000:
            over += 1
    return f'100 seeded GPU kernel optimization calculators: {over} over one million threads and {100 - over} at or under one million threads.'

inputs = {'threads': 256, 'blocks': 100, 'occupancy': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

