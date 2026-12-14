"""Demo program for the API Throughput Calculator Database (api-throughput-calculator-signature).
Run: python3 demo-api-throughput-calculator-signature.py
The calculator computes from the numbers given.
"""
# api-throughput-calculator-signature record 1: What A API Throughput Calculator Is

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
    requests = inp.get("requests")
    duration_sec = inp.get("duration_sec")
    errors = inp.get("errors")
    if not _is_whole(requests) or requests < 1 or requests > 100000000:
        return {"error": "The requests must be a whole number from one to one hundred million."}
    if not _is_num(duration_sec) or duration_sec < 0.01 or duration_sec > 86400:
        return {"error": "The duration must be a number greater than zero and no more than eighty-six thousand four hundred."}
    if not _is_whole(errors) or errors < 0 or errors > 100000000:
        return {"error": "The errors must be a whole number from zero to one hundred million."}
    if errors > requests:
        return {"error": "The errors must not exceed the requests."}
    throughput = _r5(requests / duration_sec)
    error_rate_pct = _r5(errors / requests * 100)
    successful = requests - errors
    avg_latency_ms = _r5(duration_sec / requests * 1000)
    return {"requests": int(requests), "duration_sec": duration_sec, "errors": int(errors), "throughput": throughput, "error_rate_pct": error_rate_pct, "successful": successful, "avg_latency_ms": avg_latency_ms}
def _inputs_phrase(inp):
    return f"an interface with {_fmt(inp.get('requests'))} requests over {_fmt(inp.get('duration_sec'))} seconds and {_fmt(inp.get('errors'))} errors" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The throughput is {_fmt(inp.get('requests'))} over {_fmt(inp.get('duration_sec'))}, which is {_fmt(res['throughput'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The throughput is the requests over the duration, which is {_fmt(res['throughput'])}." , f"The error rate is the errors over the requests, times one hundred, which is {_fmt(res['error_rate_pct'])}." , f"The successful requests is the requests minus the errors, which is {_fmt(res['successful'])}." ]
def alt_line(inp, res):
    return f"Check the requests the other way: the successful requests plus the errors is {_fmt(_r5(res['successful'] + res['errors']))}, which is the requests." 
def alt_agrees(inp, res):
    return abs(_r5(res["successful"] + res["errors"]) - res["requests"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"throughput {_fmt(res['throughput'])}", f"error rate {_fmt(res['error_rate_pct'])}", f"successful requests {_fmt(res['successful'])}", f"average latency {_fmt(res['avg_latency_ms'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "requests": rng.randrange(1, 100000001),
        "duration_sec": rng.randrange(1, 8640001) / 100.0,
        "errors": rng.randrange(0, 100000001),
        }
        res = calc_compute(inp)
        if "error" not in res and res["throughput"] > 1000:
            over += 1
    return f'100 seeded api throughput calculators: {over} with throughput over one thousand requests per second and {100 - over} at or under it.'

inputs = {'requests': 100000, 'duration_sec': 100, 'errors': 250}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

