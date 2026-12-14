"""Demo program for the Quantum Information Geometry Calculator Database (quantum-information-geometry-calculator-signature).
Run: python3 demo-quantum-information-geometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# quantum-information-geometry-calculator-signature record 1: What A Quantum Information Geometry Calculator Is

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
    states = inp.get("states")
    measures = inp.get("measures")
    entangled = inp.get("entangled")
    if not _is_whole(qubits) or qubits < 2 or qubits > 100:
        return {"error": "The qubit count must be a whole number from two to one hundred."}
    if not _is_whole(states) or states < 2 or states > 10000:
        return {"error": "The state count must be a whole number from two to ten thousand."}
    if not _is_whole(measures) or measures < 0 or measures > 100000:
        return {"error": "The measure count must be a whole number from zero to one hundred thousand."}
    if not _is_whole(entangled) or entangled < 0 or entangled > 10000:
        return {"error": "The entangled count must be a whole number from zero to ten thousand."}
    states_per_qubit = _r5(inp.get("states") / inp.get("qubits") if inp.get("qubits") > 0 else 0)
    measures_per_state = _r5(inp.get("measures") / inp.get("states") if inp.get("states") > 0 else 0)
    entangled_share = _r5(inp.get("entangled") / inp.get("states") * 100 if inp.get("states") > 0 else 0)
    total_units = _r5(inp.get("qubits") + inp.get("states"))
    return {"qubits": qubits, "states": states, "measures": measures, "entangled": entangled, "states_per_qubit": states_per_qubit, "measures_per_state": measures_per_state, "entangled_share": entangled_share, "total_units": total_units}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('qubits'))}, {_fmt(inp.get('states'))}, {_fmt(inp.get('measures'))}, and {_fmt(inp.get('entangled'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The states per qubit is {_fmt(res['states_per_qubit'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The states per qubit are the states over the qubits, which is {_fmt(res['states_per_qubit'])}." , f"The measures per state are the measures over the states, which is {_fmt(res['measures_per_state'])}." , f"The entangled share is the entangled over the states, times one hundred, which is {_fmt(res['entangled_share'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the states per qubit times the qubits gives {_fmt(_r5(res['states_per_qubit'] * (inp.get('qubits'))))} which is the state count." 
def alt_agrees(inp, res):
    return abs(_r5(res['states_per_qubit'] * (inp.get('qubits'))) - (inp.get('states'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"states per qubit {_fmt(res['states_per_qubit'])}", f"measures per state {_fmt(res['measures_per_state'])}", f"entangled share {_fmt(res['entangled_share'])}", f"total units {_fmt(res['total_units'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'qubits': rng.randrange(2, 101), 'states': rng.randrange(2, 10001), 'measures': rng.randrange(0, 100001), 'entangled': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["states_per_qubit"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a states per qubit above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'qubits': 10, 'states': 1000, 'measures': 10000, 'entangled': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

