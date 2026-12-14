"""Demo program for the Fault-Tolerant Computation Calculator Database (fault-tolerant-computation-calculator-signature).
Run: python3 demo-fault-tolerant-computation-calculator-signature.py
The calculator computes from the numbers given.
"""
# fault-tolerant-computation-calculator-signature record 1: What A Fault-Tolerant Computation Calculator Is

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
    reps = inp.get("total_replicas")
    faulty = inp.get("faulty_replicas")
    interval = inp.get("checkpoint_interval_s")
    ops = inp.get("operations_per_checkpoint")
    if not _is_whole(reps) or reps < 1 or reps > 1000:
        return {"error": "The replicas must be a whole number from one to one thousand."}
    if not _is_whole(faulty) or faulty < 0 or faulty > reps:
        return {"error": "The faulty replicas must be a whole number from zero to the replicas."}
    if not _is_num(interval) or interval <= 0 or interval > 100000:
        return {"error": "The seconds each checkpoint must be a number greater than zero and no more than one hundred thousand."}
    if not _is_whole(ops) or ops < 1 or ops > 1000000:
        return {"error": "The operations each checkpoint must be a whole number from one to one million."}
    tol = _r5((reps - 1) // 2)
    avail = _r5(reps - faulty)
    avail_pct = _r5(avail / reps * 100)
    ops_hour = _r5(ops * 3600 / interval)
    return {"total_replicas": int(reps), "faulty_replicas": int(faulty),
            "checkpoint_interval_s": interval, "operations_per_checkpoint": int(ops),
            "byzantine_tolerance": tol, "available_replicas": avail,
            "availability_pct": avail_pct, "operations_per_hour": ops_hour}
def _inputs_phrase(inp):
    return f"a fault-tolerant computation calculator of {_fmt(inp.get('total_replicas'))} replicas, {_fmt(inp.get('faulty_replicas'))} faulty replicas, {_fmt(inp.get('checkpoint_interval_s'))} seconds each checkpoint, and {_fmt(inp.get('operations_per_checkpoint'))} operations each checkpoint"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The tolerance is the whole part of the replicas minus one over two, which is {_fmt(res['byzantine_tolerance'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The tolerance is the whole part of the replicas minus one over two, which is {_fmt(res['byzantine_tolerance'])}.", f"The available replicas is the replicas minus the faulty replicas, which is {_fmt(res['available_replicas'])}.", f"The availability is the available replicas over the replicas times one hundred, which is {_fmt(res['availability_pct'])}."]
def alt_line(inp, res):
    return f"Check the availability the other way: one hundred minus the faulty replicas over the replicas times one hundred is {_fmt(_r5(100 - res['faulty_replicas'] / res['total_replicas'] * 100))}, which is the availability."
def alt_agrees(inp, res):
    return abs(res["availability_pct"] - (100 - res["faulty_replicas"] / res["total_replicas"] * 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"tolerance {_fmt(res['byzantine_tolerance'])}", f"available replicas {_fmt(res['available_replicas'])}", f"availability {_fmt(res['availability_pct'])}", f"operations each hour {_fmt(res['operations_per_hour'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(1, 1001)
        f = rng.randrange(0, r + 1)
        if f / r * 100 > 25:
            over += 1
    return f'100 seeded replica sets: {over} with more than a quarter faulty and {100 - over} at or under it.'

inputs = {'total_replicas': 6, 'faulty_replicas': 2, 'checkpoint_interval_s': 60, 'operations_per_checkpoint': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

