"""Demo program for the Biological Circuit Design Generator Database (biological-circuit-design-generator-signature).
Run: python3 demo-biological-circuit-design-generator-signature.py
The calculator computes from the numbers given.
"""
# biological-circuit-design-generator-signature record 1: What A Biological Circuit Design Generator Is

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
    circuits = inp.get("circuits")
    gates = inp.get("gates")
    in_signals = inp.get("in_signals")
    out_signals = inp.get("out_signals")
    if not _is_whole(circuits) or circuits < 2 or circuits > 10000:
        return {"error": "The circuit count must be a whole number from two to ten thousand."}
    if not _is_whole(gates) or gates < 2 or gates > 100000:
        return {"error": "The gate count must be a whole number from two to one hundred thousand."}
    if not _is_whole(in_signals) or in_signals < 2 or in_signals > 1000:
        return {"error": "The input signal count must be a whole number from two to one thousand."}
    if not _is_whole(out_signals) or out_signals < 2 or out_signals > 1000:
        return {"error": "The output signal count must be a whole number from two to one thousand."}
    gates_per_circuit = _r5(inp.get("gates") / inp.get("circuits") if inp.get("circuits") > 0 else 0)
    inputs_per_circuit = _r5(inp.get("in_signals") / inp.get("circuits") if inp.get("circuits") > 0 else 0)
    outputs_per_gate = _r5(inp.get("out_signals") / inp.get("gates") if inp.get("gates") > 0 else 0)
    total_nodes = _r5(inp.get("gates") + inp.get("in_signals"))
    return {"circuits": circuits, "gates": gates, "in_signals": in_signals, "out_signals": out_signals, "gates_per_circuit": gates_per_circuit, "inputs_per_circuit": inputs_per_circuit, "outputs_per_gate": outputs_per_gate, "total_nodes": total_nodes}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('circuits'))}, {_fmt(inp.get('gates'))}, {_fmt(inp.get('in_signals'))}, and {_fmt(inp.get('out_signals'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The gates per circuit is {_fmt(res['gates_per_circuit'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The gates per circuit are the gates over the circuits, which is {_fmt(res['gates_per_circuit'])}." , f"The inputs per circuit are the input signals over the circuits, which is {_fmt(res['inputs_per_circuit'])}." , f"The outputs per gate are the output signals over the gates, which is {_fmt(res['outputs_per_gate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the gates per circuit times the circuits gives {_fmt(_r5(res['gates_per_circuit'] * (inp.get('circuits'))))} which is the gate count." 
def alt_agrees(inp, res):
    return abs(_r5(res['gates_per_circuit'] * (inp.get('circuits'))) - (inp.get('gates'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"gates per circuit {_fmt(res['gates_per_circuit'])}", f"inputs per circuit {_fmt(res['inputs_per_circuit'])}", f"outputs per gate {_fmt(res['outputs_per_gate'])}", f"total nodes {_fmt(res['total_nodes'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'circuits': rng.randrange(2, 10001), 'gates': rng.randrange(2, 100001), 'in_signals': rng.randrange(2, 1001), 'out_signals': rng.randrange(2, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["gates_per_circuit"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a gates per circuit above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'circuits': 20, 'gates': 200, 'in_signals': 40, 'out_signals': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

