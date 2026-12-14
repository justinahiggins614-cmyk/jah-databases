"""Demo program for the Calculator Network Database (calculator-network-signature).
Run: python3 demo-calculator-network-signature.py
The calculator computes from the numbers given.
"""
# calculator-network-signature record 1: What A Calculator Network Is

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
    sites = inp.get("sites")
    routes = inp.get("routes")
    seconds = inp.get("seconds")
    packets = inp.get("packets")
    if not _is_whole(inp.get("sites")) or inp.get("sites") < 1 or inp.get("sites") > 1000:
        return {"error": "The site count must be a whole number from one to one thousand."}
    if not _is_whole(inp.get("routes")) or inp.get("routes") < 1 or inp.get("routes") > 5000:
        return {"error": "The route count must be a whole number from one to five thousand."}
    if not _is_whole(inp.get("seconds")) or inp.get("seconds") < 1 or inp.get("seconds") > 3600:
        return {"error": "The second count must be a whole number from one to three thousand six hundred."}
    if not _is_whole(inp.get("packets")) or inp.get("packets") < 1 or inp.get("packets") > 100000:
        return {"error": "The packet count must be a whole number from one to one hundred thousand."}
    total = _r5(sites * routes)
    per_c = _r5(total / seconds)
    per_d = _r5(total / packets)
    combined = _r5(seconds * packets)
    return {"sites": sites, "routes": routes, "seconds": seconds, "packets": packets, "total": total, "per_c": per_c, "per_d": per_d, "combined": combined}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('sites'))}, {_fmt(inp.get('routes'))}, {_fmt(inp.get('seconds'))}, and {_fmt(inp.get('packets'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The site routes per second is {_fmt(res['per_c'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total is {_fmt(inp.get('sites'))} times {_fmt(inp.get('routes'))}, which is {_fmt(res['total'])}." , f"The site routes per second is the total over {_fmt(inp.get('seconds'))}, which is {_fmt(res['per_c'])}." , f"The site routes per packet is the total over {_fmt(inp.get('packets'))}, which is {_fmt(res['per_d'])}." ]
def alt_line(inp, res):
    return f"Check the site routes per second the other way: the total over {_fmt(inp.get('seconds'))} is {_fmt(_r5(res['total'] / inp.get('seconds')))}, which is the site routes per second." 
def alt_agrees(inp, res):
    return abs(res["per_c"] - res["total"] / res["seconds"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"site routes {_fmt(res['total'])}", f"site routes per second {_fmt(res['per_c'])}", f"site routes per packet {_fmt(res['per_d'])}", f"packet seconds {_fmt(res['combined'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"sites": rng.randrange(1, 1001), "routes": rng.randrange(1, 5001), "seconds": rng.randrange(1, 3601), "packets": rng.randrange(1, 100001)}
        res = calc_compute(inp)
        if res["total"] > 1000:
            over += 1
    return f'100 seeded calculator networks: {over} over one thousand in total and {100 - over} at or under one thousand in total.'

inputs = {'sites': 10, 'routes': 4, 'seconds': 8, 'packets': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

