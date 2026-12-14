"""Demo program for the Exascale Computing Calculator Database (exascale-computing-calculator-signature).
Run: python3 demo-exascale-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# exascale-computing-calculator-signature record 1: What An Exascale Computing Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    nodes = inp.get("nodes")
    cores = inp.get("cores_per_node")
    gf = inp.get("gflops_per_core")
    util = inp.get("utilization_pct")
    if not _is_whole(nodes) or nodes < 1 or nodes > 100000:
        return {"error": "The nodes must be a whole number from one to one hundred thousand."}
    if not _is_whole(cores) or cores < 1 or cores > 1000:
        return {"error": "The cores each must be a whole number from one to one thousand."}
    if not _is_num(gf) or gf <= 0 or gf > 10000:
        return {"error": "The gigaflops each must be a number greater than zero and no more than ten thousand."}
    if not _is_num(util) or util < 0 or util > 100:
        return {"error": "The percent must be a number from zero to one hundred."}
    total_cores = _r5(nodes * cores)
    peak = _r5(total_cores * gf / 1000000)
    sustained = _r5(peak * util / 100)
    per_day = _r5(sustained * 86.4)
    return {"nodes": int(nodes), "cores_per_node": int(cores),
            "gflops_per_core": gf, "utilization_pct": util,
            "total_cores": total_cores, "peak_petaflops": peak,
            "sustained_petaflops": sustained, "exaops_per_day": per_day}
def _inputs_phrase(inp):
    return f"a exascale computing calculator of {_fmt(inp.get('nodes'))} nodes, {_fmt(inp.get('cores_per_node'))} cores each, {_fmt(inp.get('gflops_per_core'))} gigaflops each, and {_fmt(inp.get('utilization_pct'))} percent"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total cores is the nodes times the cores each, which is {_fmt(res['total_cores'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total cores is the nodes times the cores each, which is {_fmt(res['total_cores'])}.", f"The peak petaflops is the total cores times the gigaflops each over one million, which is {_fmt(res['peak_petaflops'])}.", f"The sustained petaflops is the peak petaflops times the percent over one hundred, which is {_fmt(res['sustained_petaflops'])}."]
def alt_line(inp, res):
    return f"Check the sustained petaflops the other way: the total cores times the gigaflops each times the percent over one hundred million is {_fmt(_r5(res['total_cores'] * res['gflops_per_core'] * res['utilization_pct'] / 100000000))}, which is the sustained petaflops."
def alt_agrees(inp, res):
    return abs(res["sustained_petaflops"] - res["total_cores"] * res["gflops_per_core"] * res["utilization_pct"] / 100000000) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total cores {_fmt(res['total_cores'])}", f"peak petaflops {_fmt(res['peak_petaflops'])}", f"sustained petaflops {_fmt(res['sustained_petaflops'])}", f"exaoperations a day {_fmt(res['exaops_per_day'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 100001)
        c = rng.randrange(1, 1001)
        g = rng.randrange(1, 1000001) / 100
        if n * c * g / 1000000 > 1:
            over += 1
    return f'100 seeded exascale machines: {over} with a peak over one petaflop and {100 - over} at or under it.'

inputs = {'nodes': 1000, 'cores_per_node': 64, 'gflops_per_core': 50, 'utilization_pct': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

