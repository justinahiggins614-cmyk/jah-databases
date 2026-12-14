"""Demo program for the End-to-End System Performance Calculator Database (end-to-end-system-performance-calculator-signature).
Run: python3 demo-end-to-end-system-performance-calculator-signature.py
The calculator computes from the numbers given.
"""
# end-to-end-system-performance-calculator-signature record 1: What An End-to-End System Performance Calculator Is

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
    latency_a_ms = inp.get("latency_a_ms")
    if not _is_num(latency_a_ms) or latency_a_ms < 0.1 or latency_a_ms > 10000:
        return {"error": "The latency a in milliseconds must be a number from one tenth to ten thousand."}
    latency_b_ms = inp.get("latency_b_ms")
    if not _is_num(latency_b_ms) or latency_b_ms < 0.1 or latency_b_ms > 10000:
        return {"error": "The latency b in milliseconds must be a number from one tenth to ten thousand."}
    throughput_a = inp.get("throughput_a")
    if not _is_num(throughput_a) or throughput_a < 0.01 or throughput_a > 100000:
        return {"error": "The throughput a must be a number from one hundredth to one hundred thousand."}
    throughput_b = inp.get("throughput_b")
    if not _is_num(throughput_b) or throughput_b < 0.01 or throughput_b > 100000:
        return {"error": "The throughput b must be a number from one hundredth to one hundred thousand."}
    total_latency = _r5(latency_a_ms + latency_b_ms)
    bottleneck_throughput = _r5(min(throughput_a, throughput_b))
    avg_latency = _r5(total_latency / 2)
    throughput_ratio = _r5(bottleneck_throughput / max(throughput_a, throughput_b))
    return {"latency_a_ms": latency_a_ms, "latency_b_ms": latency_b_ms, "throughput_a": throughput_a, "throughput_b": throughput_b, "total_latency": total_latency, "bottleneck_throughput": bottleneck_throughput, "avg_latency": avg_latency, "throughput_ratio": throughput_ratio}
def _inputs_phrase(inp):
    return f"a system with latencies of {_fmt(inp.get('latency_a_ms'))} and {_fmt(inp.get('latency_b_ms'))} milliseconds and throughputs of {_fmt(inp.get('throughput_a'))} and {_fmt(inp.get('throughput_b'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total latency is {_fmt(inp.get('latency_a_ms'))} plus {_fmt(inp.get('latency_b_ms'))}, which is {_fmt(res['total_latency'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total latency is {_fmt(inp.get('latency_a_ms'))} plus {_fmt(inp.get('latency_b_ms'))}, which is {_fmt(res['total_latency'])}." , f"The bottleneck throughput is the smaller of {_fmt(inp.get('throughput_a'))} and {_fmt(inp.get('throughput_b'))}, which is {_fmt(res['bottleneck_throughput'])}." , f"The average latency is {_fmt(res['total_latency'])} over two, which is {_fmt(res['avg_latency'])}." ]
def alt_line(inp, res):
    return f"Check the total latency the other way: the average latency times two is {_fmt(_r5(res['avg_latency'] * 2))}, which is the total latency." 
def alt_agrees(inp, res):
    return abs(res["total_latency"] - _r5(res["avg_latency"] * 2)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total latency {_fmt(res['total_latency'])}", f"bottleneck throughput {_fmt(res['bottleneck_throughput'])}", f"average latency {_fmt(res['avg_latency'])}", f"throughput ratio {_fmt(res['throughput_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'latency_a_ms': 10, 'latency_b_ms': 20, 'throughput_a': 100, 'throughput_b': 80}
        inp2['latency_a_ms'] = rng.randrange(10, 1000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['total_latency'] > 30.0:
            over += 1
    return f'100 seeded end-to-end system performance calculators: {over} above the textbook total latency and {100 - over} at or under it.'

inputs = {'latency_a_ms': 10, 'latency_b_ms': 20, 'throughput_a': 100, 'throughput_b': 80}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

