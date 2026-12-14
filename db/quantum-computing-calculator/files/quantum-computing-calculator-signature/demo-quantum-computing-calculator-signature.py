"""Demo program for the Quantum Computing Calculator Database (quantum-computing-calculator-signature).
Run: python3 demo-quantum-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# quantum-computing-calculator-signature record 1: What A Quantum Computing Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries.
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _snap(v):
    # Snap a value within 1e-9 relative of a whole number to that whole
    # number (one-ulp log divergence between Python and Node, e.g. an
    # entropy of exactly one bit, must not straddle a rounding boundary).
    r = round(float(v))
    if abs(float(v) - r) <= 1e-9 * max(1.0, abs(r)):
        return float(r)
    return float(v)

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs. Negative zero is normalised to
    # positive zero: JS toExponential(-0) prints no minus sign, while Python
    # %-formatting does, so the two sides must agree on "+0" here.
    if float(v) == 0:
        v = 0.0
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)

def segments(res):
    out = []
    for label, key, unit in SEGMENTS:
        s = label + " " + _fmt(res[key])
        if unit:
            s += " " + unit
        out.append(s)
    return out

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return _describe(inp) + ", gives " + ", ".join(segments(res)) + "."

def reject_line(inp, res):
    return _describe(inp) + ", is rejected: " + res["error"]

def focus_value(res, key):
    return _fmt(res.get(key))

def _seeded100(make_inputs, check, label, over_phrase, under_phrase):
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = make_inputs(rng)
        res = calc_compute(inp)
        if "error" not in res and check(inp, res):
            over += 1
    return f"100 seeded {label}: {over} {over_phrase} and {100 - over} {under_phrase}."


SEGMENTS = [("states", "state_count", ""),
            ("memory", "memory_bytes", "bytes"),
            ("operations", "total_operations", ""),
            ("gate time", "total_time_us", "microseconds")]

def _describe(inp):
    return ("A quantum register of " + _fmt(inp.get("qubits")) + " qubits with " +
            _fmt(inp.get("gates")) + " gates, " + _fmt(inp.get("shots")) +
            " shots, and " + _fmt(inp.get("gate_time_ns")) + " nanoseconds per gate")

def calc_compute(inp):
    n = inp.get("qubits")
    gates = inp.get("gates")
    shots = inp.get("shots")
    gt = inp.get("gate_time_ns")
    if not _is_whole(n) or n < 0 or n > 30:
        return {"error": "The qubit count must be a whole number from zero to thirty."}
    if not _is_whole(gates) or gates < 0:
        return {"error": "The gate count must be a whole number zero or larger."}
    if not _is_whole(shots) or shots < 0:
        return {"error": "The shot count must be a whole number zero or larger."}
    if not _is_num(gt) or gt <= 0:
        return {"error": "The gate time must be a number larger than zero."}
    states = 2 ** n
    mem = states * 16
    ops = gates * shots
    time_us = ops * gt / 1000.0
    return {"qubits": n, "gates": gates, "shots": shots, "gate_time_ns": gt,
            "state_count": states, "amplitude_count": states,
            "memory_bytes": mem, "total_operations": ops,
            "total_time_us": _r5(time_us)}

def record_equation(inp, res):
    return ("The state count is two to the power of the qubit count: two to the power of " +
            _fmt(res["qubits"]) + ", is " + _fmt(res["state_count"]) + " states.")

def step_lines(inp, res):
    return ["A register of 10 qubits has two to the power of 10 states, which is 1024 states.",
            "The state vector holds 1024 amplitudes, one per state.",
            "At sixteen bytes per amplitude the memory is 1024 times 16, which is 16384 bytes.",
            "The operations are 50 gates times 1000 shots, which is 50000, and the time is 50000 times 100, over 1000, which is 5000 microseconds."]

def alt_line(inp, res):
    return ("The memory over the state count is " +
            _fmt(res["memory_bytes"] / res["state_count"]) +
            " bytes per amplitude.")

def alt_agrees(inp, res):
    return abs(res["memory_bytes"] / res["state_count"] - 16) <= 0.001

def seeded_hundred():
    return _seeded100(
        lambda rng: {"qubits": rng.choice([1, 2, 5, 10, 12]),
                     "gates": rng.choice([10, 25, 50, 100]),
                     "shots": rng.choice([100, 1000, 10000]),
                     "gate_time_ns": rng.choice([10, 25, 50, 100])},
        lambda inp, res: res["state_count"] > 100,
        "registers", "with more than one hundred states", "at or under it")

inputs = {'qubits': 10, 'gates': 50, 'shots': 1000, 'gate_time_ns': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

