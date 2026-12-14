"""Demo program for the Automatic Differentiation Calculator Database (automatic-differentiation-calculator-signature).
Run: python3 demo-automatic-differentiation-calculator-signature.py
The calculator computes from the numbers given.
"""
# automatic-differentiation-calculator-signature record 1: What An Automatic Differentiation Calculator Is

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
    functions = inp.get("functions")
    inputs_n = inp.get("inputs_n")
    outputs_n = inp.get("outputs_n")
    tape = inp.get("tape")
    if not _is_whole(functions) or functions < 1 or functions > 10000:
        return {"error": "The function count must be a whole number from one to ten thousand."}
    if not _is_whole(inputs_n) or inputs_n < 1 or inputs_n > 1000:
        return {"error": "The input count must be a whole number from one to one thousand."}
    if not _is_whole(outputs_n) or outputs_n < 1 or outputs_n > 1000:
        return {"error": "The output count must be a whole number from one to one thousand."}
    if not _is_whole(tape) or tape < 1 or tape > 100000:
        return {"error": "The tape size must be a whole number from one to one hundred thousand."}
    tape_per_function = _r5(inp.get("tape") / inp.get("functions") if inp.get("functions") > 0 else 0)
    inputs_per_function = _r5(inp.get("inputs_n") / inp.get("functions") if inp.get("functions") > 0 else 0)
    outputs_per_function = _r5(inp.get("outputs_n") / inp.get("functions") if inp.get("functions") > 0 else 0)
    total_io = _r5(inp.get("inputs_n") + inp.get("outputs_n"))
    return {"functions": functions, "inputs_n": inputs_n, "outputs_n": outputs_n, "tape": tape, "tape_per_function": tape_per_function, "inputs_per_function": inputs_per_function, "outputs_per_function": outputs_per_function, "total_io": total_io}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('functions'))}, {_fmt(inp.get('inputs_n'))}, {_fmt(inp.get('outputs_n'))}, and {_fmt(inp.get('tape'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The tape per function is {_fmt(res['tape_per_function'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The tape per function is the tape over the functions, which is {_fmt(res['tape_per_function'])}." , f"The inputs per function are the inputs over the functions, which is {_fmt(res['inputs_per_function'])}." , f"The outputs per function are the outputs over the functions, which is {_fmt(res['outputs_per_function'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the tape per function times the functions gives {_fmt(_r5(res['tape_per_function'] * (inp.get('functions'))))} which is the tape size." 
def alt_agrees(inp, res):
    return abs(_r5(res['tape_per_function'] * (inp.get('functions'))) - (inp.get('tape'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"tape per function {_fmt(res['tape_per_function'])}", f"inputs per function {_fmt(res['inputs_per_function'])}", f"outputs per function {_fmt(res['outputs_per_function'])}", f"total inputs and outputs {_fmt(res['total_io'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'functions': rng.randrange(1, 10001), 'inputs_n': rng.randrange(1, 1001), 'outputs_n': rng.randrange(1, 1001), 'tape': rng.randrange(1, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["tape_per_function"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a tape per function above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'functions': 10, 'inputs_n': 20, 'outputs_n': 4, 'tape': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

