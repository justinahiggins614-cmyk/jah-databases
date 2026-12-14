"""Demo program for the Consensus Performance Calculator Database (consensus-performance-calculator-signature).
Run: python3 demo-consensus-performance-calculator-signature.py
The calculator computes from the numbers given.
"""
# consensus-performance-calculator-signature record 1: What A Consensus Performance Calculator Is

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
    # NOTE: floor(x*100000+0.5) is NOT Math.round once x*100000 reaches
    # 2**52: the scaled value is then an exact integer, and adding 0.5
    # rounds it up by ties-to-even, so Python would overshoot JS by one
    # unit in the last place (caught by the wave-106 probe on a difficulty
    # of 2**55 hashes). Compare the fraction instead.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    m = float(v) * 100000
    fl = math.floor(m)
    r = (fl if (m - fl) < 0.5 else math.ceil(m)) / 100000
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
    v = inp.get("validators")
    block = inp.get("block_time")
    tx = inp.get("tx_per_block")
    if not _is_whole(v) or v < 1 or v > 1000:
        return {"error": "The validators must be a whole number from one to one thousand."}
    if not _is_whole(block) or block < 1 or block > 3600:
        return {"error": "The block time must be a whole number from one to three thousand and six hundred."}
    if not _is_whole(tx) or tx < 1 or tx > 100000:
        return {"error": "The transactions per block must be a whole number from one to one hundred thousand."}
    v = int(v)
    block = int(block)
    tx = int(tx)
    tp = _r5(tx / block)
    return {"validators": v, "block_time": block, "tx_per_block": tx,
            "messages": v * (v - 1), "throughput": tp,
            "finality_seconds": 3 * block, "tx_per_day": _r5(tp * 86400)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('validators'))} validators with a block time of "
            f"{_fmt(inp.get('block_time'))} seconds and {_fmt(inp.get('tx_per_block'))} transactions a block")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The messages are the validators times one less than the validators, "
            f"which is {_fmt(res['messages'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The messages are the validators times one less than the validators, which is {_fmt(res['messages'])}.",
            f"The throughput is the transactions a block over the block time, which is {_fmt(res['throughput'])} a second.",
            f"The finality is three block times, which is {_fmt(res['finality_seconds'])} seconds."]

def alt_line(inp, res):
    return (f"Check the daily transactions the other way: the throughput times "
            f"the seconds in a day returns the daily transactions, to the rounding of the page.")

def alt_agrees(inp, res):
    return abs(res["tx_per_day"] - res["throughput"] * 86400) < 0.5

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"messages {_fmt(res['messages'])}",
            f"throughput {_fmt(res['throughput'])} a second",
            f"finality {_fmt(res['finality_seconds'])} seconds",
            f"transactions a day {_fmt(res['tx_per_day'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v = rng.randrange(1, 1001)
        block = rng.randrange(1, 3601)
        tx = rng.randrange(1, 100001)
        res = calc_compute({"validators": v, "block_time": block, "tx_per_block": tx})
        if "error" not in res and res["throughput"] > 1000:
            over += 1
    return f"100 seeded networks: {over} with throughput over a thousand a second and {100 - over} at or under it."

inputs = {'validators': 10, 'block_time': 6, 'tx_per_block': 3000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

