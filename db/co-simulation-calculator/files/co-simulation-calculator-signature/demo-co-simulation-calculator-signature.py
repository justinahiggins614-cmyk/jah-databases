"""Demo program for the Co-Simulation Calculator Database (co-simulation-calculator-signature).
Run: python3 demo-co-simulation-calculator-signature.py
The calculator computes from the numbers given.
"""
# co-simulation-calculator-signature record 1: What A Co-Simulation Calculator Is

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
    subsystems = inp.get("subsystems")
    if not _is_whole(subsystems) or subsystems < 2 or subsystems > 20:
        return {"error": "The subsystems must be a whole number from two to twenty."}
    sync_steps = inp.get("sync_steps")
    if not _is_whole(sync_steps) or sync_steps < 1 or sync_steps > 100000:
        return {"error": "The sync steps must be a whole number from one to one hundred thousand."}
    step_time_ms = inp.get("step_time_ms")
    if not _is_num(step_time_ms) or step_time_ms < 0.1 or step_time_ms > 1000:
        return {"error": "The step time in milliseconds must be a number from one tenth to one thousand."}
    total_sync_points = _r5(subsystems * sync_steps)
    total_time_s = _r5(sync_steps * step_time_ms / 1000)
    time_per_subsystem_s = _r5(total_time_s / subsystems)
    sync_rate_per_s = _r5(sync_steps / total_time_s)
    return {"subsystems": int(subsystems), "sync_steps": int(sync_steps), "step_time_ms": step_time_ms, "total_sync_points": total_sync_points, "total_time_s": total_time_s, "time_per_subsystem_s": time_per_subsystem_s, "sync_rate_per_s": sync_rate_per_s}
def _inputs_phrase(inp):
    return f"a co-simulation of {_fmt(inp.get('subsystems'))} subsystems with {_fmt(inp.get('sync_steps'))} sync steps of {_fmt(inp.get('step_time_ms'))} milliseconds" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total time is {_fmt(inp.get('sync_steps'))} times {_fmt(inp.get('step_time_ms'))} over one thousand, which is {_fmt(res['total_time_s'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total sync points are {_fmt(inp.get('subsystems'))} times {_fmt(inp.get('sync_steps'))}, which is {_fmt(res['total_sync_points'])}." , f"The total time is {_fmt(inp.get('sync_steps'))} times {_fmt(inp.get('step_time_ms'))} over one thousand, which is {_fmt(res['total_time_s'])}." , f"The time per subsystem is {_fmt(res['total_time_s'])} over {_fmt(inp.get('subsystems'))}, which is {_fmt(res['time_per_subsystem_s'])}." ]
def alt_line(inp, res):
    return f"Check the total time the other way: the time per subsystem times the subsystems is {_fmt(_r5(res['time_per_subsystem_s'] * res['subsystems']))}, which is the total time." 
def alt_agrees(inp, res):
    return abs(res["total_time_s"] - _r5(res["time_per_subsystem_s"] * res["subsystems"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total sync points {_fmt(res['total_sync_points'])}", f"total time {_fmt(res['total_time_s'])}", f"time per subsystem {_fmt(res['time_per_subsystem_s'])}", f"sync rate {_fmt(res['sync_rate_per_s'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'subsystems': 4, 'sync_steps': 1000, 'step_time_ms': 2}
        inp2['subsystems'] = rng.randrange(2, 20 + 1)
        r = calc_compute(inp2)
        if "error" not in r and r['total_sync_points'] > 4000.0:
            over += 1
    return f'100 seeded co-simulation calculators: {over} above the textbook total sync points and {100 - over} at or under it.'

inputs = {'subsystems': 4, 'sync_steps': 1000, 'step_time_ms': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

