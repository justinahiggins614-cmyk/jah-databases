"""Demo program for the Operating System Scheduling Calculator Database (operating-system-scheduling-calculator-signature).
Run: python3 demo-operating-system-scheduling-calculator-signature.py
The calculator computes from the numbers given.
"""
# operating-system-scheduling-calculator-signature record 1: What An Operating System Scheduling Calculator Is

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
    processes = inp.get("processes")
    burst_ms = inp.get("burst_ms")
    waiting_ms = inp.get("waiting_ms")
    quantum_ms = inp.get("quantum_ms")
    if not _is_whole(processes) or processes < 1 or processes > 1000:
        return {"error": "The processes must be a whole number from one to one thousand."}
    if not _is_num(burst_ms) or burst_ms <= 0 or burst_ms > 100000:
        return {"error": "The burst time must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(waiting_ms) or waiting_ms < 0 or waiting_ms > 100000:
        return {"error": "The waiting time must be a number from zero to one hundred thousand."}
    if not _is_num(quantum_ms) or quantum_ms <= 0 or quantum_ms > 10000:
        return {"error": "The quantum must be a number greater than zero and no more than ten thousand."}
    turnaround_ms = _r5(waiting_ms + burst_ms)
    avg_turnaround_ms = _r5(turnaround_ms)
    quanta = _r5(int(math.ceil(burst_ms / quantum_ms)))
    total_quanta = _r5(quanta * processes)
    return {"processes": int(processes), "burst_ms": burst_ms, "waiting_ms": waiting_ms, "quantum_ms": quantum_ms, "turnaround_ms": turnaround_ms, "avg_turnaround_ms": avg_turnaround_ms, "quanta": quanta, "total_quanta": total_quanta}
def _inputs_phrase(inp):
    return f"a operating system scheduling with {_fmt(inp.get('processes'))} processes, {_fmt(inp.get('burst_ms'))} milliseconds, {_fmt(inp.get('waiting_ms'))} milliseconds and {_fmt(inp.get('quantum_ms'))} milliseconds" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The turnaround time is the waiting time plus the burst time, which is {_fmt(res['turnaround_ms'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The turnaround time is the waiting time plus the burst time, which is {_fmt(res['turnaround_ms'])}" , f"The average turnaround is the turnaround time of one process, which is {_fmt(res['avg_turnaround_ms'])}" , f"The quanta is the ceiling of the burst over the quantum, which is {_fmt(res['quanta'])}" ]
def alt_line(inp, res):
    return f"Check the total quanta the other way: the quanta times the processes is {_fmt(_r5(res['quanta'] * res['processes']))}, which is the total quanta." 
def alt_agrees(inp, res):
    return abs(res["total_quanta"] - res["quanta"] * res["processes"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"turnaround time {_fmt(res['turnaround_ms'])}", f"average turnaround {_fmt(res['avg_turnaround_ms'])}", f"quanta {_fmt(res['quanta'])}", f"total quanta {_fmt(res['total_quanta'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['processes'] = rng.randrange(1, 1000 + 1)
        d['burst_ms'] = rng.randrange(int(1 * 100), int(100000 * 100) + 1) / 100.0
        d['waiting_ms'] = rng.randrange(int(0 * 100), int(100000 * 100) + 1) / 100.0
        d['quantum_ms'] = rng.randrange(int(1 * 100), int(10000 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['turnaround_ms'] > 150.0:
            over += 1
    return f'100 seeded operating system scheduling: {over} with turnaround time over {_fmt(150.0)} and {100 - over} at or under it.'

inputs = {'processes': 4, 'burst_ms': 100, 'waiting_ms': 50, 'quantum_ms': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

