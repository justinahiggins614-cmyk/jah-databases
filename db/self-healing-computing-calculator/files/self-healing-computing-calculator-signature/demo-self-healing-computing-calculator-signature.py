"""Demo program for the Self-Healing Computing Calculator Database (self-healing-computing-calculator-signature).
Run: python3 demo-self-healing-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# self-healing-computing-calculator-signature record 1: What A Self-Healing Computing Calculator Is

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
    nodes = inp.get("total_nodes")
    faults = inp.get("faults_detected")
    healed = inp.get("faults_healed")
    hours = inp.get("observation_hours")
    if not _is_whole(nodes) or nodes < 1 or nodes > 100000:
        return {"error": "The nodes must be a whole number from one to one hundred thousand."}
    if not _is_whole(faults) or faults < 1 or faults > 1000000:
        return {"error": "The faults must be a whole number from one to one million."}
    if not _is_whole(healed) or healed < 0 or healed > faults:
        return {"error": "The faults healed must be a whole number from zero to the faults."}
    if not _is_num(hours) or hours <= 0 or hours > 100000:
        return {"error": "The hours must be a number greater than zero and no more than one hundred thousand."}
    rate = _r5(healed / faults * 100)
    unhealed = _r5(faults - healed)
    per_node = _r5(faults / nodes)
    heal_rate = _r5(healed / hours)
    return {"total_nodes": int(nodes), "faults_detected": int(faults),
            "faults_healed": int(healed), "observation_hours": hours,
            "heal_rate_pct": rate, "unhealed_faults": unhealed,
            "faults_per_node": per_node, "healing_rate_per_hour": heal_rate}
def _inputs_phrase(inp):
    return f"a self-healing computing calculator of {_fmt(inp.get('total_nodes'))} nodes, {_fmt(inp.get('faults_detected'))} faults, {_fmt(inp.get('faults_healed'))} faults healed, and {_fmt(inp.get('observation_hours'))} hours"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The heal rate is the faults healed over the faults times one hundred, which is {_fmt(res['heal_rate_pct'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The heal rate is the faults healed over the faults times one hundred, which is {_fmt(res['heal_rate_pct'])}.", f"The unhealed faults is the faults minus the faults healed, which is {_fmt(res['unhealed_faults'])}.", f"The faults each node is the faults over the nodes, which is {_fmt(res['faults_per_node'])}."]
def alt_line(inp, res):
    return f"Check the heal rate the other way: one hundred minus the unhealed faults over the faults times one hundred is {_fmt(_r5(100 - res['unhealed_faults'] / res['faults_detected'] * 100))}, which is the heal rate."
def alt_agrees(inp, res):
    return abs(res["heal_rate_pct"] - (100 - res["unhealed_faults"] / res["faults_detected"] * 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"heal rate {_fmt(res['heal_rate_pct'])}", f"unhealed faults {_fmt(res['unhealed_faults'])}", f"faults each node {_fmt(res['faults_per_node'])}", f"healing rate each hour {_fmt(res['healing_rate_per_hour'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.randrange(1, 1000001)
        h = rng.randrange(0, f + 1)
        if h / f * 100 > 90:
            over += 1
    return f'100 seeded systems: {over} with a heal rate over ninety percent and {100 - over} at or under it.'

inputs = {'total_nodes': 100, 'faults_detected': 50, 'faults_healed': 40, 'observation_hours': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

