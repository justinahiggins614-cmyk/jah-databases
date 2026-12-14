"""Demo program for the Circuit Complexity Calculator Database (circuit-complexity-calculator-signature).
Run: python3 demo-circuit-complexity-calculator-signature.py
The calculator computes from the numbers given.
"""
# circuit-complexity-calculator-signature record 1: What A Circuit Complexity Calculator Is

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
    gates = inp.get("gates")
    inputs_n = inp.get("inputs_n")
    outputs_n = inp.get("outputs_n")
    depth = inp.get("depth")
    if not _is_whole(gates) or gates < 1 or gates > 10000:
        return {"error": "The gate count must be a whole number from one to ten thousand."}
    if not _is_whole(inputs_n) or inputs_n < 1 or inputs_n > 64:
        return {"error": "The input count must be a whole number from one to sixty-four."}
    if not _is_whole(outputs_n) or outputs_n < 1 or outputs_n > 64:
        return {"error": "The output count must be a whole number from one to sixty-four."}
    if not _is_whole(depth) or depth < 1 or depth > 100:
        return {"error": "The depth must be a whole number from one to one hundred."}
    gates_per_output = _r5(inp.get("gates") / inp.get("outputs_n") if inp.get("outputs_n") > 0 else 0)
    gates_per_input = _r5(inp.get("gates") / inp.get("inputs_n") if inp.get("inputs_n") > 0 else 0)
    total_pins = _r5(inp.get("inputs_n") + inp.get("outputs_n"))
    size_depth = _r5(inp.get("gates") * inp.get("depth"))
    return {"gates": gates, "inputs_n": inputs_n, "outputs_n": outputs_n, "depth": depth, "gates_per_output": gates_per_output, "gates_per_input": gates_per_input, "total_pins": total_pins, "size_depth": size_depth}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('gates'))}, {_fmt(inp.get('inputs_n'))}, {_fmt(inp.get('outputs_n'))}, and {_fmt(inp.get('depth'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The gates per output is {_fmt(res['gates_per_output'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The gates per output are the gates over the outputs, which is {_fmt(res['gates_per_output'])}." , f"The gates per input are the gates over the inputs, which is {_fmt(res['gates_per_input'])}." , f"The total pins are the inputs plus the outputs, which is {_fmt(res['total_pins'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the gates per output times the outputs gives {_fmt(_r5(res['gates_per_output'] * (inp.get('outputs_n'))))} which is the gate count." 
def alt_agrees(inp, res):
    return abs(_r5(res['gates_per_output'] * (inp.get('outputs_n'))) - (inp.get('gates'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"gates per output {_fmt(res['gates_per_output'])}", f"gates per input {_fmt(res['gates_per_input'])}", f"total pins {_fmt(res['total_pins'])}", f"size depth product {_fmt(res['size_depth'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'gates': rng.randrange(1, 10001), 'inputs_n': rng.randrange(1, 65), 'outputs_n': rng.randrange(1, 65), 'depth': rng.randrange(1, 101)}
        res = calc_compute(vs)
        if "error" not in res and res["gates_per_output"] > 25.0:
            over += 1
    return f'100 seeded sets: {over} have a gates per output above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'gates': 100, 'inputs_n': 10, 'outputs_n': 4, 'depth': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

