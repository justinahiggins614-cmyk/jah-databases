"""Demo program for the Quantum-Classical Hybrid Optimization Engine Database (quantum-classical-hybrid-optimization-engine-signature).
Run: python3 demo-quantum-classical-hybrid-optimization-engine-signature.py
The calculator computes from the numbers given.
"""
# quantum-classical-hybrid-optimization-engine-signature record 1: What A Quantum-Classical Hybrid Optimization Engine Is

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
    qubits = inp.get("qubits")
    bits = inp.get("bits")
    gates = inp.get("gates")
    circuits = inp.get("circuits")
    if not _is_whole(qubits) or qubits < 2 or qubits > 1000:
        return {"error": "The qubit count must be a whole number from two to one thousand."}
    if not _is_whole(bits) or bits < 2 or bits > 100000:
        return {"error": "The bit count must be a whole number from two to one hundred thousand."}
    if not _is_whole(gates) or gates < 2 or gates > 100000:
        return {"error": "The gate count must be a whole number from two to one hundred thousand."}
    if not _is_whole(circuits) or circuits < 2 or circuits > 1000:
        return {"error": "The circuit count must be a whole number from two to one thousand."}
    bits_per_qubit = _r5(inp.get("bits") / inp.get("qubits") if inp.get("qubits") > 0 else 0)
    gates_per_circuit = _r5(inp.get("gates") / inp.get("circuits") if inp.get("circuits") > 0 else 0)
    qubits_per_circuit = _r5(inp.get("qubits") / inp.get("circuits") if inp.get("circuits") > 0 else 0)
    total_ops = _r5(inp.get("gates") + inp.get("bits"))
    return {"qubits": qubits, "bits": bits, "gates": gates, "circuits": circuits, "bits_per_qubit": bits_per_qubit, "gates_per_circuit": gates_per_circuit, "qubits_per_circuit": qubits_per_circuit, "total_ops": total_ops}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('qubits'))}, {_fmt(inp.get('bits'))}, {_fmt(inp.get('gates'))}, and {_fmt(inp.get('circuits'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The bits per qubit is {_fmt(res['bits_per_qubit'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The bits per qubit are the bits over the qubits, which is {_fmt(res['bits_per_qubit'])}." , f"The gates per circuit are the gates over the circuits, which is {_fmt(res['gates_per_circuit'])}." , f"The qubits per circuit are the qubits over the circuits, which is {_fmt(res['qubits_per_circuit'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the bits per qubit times the qubits gives {_fmt(_r5(res['bits_per_qubit'] * (inp.get('qubits'))))} which is the bit count." 
def alt_agrees(inp, res):
    return abs(_r5(res['bits_per_qubit'] * (inp.get('qubits'))) - (inp.get('bits'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"bits per qubit {_fmt(res['bits_per_qubit'])}", f"gates per circuit {_fmt(res['gates_per_circuit'])}", f"qubits per circuit {_fmt(res['qubits_per_circuit'])}", f"total operations {_fmt(res['total_ops'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'qubits': rng.randrange(2, 1001), 'bits': rng.randrange(2, 100001), 'gates': rng.randrange(2, 100001), 'circuits': rng.randrange(2, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["bits_per_qubit"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a bits per qubit above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'qubits': 20, 'bits': 200, 'gates': 400, 'circuits': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

