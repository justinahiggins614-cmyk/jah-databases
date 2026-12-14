"""Demo program for the Distributed Transaction Calculator Database (distributed-transaction-calculator-signature).
Run: python3 demo-distributed-transaction-calculator-signature.py
The calculator computes from the numbers given.
"""
# distributed-transaction-calculator-signature record 1: What A Distributed Transaction Calculator Is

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
    participants = inp.get("participants")
    tx_per_participant = inp.get("tx_per_participant")
    avg_latency_ms = inp.get("avg_latency_ms")
    if not _is_whole(participants) or participants < 1 or participants > 1000:
        return {"error": "The participants must be a whole number from one to one thousand."}
    if not _is_whole(tx_per_participant) or tx_per_participant < 1 or tx_per_participant > 100000:
        return {"error": "The transactions per participant must be a whole number from one to one hundred thousand."}
    if not _is_num(avg_latency_ms) or avg_latency_ms < 0.01 or avg_latency_ms > 10000:
        return {"error": "The average latency must be a number greater than zero and no more than ten thousand."}
    total_transactions = participants * tx_per_participant
    coordination_messages = 2 * participants
    total_time_ms = _r5(tx_per_participant * avg_latency_ms)
    throughput_per_sec = _r5(total_transactions / total_time_ms * 1000)
    return {"participants": int(participants), "tx_per_participant": int(tx_per_participant), "avg_latency_ms": avg_latency_ms, "total_transactions": total_transactions, "coordination_messages": coordination_messages, "total_time_ms": total_time_ms, "throughput_per_sec": throughput_per_sec}
def _inputs_phrase(inp):
    return f"a transaction across {_fmt(inp.get('participants'))} participants with {_fmt(inp.get('tx_per_participant'))} transactions each at {_fmt(inp.get('avg_latency_ms'))} milliseconds" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total transactions are {_fmt(inp.get('participants'))} times {_fmt(inp.get('tx_per_participant'))}, which is {_fmt(res['total_transactions'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total transactions is the participants times the transactions per participant, which is {_fmt(res['total_transactions'])}." , f"The coordination messages is twice the participants, which is {_fmt(res['coordination_messages'])}." , f"The total time is the transactions per participant times the latency, which is {_fmt(res['total_time_ms'])}." ]
def alt_line(inp, res):
    return f"Check the time the other way: the transactions per participant times the latency is {_fmt(_r5(res['tx_per_participant'] * res['avg_latency_ms']))}, which is the total time." 
def alt_agrees(inp, res):
    return abs(_r5(res["tx_per_participant"] * res["avg_latency_ms"]) - res["total_time_ms"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total transactions {_fmt(res['total_transactions'])}", f"coordination messages {_fmt(res['coordination_messages'])}", f"total time {_fmt(res['total_time_ms'])}", f"throughput {_fmt(res['throughput_per_sec'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "participants": rng.randrange(1, 1001),
        "tx_per_participant": rng.randrange(1, 100001),
        "avg_latency_ms": rng.randrange(1, 1000001) / 100.0,
        }
        res = calc_compute(inp)
        if "error" not in res and res["total_transactions"] > 1000:
            over += 1
    return f'100 seeded distributed transaction calculators: {over} with a total over one thousand transactions and {100 - over} at or under it.'

inputs = {'participants': 10, 'tx_per_participant': 100, 'avg_latency_ms': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

