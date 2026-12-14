"""Demo program for the Distributed Model Training Calculator Database (distributed-model-training-calculator-signature).
Run: python3 demo-distributed-model-training-calculator-signature.py
The calculator computes from the numbers given.
"""
# distributed-model-training-calculator-signature record 1: What A Distributed Model Training Calculator Is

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

def _fdiv(a, b):
    return a // b

def _pow(a, b):
    return pow(a, b)

def _isqrt(n):
    return math.isqrt(n)

def _sind(d):
    return math.sin(math.radians(d))

def _cosd(d):
    return math.cos(math.radians(d))

def _ceil_log2(n):
    return (n - 1).bit_length() if n > 1 else 0

def calc_compute(inp):
    workers = inp.get("workers")
    if not _is_whole(workers) or workers < 0 or workers > 10000:
        return {"error": "The workers must be a whole number from zero to ten thousand."}
    workers = int(workers)
    batches_per_worker = inp.get("batches_per_worker")
    if not _is_whole(batches_per_worker) or batches_per_worker < 0 or batches_per_worker > 10000:
        return {"error": "The batches per worker must be a whole number from zero to ten thousand."}
    batches_per_worker = int(batches_per_worker)
    seconds_per_batch = inp.get("seconds_per_batch")
    if not _is_num(seconds_per_batch) or seconds_per_batch < 0 or seconds_per_batch > 10000:
        return {"error": "The seconds per batch must be a number from zero to ten thousand."}
    seconds_per_batch = float(seconds_per_batch)
    total_batches = workers * batches_per_worker
    total_seconds = _r5(total_batches * seconds_per_batch)
    seconds_per_worker = _r5(batches_per_worker * seconds_per_batch)
    batches_per_second = _r5(total_batches / total_seconds) if total_seconds > 0 else 0.0
    return {"workers": workers, "batches_per_worker": batches_per_worker, "seconds_per_batch": seconds_per_batch, "total_batches": total_batches, "total_seconds": total_seconds, "seconds_per_worker": seconds_per_worker, "batches_per_second": batches_per_second}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('workers'))} workers at {_fmt(inp.get('batches_per_worker'))} batches each, {_fmt(inp.get('seconds_per_batch'))} seconds per batch"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The total batches are {_fmt(inp.get('workers'))} times {_fmt(inp.get('batches_per_worker'))}, which is {_fmt(res['total_batches'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total batches are {_fmt(inp.get('workers'))} times {_fmt(inp.get('batches_per_worker'))}, which is {_fmt(res['total_batches'])}.",
            f"The total seconds are the total batches times {_fmt(inp.get('seconds_per_batch'))}, which is {_fmt(res['total_seconds'])}.",
            f"The seconds per worker are {_fmt(inp.get('batches_per_worker'))} times {_fmt(inp.get('seconds_per_batch'))}, which is {_fmt(res['seconds_per_worker'])}."]

def alt_line(inp, res):
    return f"Work it again from the batches: the total batches times the seconds per batch are {_fmt(res['total_seconds'])} total seconds."

def alt_agrees(inp, res):
    return _r5(res["total_batches"] * float(inp.get("seconds_per_batch"))) == res["total_seconds"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total batches {_fmt(res['total_batches'])}",
            f"total seconds {_fmt(res['total_seconds'])}",
            f"seconds per worker {_fmt(res['seconds_per_worker'])}",
            f"batches per second {_fmt(res['batches_per_second'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        w = rng.randrange(1, 21)
        b = rng.randrange(1, 101)
        if w * b > 500:
            over += 1
    return f"100 seeded fleets: {over} over five hundred batches and {100 - over} at or under it."

inputs = {'workers': 8, 'batches_per_worker': 100, 'seconds_per_batch': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

