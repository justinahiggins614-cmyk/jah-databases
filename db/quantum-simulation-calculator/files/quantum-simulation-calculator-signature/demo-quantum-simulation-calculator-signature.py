"""Demo program for the Quantum Simulation Calculator Database (quantum-simulation-calculator-signature).
Run: python3 demo-quantum-simulation-calculator-signature.py
The calculator computes from the numbers given.
"""
# quantum-simulation-calculator-signature record 1: What A Quantum Simulation Calculator Is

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

def _binent(p1):
    # Binary entropy in bits of a chance p1 (and its complement).
    t = 0.0
    for p in (p1, 1.0 - p1):
        if p > 0:
            t -= p * math.log2(p)
    return t

def _entropy_list(ps, base):
    tot = 0.0
    lb = math.log(base)
    for p in ps:
        if p > 0:
            tot -= p * math.log(p) / lb
    return tot

def _runs_of(text):
    # Count maximal runs of identical characters, by code point.
    chars = list(text)
    if not chars:
        return 0
    runs = 1
    for i in range(1, len(chars)):
        if chars[i] != chars[i - 1]:
            runs += 1
    return runs

def calc_compute(inp):
    n = inp.get("qubits")
    g = inp.get("gates")
    s = inp.get("shots")
    gt = inp.get("gate_time_ns")
    if not _is_whole(n) or n < 0 or n > 30:
        return {"error": "The qubit count must be a whole number from zero to thirty."}
    if not _is_whole(g) or g < 0 or g > 10000:
        return {"error": "The gate count must be a whole number from zero to ten thousand."}
    if not _is_whole(s) or s < 0 or s > 100000:
        return {"error": "The shot count must be a whole number from zero to one hundred thousand."}
    if not _is_num(gt) or gt <= 0 or gt > 10000:
        return {"error": "The gate time must be a number over zero and at most ten thousand."}
    states = 2 ** int(n)
    mem = 16 * states
    ops = int(g) * int(s)
    time_us = _r5(ops * gt / 1000.0)
    return {"qubits": int(n), "gates": int(g), "shots": int(s),
            "gate_time_ns": gt, "state_count": states, "memory_bytes": mem,
            "total_operations": ops, "total_time_us": time_us}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('qubits'))} qubits, {_fmt(inp.get('gates'))} gates, "
            f"{_fmt(inp.get('shots'))} shots at {_fmt(inp.get('gate_time_ns'))} nanoseconds per gate")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"Two to the power of {_fmt(inp.get('qubits'))} is {_fmt(res['state_count'])} states.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    n = inp.get("qubits")
    g = inp.get("gates")
    s = inp.get("shots")
    return [f"Two to the power of {_fmt(n)} is {_fmt(res['state_count'])} states.",
            f"The memory is {_fmt(res['state_count'])} states times sixteen bytes, which is {_fmt(res['memory_bytes'])} bytes.",
            f"The operations are {_fmt(g)} gates times {_fmt(s)} shots, which is {_fmt(res['total_operations'])}."]

def alt_line(inp, res):
    g = inp.get("gates")
    s = inp.get("shots")
    if g == 0:
        return "With no gates there are no operations to divide back."
    return (f"Work it back: {_fmt(res['total_operations'])} operations over {_fmt(g)} gates "
            f"is {_fmt(res['total_operations'] // g)} shots.")

def alt_agrees(inp, res):
    g = inp.get("gates")
    s = inp.get("shots")
    if g == 0:
        return res["total_operations"] == 0
    return res["total_operations"] // g == s

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"state count {_fmt(res['state_count'])}",
            f"memory {_fmt(res['memory_bytes'])} bytes",
            f"operations {_fmt(res['total_operations'])}",
            f"time {_fmt(res['total_time_us'])} microseconds"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 13)
        g = rng.randrange(1, 101)
        s = rng.randrange(100, 1001)
        gt = rng.randrange(10, 101)
        res = calc_compute({"qubits": n, "gates": g, "shots": s, "gate_time_ns": gt})
        if "error" not in res and res["state_count"] > 1000:
            over += 1
    return f"100 seeded simulations: {over} hold over 1000 states and {100 - over} hold 1000 states or fewer."

inputs = {'qubits': 10, 'gates': 50, 'shots': 1000, 'gate_time_ns': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

