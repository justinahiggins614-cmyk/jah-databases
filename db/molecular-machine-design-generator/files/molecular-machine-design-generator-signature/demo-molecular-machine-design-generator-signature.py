"""Demo program for the Molecular Machine Design Generator Database (molecular-machine-design-generator-signature).
Run: python3 demo-molecular-machine-design-generator-signature.py
The calculator computes from the numbers given.
"""
# molecular-machine-design-generator-signature record 1: What A Molecular Machine Design Generator Is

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
    machines = inp.get("machines")
    parts = inp.get("parts")
    motors = inp.get("motors")
    cycles = inp.get("cycles")
    if not _is_whole(machines) or machines < 2 or machines > 10000:
        return {"error": "The machine count must be a whole number from two to ten thousand."}
    if not _is_whole(parts) or parts < 2 or parts > 100000:
        return {"error": "The part count must be a whole number from two to one hundred thousand."}
    if not _is_whole(motors) or motors < 2 or motors > 10000:
        return {"error": "The motor count must be a whole number from two to ten thousand."}
    if not _is_whole(cycles) or cycles < 2 or cycles > 100000:
        return {"error": "The cycle count must be a whole number from two to one hundred thousand."}
    parts_per_machine = _r5(inp.get("parts") / inp.get("machines") if inp.get("machines") > 0 else 0)
    motors_per_machine = _r5(inp.get("motors") / inp.get("machines") if inp.get("machines") > 0 else 0)
    cycles_per_motor = _r5(inp.get("cycles") / inp.get("motors") if inp.get("motors") > 0 else 0)
    total_pieces = _r5(inp.get("parts") + inp.get("motors"))
    return {"machines": machines, "parts": parts, "motors": motors, "cycles": cycles, "parts_per_machine": parts_per_machine, "motors_per_machine": motors_per_machine, "cycles_per_motor": cycles_per_motor, "total_pieces": total_pieces}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('machines'))}, {_fmt(inp.get('parts'))}, {_fmt(inp.get('motors'))}, and {_fmt(inp.get('cycles'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The parts per machine is {_fmt(res['parts_per_machine'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The parts per machine are the parts over the machines, which is {_fmt(res['parts_per_machine'])}." , f"The motors per machine are the motors over the machines, which is {_fmt(res['motors_per_machine'])}." , f"The cycles per motor are the cycles over the motors, which is {_fmt(res['cycles_per_motor'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the parts per machine times the machines gives {_fmt(_r5(res['parts_per_machine'] * (inp.get('machines'))))} which is the part count." 
def alt_agrees(inp, res):
    return abs(_r5(res['parts_per_machine'] * (inp.get('machines'))) - (inp.get('parts'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"parts per machine {_fmt(res['parts_per_machine'])}", f"motors per machine {_fmt(res['motors_per_machine'])}", f"cycles per motor {_fmt(res['cycles_per_motor'])}", f"total pieces {_fmt(res['total_pieces'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'machines': rng.randrange(2, 10001), 'parts': rng.randrange(2, 100001), 'motors': rng.randrange(2, 10001), 'cycles': rng.randrange(2, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["parts_per_machine"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a parts per machine above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'machines': 20, 'parts': 200, 'motors': 40, 'cycles': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

