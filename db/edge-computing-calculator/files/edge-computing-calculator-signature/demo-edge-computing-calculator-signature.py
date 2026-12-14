"""Demo program for the Edge Computing Calculator Database (edge-computing-calculator-signature).
Run: python3 demo-edge-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# edge-computing-calculator-signature record 1: What An Edge Computing Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    nodes = inp.get("edge_nodes")
    tasks = inp.get("tasks_per_node")
    ttime = inp.get("task_time_ms")
    data = inp.get("data_per_task_kb")
    bw = inp.get("bandwidth_mbps")
    if not _is_whole(nodes) or nodes < 1 or nodes > 10000:
        return {"error": "The nodes must be a whole number from one to ten thousand."}
    if not _is_whole(tasks) or tasks < 1 or tasks > 100000:
        return {"error": "The tasks each must be a whole number from one to one hundred thousand."}
    if not _is_num(ttime) or ttime <= 0 or ttime > 10000:
        return {"error": "The milliseconds each must be a number greater than zero and no more than ten thousand."}
    if not _is_num(data) or data <= 0 or data > 10000:
        return {"error": "The kilobytes each must be a number greater than zero and no more than ten thousand."}
    if not _is_num(bw) or bw <= 0 or bw > 100000:
        return {"error": "The megabits per second must be a number greater than zero and no more than one hundred thousand."}
    total_tasks = _r5(nodes * tasks)
    total_time = _r5(tasks * ttime / 1000)
    total_data = _r5(total_tasks * data / 1000)
    transfer = _r5(total_data * 8 / bw)
    return {"edge_nodes": int(nodes), "tasks_per_node": int(tasks),
            "task_time_ms": ttime, "data_per_task_kb": data, "bandwidth_mbps": bw,
            "total_tasks": total_tasks, "total_time_s": total_time,
            "total_data_mb": total_data, "transfer_time_s": transfer}
def _inputs_phrase(inp):
    return f"a edge computing calculator of {_fmt(inp.get('edge_nodes'))} nodes, {_fmt(inp.get('tasks_per_node'))} tasks each, {_fmt(inp.get('task_time_ms'))} milliseconds each, {_fmt(inp.get('data_per_task_kb'))} kilobytes each, and {_fmt(inp.get('bandwidth_mbps'))} megabits per second"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total tasks is the nodes times the tasks each, which is {_fmt(res['total_tasks'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total tasks is the nodes times the tasks each, which is {_fmt(res['total_tasks'])}.", f"The total time is the tasks each times the milliseconds each over one thousand, which is {_fmt(res['total_time_s'])}.", f"The total data is the total tasks times the kilobytes each over one thousand, which is {_fmt(res['total_data_mb'])}."]
def alt_line(inp, res):
    return f"Check the transfer time the other way: the total data times eight over the transfer time is {_fmt(_r5(res['total_data_mb'] * 8 / res['transfer_time_s']))}, which is the megabits per second."
def alt_agrees(inp, res):
    return abs(res["bandwidth_mbps"] - res["total_data_mb"] * 8 / res["transfer_time_s"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total tasks {_fmt(res['total_tasks'])}", f"total time in seconds {_fmt(res['total_time_s'])}", f"total data in megabytes {_fmt(res['total_data_mb'])}", f"transfer time in seconds {_fmt(res['transfer_time_s'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 10001)
        t = rng.randrange(1, 100001)
        if n * t > 100000:
            over += 1
    return f'100 seeded edges: {over} with more than one hundred thousand tasks and {100 - over} at or under it.'

inputs = {'edge_nodes': 10, 'tasks_per_node': 100, 'task_time_ms': 5, 'data_per_task_kb': 10, 'bandwidth_mbps': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

