"""Demo program for the Photonic Computing Calculator Database (photonic-computing-calculator-signature).
Run: python3 demo-photonic-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# photonic-computing-calculator-signature record 1: What A Photonic Computing Calculator Is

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
    c = inp.get("cores")
    r = inp.get("rate")
    p = inp.get("power")
    if not _is_whole(c) or c < 1 or c > 1000:
        return {"error": "The cores must be a whole number from one to one thousand."}
    if not _is_num(r) or r <= 0 or r > 10:
        return {"error": "The rate must be a number more than zero and no more than ten."}
    if not _is_whole(p) or p < 1 or p > 10000:
        return {"error": "The power must be a whole number from one to ten thousand."}
    c = int(c)
    r = float(r)
    p = int(p)
    throughput = _r5(c * r)
    return {"cores": c, "rate": r, "power": p,
            "throughput_gops": throughput,
            "efficiency": _r5(throughput / p),
            "latency_ns": _r5(1000 / r),
            "cycles_per_second": _r5(r * 1000000000)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('cores'))} cores at rate {_fmt(inp.get('rate'))} "
            f"with power {_fmt(inp.get('power'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The throughput is {_fmt(inp.get('cores'))} times {_fmt(inp.get('rate'))}, "
            f"which is {_fmt(res['throughput_gops'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The throughput is {_fmt(inp.get('cores'))} times {_fmt(inp.get('rate'))}, which is {_fmt(res['throughput_gops'])}.",
            f"The efficiency is {_fmt(res['throughput_gops'])} over {_fmt(inp.get('power'))}, which is {_fmt(res['efficiency'])}.",
            f"The latency is one thousand over {_fmt(inp.get('rate'))}, which is {_fmt(res['latency_ns'])}."]

def alt_line(inp, res):
    return (f"Divide back: the throughput over the cores are "
            f"{_fmt(res['throughput_gops'])} over {_fmt(inp.get('cores'))}, which is "
            f"{_fmt(_r5(res['throughput_gops'] / int(inp.get('cores'))))}, the rate.")

def alt_agrees(inp, res):
    return _r5(res["throughput_gops"] / int(inp.get("cores"))) == _r5(inp.get("rate"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"throughput {_fmt(res['throughput_gops'])}",
            f"efficiency {_fmt(res['efficiency'])}",
            f"latency {_fmt(res['latency_ns'])}",
            f"cycles per second {_fmt(res['cycles_per_second'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(1, 501)
        r = rng.randrange(10, 1001) / 100.0
        if c * r > 1000:
            over += 1
    return f"100 seeded photonic chips: {over} with a throughput over a thousand and {100 - over} at or under it."

inputs = {'cores': 64, 'rate': 2.5, 'power': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

