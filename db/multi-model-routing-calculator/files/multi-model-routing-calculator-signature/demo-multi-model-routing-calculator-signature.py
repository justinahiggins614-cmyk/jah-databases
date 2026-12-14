"""Demo program for the Multi-Model Routing Calculator Database (multi-model-routing-calculator-signature).
Run: python3 demo-multi-model-routing-calculator-signature.py
The calculator computes from the numbers given.
"""
# multi-model-routing-calculator-signature record 1: What A Multi-Model Routing Calculator Is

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
    requests = inp.get("requests")
    if not _is_whole(requests) or requests < 0 or requests > 1000000:
        return {"error": "The requests must be a whole number from zero to one million."}
    requests = int(requests)
    models = inp.get("models")
    if not _is_whole(models) or models < 1 or models > 1000:
        return {"error": "The models must be a whole number from one to one thousand."}
    models = int(models)
    avg_latency_ms = inp.get("avg_latency_ms")
    if not _is_num(avg_latency_ms) or avg_latency_ms < 0 or avg_latency_ms > 100000:
        return {"error": "The average latency in milliseconds must be a number from zero to one hundred thousand."}
    avg_latency_ms = float(avg_latency_ms)
    requests_per_model = _r5(requests / models)
    total_latency = _r5(requests * avg_latency_ms)
    latency_per_model = _r5(total_latency / models)
    throughput = _r5(1000 / avg_latency_ms) if avg_latency_ms > 0 else 0.0
    return {"requests": requests, "models": models, "avg_latency_ms": avg_latency_ms, "requests_per_model": requests_per_model, "total_latency": total_latency, "latency_per_model": latency_per_model, "throughput": throughput}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('requests'))} requests over {_fmt(inp.get('models'))} models at {_fmt(inp.get('avg_latency_ms'))} milliseconds average latency"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The requests per model are {_fmt(inp.get('requests'))} over {_fmt(inp.get('models'))}, which is {_fmt(res['requests_per_model'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The requests per model are {_fmt(inp.get('requests'))} over {_fmt(inp.get('models'))}, which is {_fmt(res['requests_per_model'])}.",
            f"The total latency is {_fmt(inp.get('requests'))} times {_fmt(inp.get('avg_latency_ms'))}, which is {_fmt(res['total_latency'])}.",
            f"The latency per model is the total latency over {_fmt(inp.get('models'))}, which is {_fmt(res['latency_per_model'])}."]

def alt_line(inp, res):
    return f"Work it again from the total: the requests times the average latency are {_fmt(res['total_latency'])} total latency."

def alt_agrees(inp, res):
    return _r5(int(inp.get("requests")) * float(inp.get("avg_latency_ms"))) == res["total_latency"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"requests per model {_fmt(res['requests_per_model'])}",
            f"total latency {_fmt(res['total_latency'])}",
            f"latency per model {_fmt(res['latency_per_model'])}",
            f"throughput per second {_fmt(res['throughput'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(0, 1001)
        m = rng.randrange(1, 11)
        if r / m > 100:
            over += 1
    return f"100 seeded routers: {over} over one hundred requests per model and {100 - over} at or under it."

inputs = {'requests': 1000, 'models': 4, 'avg_latency_ms': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

