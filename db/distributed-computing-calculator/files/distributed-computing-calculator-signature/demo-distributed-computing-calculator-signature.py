"""Demo program for the Distributed Computing Calculator Database (distributed-computing-calculator-signature).
Run: python3 demo-distributed-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# distributed-computing-calculator-signature record 1: What A Distributed Computing Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries.
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _snap(v):
    # Snap a value within 1e-9 relative of a whole number to that whole
    # number (one-ulp log divergence between Python and Node, e.g. an
    # entropy of exactly one bit, must not straddle a rounding boundary).
    r = round(float(v))
    if abs(float(v) - r) <= 1e-9 * max(1.0, abs(r)):
        return float(r)
    return float(v)

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs. Negative zero is normalised to
    # positive zero: JS toExponential(-0) prints no minus sign, while Python
    # %-formatting does, so the two sides must agree on "+0" here.
    if float(v) == 0:
        v = 0.0
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)

def segments(res):
    out = []
    for label, key, unit in SEGMENTS:
        s = label + " " + _fmt(res[key])
        if unit:
            s += " " + unit
        out.append(s)
    return out

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return _describe(inp) + ", gives " + ", ".join(segments(res)) + "."

def reject_line(inp, res):
    return _describe(inp) + ", is rejected: " + res["error"]

def focus_value(res, key):
    return _fmt(res.get(key))

def _seeded100(make_inputs, check, label, over_phrase, under_phrase):
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = make_inputs(rng)
        res = calc_compute(inp)
        if "error" not in res and check(inp, res):
            over += 1
    return f"100 seeded {label}: {over} {over_phrase} and {100 - over} {under_phrase}."


SEGMENTS = [("ideal time", "ideal_time_s", "s"),
            ("actual time", "actual_time_s", "s"),
            ("efficiency", "efficiency_pct", "percent"),
            ("speedup", "speedup", "times")]

def _describe(inp):
    return ("A job of " + _fmt(inp.get("tasks")) + " tasks at " +
            _fmt(inp.get("task_time_s")) + " seconds each, spread over " +
            _fmt(inp.get("nodes")) + " nodes with " + _fmt(inp.get("overhead_s")) +
            " seconds of overhead")

def calc_compute(inp):
    nodes = inp.get("nodes")
    tasks = inp.get("tasks")
    tt = inp.get("task_time_s")
    oh = inp.get("overhead_s")
    if not _is_whole(nodes) or nodes < 1:
        return {"error": "The node count must be a whole number of one or more."}
    if not _is_whole(tasks) or tasks < 0:
        return {"error": "The task count must be a whole number zero or larger."}
    if not _is_num(tt) or tt <= 0:
        return {"error": "The time per task must be a number larger than zero."}
    if not _is_num(oh) or oh < 0:
        return {"error": "The overhead must be a number zero or larger."}
    work = tasks * tt
    ideal = work / nodes
    actual = ideal + oh
    eff = ideal / actual * 100.0 if actual > 0 else 0.0
    speed = work / actual if actual > 0 else 0.0
    return {"nodes": nodes, "tasks": tasks, "task_time_s": tt, "overhead_s": oh,
            "total_work_s": _r5(work), "ideal_time_s": _r5(ideal),
            "actual_time_s": _r5(actual), "efficiency_pct": _r5(eff),
            "speedup": _r5(speed)}

def record_equation(inp, res):
    return ("The ideal time is the total work over the nodes: " +
            _fmt(res["total_work_s"]) + " over " + _fmt(res["nodes"]) +
            ", is " + _fmt(res["ideal_time_s"]) + " seconds.")

def step_lines(inp, res):
    return ["A job of 1000 tasks at 2 seconds each is 1000 times 2, which is 2000 seconds of work.",
            "Over 10 nodes the ideal time is 2000 over 10, which is 200 seconds.",
            "The actual time is 200 plus 5 of overhead, which is 205 seconds.",
            "The efficiency is 200 over 205, times 100, which is 97.56098 percent, and the speedup is 2000 over 205, which is 9.7561."]

def alt_line(inp, res):
    return ("The speedup times the actual time is " +
            _fmt(res["speedup"] * res["actual_time_s"]) +
            ", the same total work in seconds.")

def alt_agrees(inp, res):
    return abs(res["speedup"] * res["actual_time_s"] - res["total_work_s"]) <= 0.01

def seeded_hundred():
    return _seeded100(
        lambda rng: {"nodes": rng.choice([2, 4, 8, 10, 16, 32]),
                     "tasks": rng.choice([100, 500, 1000, 5000]),
                     "task_time_s": rng.choice([0.5, 1, 2, 5]),
                     "overhead_s": rng.choice([0, 1, 5, 10, 30])},
        lambda inp, res: res["efficiency_pct"] > 90,
        "jobs", "with an efficiency over ninety percent", "at or under it")

inputs = {'nodes': 10, 'tasks': 1000, 'task_time_s': 2, 'overhead_s': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

