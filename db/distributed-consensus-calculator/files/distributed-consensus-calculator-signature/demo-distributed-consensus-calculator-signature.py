"""Demo program for the Distributed Consensus Calculator Database (distributed-consensus-calculator-signature).
Run: python3 demo-distributed-consensus-calculator-signature.py
The calculator computes from the numbers given.
"""
# distributed-consensus-calculator-signature record 1: What A Distributed Consensus Calculator Is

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
    total_nodes = inp.get("total_nodes")
    faulty_nodes = inp.get("faulty_nodes")
    messages_per_round = inp.get("messages_per_round")
    if not _is_whole(total_nodes) or total_nodes < 1 or total_nodes > 10000:
        return {"error": "The total nodes must be a whole number from one to ten thousand."}
    if not _is_whole(faulty_nodes) or faulty_nodes < 0 or faulty_nodes > 9999:
        return {"error": "The faulty nodes must be a whole number from zero to nine thousand nine hundred ninety-nine."}
    if not _is_whole(messages_per_round) or messages_per_round < 1 or messages_per_round > 1000000:
        return {"error": "The messages per round must be a whole number from one to one million."}
    if faulty_nodes >= total_nodes:
        return {"error": "The faulty nodes must be fewer than the total nodes."}
    quorum_nodes = total_nodes // 2 + 1
    max_faulty_nodes = (total_nodes - 1) // 3
    agreement_pct = _r5((total_nodes - faulty_nodes) / total_nodes * 100)
    total_messages = _r5(quorum_nodes * messages_per_round)
    return {"total_nodes": int(total_nodes), "faulty_nodes": int(faulty_nodes), "messages_per_round": int(messages_per_round), "quorum_nodes": quorum_nodes, "max_faulty_nodes": max_faulty_nodes, "agreement_pct": agreement_pct, "total_messages": total_messages}
def _inputs_phrase(inp):
    return f"a group of {_fmt(inp.get('total_nodes'))} nodes with {_fmt(inp.get('faulty_nodes'))} faulty nodes and {_fmt(inp.get('messages_per_round'))} messages per round" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The quorum is {_fmt(inp.get('total_nodes'))} over two, rounded down, plus one, which is {_fmt(res['quorum_nodes'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The quorum is half of the nodes, rounded down, plus one, which is {_fmt(res['quorum_nodes'])}." , f"The most faulty nodes tolerated is a third of the nodes, rounded down, which is {_fmt(res['max_faulty_nodes'])}." , f"The agreement is the sound nodes over all the nodes, times one hundred, which is {_fmt(res['agreement_pct'])}." ]
def alt_line(inp, res):
    return f"Check the messages the other way: the total messages over the quorum is {_fmt(_r5(res['total_messages'] / res['quorum_nodes']))}, which is the messages per round." 
def alt_agrees(inp, res):
    return abs(_r5(res["total_messages"] / res["quorum_nodes"]) - res["messages_per_round"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"quorum {_fmt(res['quorum_nodes'])}", f"most faulty nodes tolerated {_fmt(res['max_faulty_nodes'])}", f"agreement {_fmt(res['agreement_pct'])}", f"total messages {_fmt(res['total_messages'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "total_nodes": rng.randrange(1, 10001),
        "faulty_nodes": rng.randrange(0, 10000),
        "messages_per_round": rng.randrange(1, 1000001),
        }
        res = calc_compute(inp)
        if "error" not in res and res["quorum_nodes"] > 50:
            over += 1
    return f'100 seeded distributed consensus calculators: {over} with a quorum over fifty and {100 - over} at or under it.'

inputs = {'total_nodes': 100, 'faulty_nodes': 10, 'messages_per_round': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

