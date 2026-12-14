"""Demo program for the Distributed Simulation Calculator Database (distributed-simulation-calculator-signature).
Run: python3 demo-distributed-simulation-calculator-signature.py
The calculator computes from the numbers given.
"""
# distributed-simulation-calculator-signature record 1: What A Distributed Simulation Calculator Is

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
    nodes = inp.get("nodes")
    steps = inp.get("steps")
    events_per_step = inp.get("events_per_step")
    step_ms = inp.get("step_ms")
    if not _is_whole(nodes) or nodes < 1 or nodes > 100000:
        return {"error": "The nodes must be a whole number from one to one hundred thousand."}
    if not _is_whole(steps) or steps < 1 or steps > 1000000:
        return {"error": "The steps must be a whole number from one to one million."}
    if not _is_whole(events_per_step) or events_per_step < 1 or events_per_step > 1000000:
        return {"error": "The events per step must be a whole number from one to one million."}
    if not _is_num(step_ms) or step_ms < 0.01 or step_ms > 60000:
        return {"error": "The time per step must be a number greater than zero and no more than sixty thousand."}
    total_events = _r5(nodes * steps * events_per_step)
    sim_time_ms = _r5(steps * step_ms)
    events_per_sec = _r5(total_events / sim_time_ms * 1000)
    events_per_node = _r5(total_events / nodes)
    return {"nodes": int(nodes), "steps": int(steps), "events_per_step": int(events_per_step), "step_ms": step_ms, "total_events": total_events, "sim_time_ms": sim_time_ms, "events_per_sec": events_per_sec, "events_per_node": events_per_node}
def _inputs_phrase(inp):
    return f"a simulation on {_fmt(inp.get('nodes'))} nodes with {_fmt(inp.get('steps'))} steps, {_fmt(inp.get('events_per_step'))} events each, at {_fmt(inp.get('step_ms'))} milliseconds a step" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total events are {_fmt(inp.get('nodes'))} times {_fmt(inp.get('steps'))} times {_fmt(inp.get('events_per_step'))}, which is {_fmt(res['total_events'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total events is the nodes times the steps times the events per step, which is {_fmt(res['total_events'])}." , f"The simulation time is the steps times the time per step, which is {_fmt(res['sim_time_ms'])}." , f"The events per second is the total events over the simulation time, times one thousand, which is {_fmt(res['events_per_sec'])}." ]
def alt_line(inp, res):
    return f"Check the time the other way: the steps times the time per step is {_fmt(_r5(res['steps'] * res['step_ms']))}, which is the simulation time." 
def alt_agrees(inp, res):
    return abs(_r5(res["steps"] * res["step_ms"]) - res["sim_time_ms"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total events {_fmt(res['total_events'])}", f"simulation time {_fmt(res['sim_time_ms'])}", f"events per second {_fmt(res['events_per_sec'])}", f"events per node {_fmt(res['events_per_node'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "nodes": rng.randrange(1, 100001),
        "steps": rng.randrange(1, 1000001),
        "events_per_step": rng.randrange(1, 1000001),
        "step_ms": rng.randrange(1, 6000001) / 100.0,
        }
        res = calc_compute(inp)
        if "error" not in res and res["total_events"] > 100000:
            over += 1
    return f'100 seeded distributed simulation calculators: {over} with a total over one hundred thousand events and {100 - over} at or under it.'

inputs = {'nodes': 10, 'steps': 1000, 'events_per_step': 50, 'step_ms': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

