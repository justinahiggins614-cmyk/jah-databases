"""Demo program for the Distributed Ledger Computation Calculator Database (distributed-ledger-computation-calculator-signature).
Run: python3 demo-distributed-ledger-computation-calculator-signature.py
The calculator computes from the numbers given.
"""
# distributed-ledger-computation-calculator-signature record 1: What A Distributed Ledger Computation Calculator Is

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
    nodes = inp.get("nodes")
    tpb = inp.get("transactions_per_block")
    blocks = inp.get("blocks")
    btime = inp.get("block_time_s")
    txb = inp.get("tx_size_bytes")
    if not _is_whole(nodes) or nodes < 1 or nodes > 10000:
        return {"error": "The nodes must be a whole number from one to ten thousand."}
    if not _is_whole(tpb) or tpb < 1 or tpb > 100000:
        return {"error": "The transactions each block must be a whole number from one to one hundred thousand."}
    if not _is_whole(blocks) or blocks < 1 or blocks > 100000:
        return {"error": "The blocks must be a whole number from one to one hundred thousand."}
    if not _is_num(btime) or btime <= 0 or btime > 10000:
        return {"error": "The seconds each block must be a number greater than zero and no more than ten thousand."}
    if not _is_num(txb) or txb <= 0 or txb > 100000:
        return {"error": "The bytes each transaction must be a number greater than zero and no more than one hundred thousand."}
    total_tx = _r5(tpb * blocks)
    tps = _r5(tpb / btime)
    ledger = _r5(total_tx * txb / 1000000000)
    repl = _r5(ledger * nodes)
    return {"nodes": int(nodes), "transactions_per_block": int(tpb),
            "blocks": int(blocks), "block_time_s": btime, "tx_size_bytes": txb,
            "total_transactions": total_tx, "throughput_tps": tps,
            "ledger_size_gb": ledger, "replicated_size_gb": repl}
def _inputs_phrase(inp):
    return f"a distributed ledger computation calculator of {_fmt(inp.get('nodes'))} nodes, {_fmt(inp.get('transactions_per_block'))} transactions each block, {_fmt(inp.get('blocks'))} blocks, {_fmt(inp.get('block_time_s'))} seconds each block, and {_fmt(inp.get('tx_size_bytes'))} bytes each transaction"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total transactions is the transactions each block times the blocks, which is {_fmt(res['total_transactions'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total transactions is the transactions each block times the blocks, which is {_fmt(res['total_transactions'])}.", f"The throughput is the transactions each block over the seconds each block, which is {_fmt(res['throughput_tps'])}.", f"The ledger size is the total transactions times the bytes each transaction over one billion, which is {_fmt(res['ledger_size_gb'])}."]
def alt_line(inp, res):
    return f"Check the replicated size the other way: the total transactions times the bytes each transaction times the nodes over one billion is {_fmt(_r5(res['total_transactions'] * res['tx_size_bytes'] * res['nodes'] / 1000000000))}, which is the replicated size in gigabytes."
def alt_agrees(inp, res):
    return abs(res["replicated_size_gb"] - res["total_transactions"] * res["tx_size_bytes"] * res["nodes"] / 1000000000) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total transactions {_fmt(res['total_transactions'])}", f"throughput {_fmt(res['throughput_tps'])}", f"ledger size in gigabytes {_fmt(res['ledger_size_gb'])}", f"replicated size in gigabytes {_fmt(res['replicated_size_gb'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = rng.randrange(1, 100001)
        b = rng.randrange(1, 100001)
        if t * b > 1000000:
            over += 1
    return f'100 seeded ledgers: {over} with more than one million transactions and {100 - over} at or under it.'

inputs = {'nodes': 10, 'transactions_per_block': 1000, 'blocks': 100, 'block_time_s': 10, 'tx_size_bytes': 250}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

