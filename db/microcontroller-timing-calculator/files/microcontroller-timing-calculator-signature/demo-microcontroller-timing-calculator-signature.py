"""Demo program for the Microcontroller Timing Calculator Database (microcontroller-timing-calculator-signature).
Run: python3 demo-microcontroller-timing-calculator-signature.py
The calculator computes from the numbers given.
"""
# microcontroller-timing-calculator-signature record 1: What A Microcontroller Timing Calculator Is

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
    clock_mhz = inp.get("clock_mhz")
    cycles_per_instruction = inp.get("cycles_per_instruction")
    instructions = inp.get("instructions")
    if not _is_num(clock_mhz) or clock_mhz <= 0 or clock_mhz > 1000:
        return {"error": "The clock must be a number greater than zero and no more than one thousand."}
    if not _is_num(cycles_per_instruction) or cycles_per_instruction <= 0 or cycles_per_instruction > 100:
        return {"error": "The cycles per instruction must be a number greater than zero and no more than one hundred."}
    if not _is_whole(instructions) or instructions < 1 or instructions > 1000000:
        return {"error": "The instructions must be a whole number from one to one million."}
    clock_period_ns = _r5(1000 / clock_mhz)
    instruction_time_ns = _r5(cycles_per_instruction * clock_period_ns)
    total_time_ms = _r5(instructions * instruction_time_ns / 1e6)
    instructions_per_second = _r5(1e9 / instruction_time_ns)
    return {"clock_mhz": clock_mhz, "cycles_per_instruction": cycles_per_instruction, "instructions": int(instructions), "clock_period_ns": clock_period_ns, "instruction_time_ns": instruction_time_ns, "total_time_ms": total_time_ms, "instructions_per_second": instructions_per_second}
def _inputs_phrase(inp):
    return f"a microcontroller timing with {_fmt(inp.get('clock_mhz'))} megahertz, {_fmt(inp.get('cycles_per_instruction'))} cycles and {_fmt(inp.get('instructions'))} instructions" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The clock period is a thousand over the clock, which is {_fmt(res['clock_period_ns'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The clock period is a thousand over the clock, which is {_fmt(res['clock_period_ns'])}" , f"The instruction time is the cycles per instruction times the clock period, which is {_fmt(res['instruction_time_ns'])}" , f"The total time is the instructions times the instruction time over a million, which is {_fmt(res['total_time_ms'])}" ]
def alt_line(inp, res):
    return f"Check the total time the other way: the instructions times the instruction time over a million is {_fmt(_r5(res['instructions'] * res['instruction_time_ns'] / 1e6))}, which is the total time." 
def alt_agrees(inp, res):
    return abs(res["total_time_ms"] - res["instructions"] * res["instruction_time_ns"] / 1e6) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"clock period {_fmt(res['clock_period_ns'])}", f"instruction time {_fmt(res['instruction_time_ns'])}", f"total time {_fmt(res['total_time_ms'])}", f"instructions per second {_fmt(res['instructions_per_second'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['clock_mhz'] = rng.randrange(int(0.1 * 100), int(1000 * 100) + 1) / 100.0
        d['cycles_per_instruction'] = rng.randrange(int(1 * 100), int(100 * 100) + 1) / 100.0
        d['instructions'] = rng.randrange(1, 1000000 + 1)
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['clock_period_ns'] > 62.5:
            over += 1
    return f'100 seeded microcontroller timing: {over} with clock period over {_fmt(62.5)} and {100 - over} at or under it.'

inputs = {'clock_mhz': 16, 'cycles_per_instruction': 4, 'instructions': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

