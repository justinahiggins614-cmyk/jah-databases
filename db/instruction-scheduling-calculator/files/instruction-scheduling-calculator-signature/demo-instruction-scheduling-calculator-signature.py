"""Demo program for the Instruction Scheduling Calculator Database (instruction-scheduling-calculator-signature).
Run: python3 demo-instruction-scheduling-calculator-signature.py
The calculator computes from the numbers given.
"""
# instruction-scheduling-calculator-signature record 1: What An Instruction Scheduling Calculator Is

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
    instructions = inp.get("instructions")
    cycles_per_instruction = inp.get("cycles_per_instruction")
    clock_period_ns = inp.get("clock_period_ns")
    busy_cycles = inp.get("busy_cycles")
    if not _is_whole(instructions) or instructions < 1 or instructions > 1000000:
        return {"error": "The instructions must be a whole number from one to one million."}
    if not _is_num(cycles_per_instruction) or cycles_per_instruction <= 0 or cycles_per_instruction > 100:
        return {"error": "The cycles per instruction must be a number greater than zero and no more than one hundred."}
    if not _is_num(clock_period_ns) or clock_period_ns <= 0 or clock_period_ns > 1000:
        return {"error": "The clock period must be a number greater than zero and no more than one thousand."}
    if not _is_whole(busy_cycles) or busy_cycles < 0 or busy_cycles > 100000000:
        return {"error": "The busy cycles must be a whole number from zero to one hundred million."}
    if not (busy_cycles <= instructions * cycles_per_instruction):
        return {"error": "The busy cycles must not exceed the total cycles."}
    total_cycles = _r5(instructions * cycles_per_instruction)
    total_time_ns = _r5(total_cycles * clock_period_ns)
    throughput_per_ns = _r5(instructions / total_time_ns)
    utilization_pct = _r5(busy_cycles / total_cycles * 100)
    return {"instructions": int(instructions), "cycles_per_instruction": cycles_per_instruction, "clock_period_ns": clock_period_ns, "busy_cycles": int(busy_cycles), "total_cycles": total_cycles, "total_time_ns": total_time_ns, "throughput_per_ns": throughput_per_ns, "utilization_pct": utilization_pct}
def _inputs_phrase(inp):
    return f"a instruction scheduling with {_fmt(inp.get('instructions'))} instructions, {_fmt(inp.get('cycles_per_instruction'))} cycles, {_fmt(inp.get('clock_period_ns'))} nanoseconds and {_fmt(inp.get('busy_cycles'))} cycles" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total cycles is the instructions times the cycles per instruction, which is {_fmt(res['total_cycles'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total cycles is the instructions times the cycles per instruction, which is {_fmt(res['total_cycles'])}" , f"The total time is the total cycles times the clock period, which is {_fmt(res['total_time_ns'])}" , f"The throughput is the instructions over the total time, which is {_fmt(res['throughput_per_ns'])}" ]
def alt_line(inp, res):
    return f"Check the total time the other way: the total cycles times the clock period is {_fmt(_r5(res['total_cycles'] * res['clock_period_ns']))}, which is the total time." 
def alt_agrees(inp, res):
    return abs(res["total_time_ns"] - res["total_cycles"] * res["clock_period_ns"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total cycles {_fmt(res['total_cycles'])}", f"total time {_fmt(res['total_time_ns'])}", f"throughput {_fmt(res['throughput_per_ns'])}", f"utilization {_fmt(res['utilization_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['instructions'] = rng.randrange(1, 1000000 + 1)
        d['cycles_per_instruction'] = rng.randrange(int(1 * 100), int(100 * 100) + 1) / 100.0
        d['clock_period_ns'] = rng.randrange(int(0.1 * 100), int(1000 * 100) + 1) / 100.0
        d['busy_cycles'] = rng.randrange(0, 100000000 + 1)
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['total_cycles'] > 2000.0:
            over += 1
    return f'100 seeded instruction scheduling: {over} with total cycles over {_fmt(2000.0)} and {100 - over} at or under it.'

inputs = {'instructions': 1000, 'cycles_per_instruction': 2, 'clock_period_ns': 1, 'busy_cycles': 800}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

