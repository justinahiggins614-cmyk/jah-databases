"""Demo program for the Hybrid Quantum-Classical Calculator Database (hybrid-quantum-classical-calculator-signature).
Run: python3 demo-hybrid-quantum-classical-calculator-signature.py
The calculator computes from the numbers given.
"""
# hybrid-quantum-classical-calculator-signature record 1: What A Hybrid Quantum-Classical Calculator Is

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
    qubits = inp.get("qubits")
    quantum_gates = inp.get("quantum_gates")
    classical_ops = inp.get("classical_ops")
    circuit_depth = inp.get("circuit_depth")
    if not _is_whole(qubits) or qubits < 1 or qubits > 60:
        return {"error": "The qubits must be a whole number from one to sixty."}
    if not _is_whole(quantum_gates) or quantum_gates < 1 or quantum_gates > 100000:
        return {"error": "The quantum gates must be a whole number from one to one hundred thousand."}
    if not _is_whole(classical_ops) or classical_ops < 1 or classical_ops > 1000000:
        return {"error": "The classical operations must be a whole number from one to one million."}
    if not _is_whole(circuit_depth) or circuit_depth < 1 or circuit_depth > 1000:
        return {"error": "The circuit depth must be a whole number from one to one thousand."}
    total_ops = quantum_gates + classical_ops
    state_space = _r5(2 ** qubits)
    share = _r5(quantum_gates / total_ops * 100)
    depth_ops = quantum_gates * circuit_depth
    return {"qubits": int(qubits), "quantum_gates": int(quantum_gates), "classical_ops": int(classical_ops), "circuit_depth": int(circuit_depth),
            "state_space": state_space, "total_operations": total_ops, "quantum_share_pct": share, "depth_operations": depth_ops}
def _inputs_phrase(inp):
    return f"a hybrid quantum-classical calculator of {_fmt(inp.get('qubits'))} qubits, {_fmt(inp.get('quantum_gates'))} gates, {_fmt(inp.get('classical_ops'))} classical operations, and {_fmt(inp.get('circuit_depth'))} layers"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The state space is two raised to the qubits, which is {_fmt(res['state_space'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The state space is two raised to the qubits, which is {_fmt(res['state_space'])}.", f"The total operations is the quantum gates plus the classical operations, which is {_fmt(res['total_operations'])}.", f"The quantum share is the quantum gates over the total operations times one hundred, which is {_fmt(res['quantum_share_pct'])}."]
def alt_line(inp, res):
    return f"Check the quantum share the other way: one hundred minus the classical operations over the total operations times one hundred is {_fmt(_r5(100 - res['classical_ops'] / res['total_operations'] * 100))}, which is the quantum share."
def alt_agrees(inp, res):
    return abs(res["quantum_share_pct"] - (100 - res["classical_ops"] / res["total_operations"] * 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"state space {_fmt(res['state_space'])}", f"total operations {_fmt(res['total_operations'])}", f"quantum share {_fmt(res['quantum_share_pct'])}", f"depth operations {_fmt(res['depth_operations'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        g = rng.randrange(1, 100001)
        o = rng.randrange(1, 1000001)
        if g / (g + o) * 100 > 50:
            over += 1
    return f'100 seeded hybrid jobs: {over} with a quantum share over fifty percent and {100 - over} at or under it.'

inputs = {'qubits': 10, 'quantum_gates': 100, 'classical_ops': 1000, 'circuit_depth': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

