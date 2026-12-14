"""Demo program for the Lock Contention Calculator Database (lock-contention-calculator-signature).
Run: python3 demo-lock-contention-calculator-signature.py
The calculator computes from the numbers given.
"""
# lock-contention-calculator-signature record 1: What A Lock Contention Calculator Is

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
    threads = inp.get("threads")
    hold_ms = inp.get("hold_ms")
    requests_per_s = inp.get("requests_per_s")
    locks = inp.get("locks")
    if not _is_whole(threads) or threads < 1 or threads > 10000:
        return {"error": "The threads must be a whole number from one to ten thousand."}
    if not _is_num(hold_ms) or hold_ms <= 0 or hold_ms > 100:
        return {"error": "The hold time must be a number greater than zero and no more than one hundred."}
    if not _is_num(requests_per_s) or requests_per_s <= 0 or requests_per_s > 1000:
        return {"error": "The requests per second must be a number greater than zero and no more than one thousand."}
    if not _is_whole(locks) or locks < 1 or locks > 10000:
        return {"error": "The locks must be a whole number from one to ten thousand."}
    if not (requests_per_s * hold_ms < 1000):
        return {"error": "The requests times the hold time must stay below a thousand."}
    utilization = _r5(requests_per_s * hold_ms / 1000)
    wait_ms = _r5(utilization / (1 - utilization) * hold_ms)
    queue_length = _r5(requests_per_s * wait_ms / 1000)
    contention_pct = _r5(utilization * 100)
    return {"threads": int(threads), "hold_ms": hold_ms, "requests_per_s": requests_per_s, "locks": int(locks), "utilization": utilization, "wait_ms": wait_ms, "queue_length": queue_length, "contention_pct": contention_pct}
def _inputs_phrase(inp):
    return f"a lock contention with {_fmt(inp.get('threads'))} threads, {_fmt(inp.get('hold_ms'))} milliseconds, {_fmt(inp.get('requests_per_s'))} requests per second and {_fmt(inp.get('locks'))} locks" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The utilization is the requests times the hold time over a thousand, which is {_fmt(res['utilization'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The utilization is the requests times the hold time over a thousand, which is {_fmt(res['utilization'])}" , f"The wait time is the utilization over one minus the utilization times the hold time, which is {_fmt(res['wait_ms'])}" , f"The queue length is the requests times the wait time over a thousand, which is {_fmt(res['queue_length'])}" ]
def alt_line(inp, res):
    return f"Check the contention the other way: the utilization times a hundred is {_fmt(_r5(res['utilization'] * 100))}, which is the contention." 
def alt_agrees(inp, res):
    return abs(res["contention_pct"] - res["utilization"] * 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"utilization {_fmt(res['utilization'])}", f"wait time {_fmt(res['wait_ms'])}", f"queue length {_fmt(res['queue_length'])}", f"contention {_fmt(res['contention_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['threads'] = rng.randrange(1, 10000 + 1)
        d['hold_ms'] = rng.randrange(int(0.01 * 100), int(100 * 100) + 1) / 100.0
        d['requests_per_s'] = rng.randrange(int(0.1 * 100), int(1000 * 100) + 1) / 100.0
        d['locks'] = rng.randrange(1, 10000 + 1)
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['utilization'] > 0.2:
            over += 1
    return f'100 seeded lock contention: {over} with utilization over {_fmt(0.2)} and {100 - over} at or under it.'

inputs = {'threads': 10, 'hold_ms': 2, 'requests_per_s': 100, 'locks': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

