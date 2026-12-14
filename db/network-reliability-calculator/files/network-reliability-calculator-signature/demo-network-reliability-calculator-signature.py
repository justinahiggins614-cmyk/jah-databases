"""Demo program for the Network Reliability Calculator Database (network-reliability-calculator-signature).
Run: python3 demo-network-reliability-calculator-signature.py
The calculator computes from the numbers given.
"""
# network-reliability-calculator-signature record 1: What A Network Reliability Calculator Is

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
    mtbf = inp.get("mtbf_hours")
    mttr = inp.get("mttr_hours")
    hours = inp.get("operating_hours")
    if not _is_whole(nodes) or nodes < 2 or nodes > 100000:
        return {"error": "The nodes must be a whole number from two to one hundred thousand."}
    if not _is_num(mtbf) or mtbf <= 0 or mtbf > 1000000:
        return {"error": "The mean time between failures must be a number greater than zero and no more than one million."}
    if not _is_num(mttr) or mttr < 0 or mttr > 100000:
        return {"error": "The mean time to repair must be a number from zero to one hundred thousand."}
    if not _is_num(hours) or hours <= 0 or hours > 1000000:
        return {"error": "The operating hours must be a number greater than zero and no more than one million."}
    avail = _r5(mtbf / (mtbf + mttr) * 100)
    expected = _r5(hours / mtbf)
    downtime = _r5(hours * mttr / (mtbf + mttr))
    rate = _r5(1 / mtbf)
    return {"nodes": int(nodes), "mtbf_hours": mtbf, "mttr_hours": mttr,
            "operating_hours": hours, "availability_pct": avail,
            "expected_failures": expected, "downtime_hours": downtime,
            "failure_rate_per_hour": rate}
def _inputs_phrase(inp):
    return f"a network of {_fmt(inp.get('nodes'))} nodes with mean time between failures {_fmt(inp.get('mtbf_hours'))} hours, repair time {_fmt(inp.get('mttr_hours'))} hours, over {_fmt(inp.get('operating_hours'))} operating hours" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The availability is {_fmt(inp.get('mtbf_hours'))} over {_fmt(inp.get('mtbf_hours'))} plus {_fmt(inp.get('mttr_hours'))} times one hundred, which is {_fmt(res['availability_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The availability is {_fmt(inp.get('mtbf_hours'))} over {_fmt(inp.get('mtbf_hours'))} plus {_fmt(inp.get('mttr_hours'))} times one hundred, which is {_fmt(res['availability_pct'])}." , f"The expected failures are {_fmt(inp.get('operating_hours'))} over {_fmt(inp.get('mtbf_hours'))}, which is {_fmt(res['expected_failures'])}." , f"The downtime is {_fmt(inp.get('operating_hours'))} times {_fmt(inp.get('mttr_hours'))} over the sum, which is {_fmt(res['downtime_hours'])}." ]
def alt_line(inp, res):
    return f"Check the hours the other way: the downtime plus the availability over one hundred times the operating hours is {_fmt(_r5(res['downtime_hours'] + res['availability_pct'] / 100 * res['operating_hours']))}, near the operating hours." 
def alt_agrees(inp, res):
    return abs(res["downtime_hours"] + res["availability_pct"] / 100 * res["operating_hours"] - res["operating_hours"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"availability {_fmt(res['availability_pct'])}", f"expected failures {_fmt(res['expected_failures'])}", f"downtime {_fmt(res['downtime_hours'])}", f"failure rate {_fmt(res['failure_rate_per_hour'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.randrange(1, 1000001) / 10
        r = rng.randrange(0, 100001) / 10
        if m / (m + r) * 100 > 99.9:
            over += 1
    return f'100 seeded networks: {over} with an availability over ninety-nine point nine percent and {100 - over} at or under it.'

inputs = {'nodes': 10, 'mtbf_hours': 1000, 'mttr_hours': 10, 'operating_hours': 8760}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

