"""Demo program for the Context Window Calculator Database (context-window-calculator-signature).
Run: python3 demo-context-window-calculator-signature.py
The calculator computes from the numbers given.
"""
# context-window-calculator-signature record 1: What A Context Window Calculator Is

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
        raise ValueError("a value is not finite")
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
def calc_compute(inp):
    prompt_tokens = inp.get("prompt_tokens")
    completion_tokens = inp.get("completion_tokens")
    window_tokens = inp.get("window_tokens")
    bytes_per_token = inp.get("bytes_per_token")
    if not _is_whole(prompt_tokens) or prompt_tokens < 0 or prompt_tokens > 100000000:
        return {"error": 'The prompt tokens must be a whole number zero or larger.'}
    if not _is_whole(completion_tokens) or completion_tokens < 0 or completion_tokens > 100000000:
        return {"error": 'The completion tokens must be a whole number zero or larger.'}
    if not _is_whole(window_tokens) or window_tokens < 1 or window_tokens > 1000000000:
        return {"error": 'The window must be a whole number of one or more.'}
    if not _is_num(bytes_per_token) or bytes_per_token < 0.5 or bytes_per_token > 64:
        return {"error": 'The bytes for each token must be a number from one half to sixty-four.'}
    used_tokens = prompt_tokens + completion_tokens
    remaining_tokens = window_tokens - used_tokens
    usage_percent = used_tokens / window_tokens * 100.0
    kv_bytes = used_tokens * bytes_per_token
    kv_gb = kv_bytes / 1000000000.0
    kv_mb = kv_gb * 1024.0
    return {"prompt_tokens": prompt_tokens, "completion_tokens": completion_tokens, "window_tokens": window_tokens, "bytes_per_token": bytes_per_token, "used_tokens": _r5(used_tokens), "remaining_tokens": _r5(remaining_tokens), "usage_percent": _r5(usage_percent), "kv_bytes": _r5(kv_bytes), "kv_gb": _r5(kv_gb), "kv_mb": _r5(kv_mb)}

def _inputs_phrase(inp):
    _parts = []
    _parts.append(f"prompt {_fmt(inp.get('prompt_tokens'))} tokens")
    _parts.append(f"completion {_fmt(inp.get('completion_tokens'))} tokens")
    _parts.append(f"window {_fmt(inp.get('window_tokens'))} tokens")
    _parts.append(f"bytes for each token {_fmt(inp.get('bytes_per_token'))}")
    return ", ".join(_parts)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"For {_inputs_phrase(inp)}, the tokens used is "
            f"{_fmt(res['used_tokens'])} tokens.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The inputs are {_inputs_phrase(inp)}.",
            f"The tokens used is {_fmt(res['used_tokens'])} tokens.",
            f"The tokens left is {_fmt(res['remaining_tokens'])} tokens.",
            f"The window used is {_fmt(res['usage_percent'])} percent.",
            f"The memory is {_fmt(res['kv_bytes'])} bytes.",
            f"The memory is {_fmt(res['kv_gb'])} gigabytes.",
            f"The memory is {_fmt(res['kv_mb'])} megabytes.",
            "All the answers above come from the same inputs."]

def alt_line(inp, res):
    _v = _r5(res["used_tokens"] + res["remaining_tokens"])
    return (f"Work it a second way: the window from the tokens used and left is "
            f"{_fmt(_v)} tokens, the same window.")

def alt_agrees(inp, res):
    _v = _r5(res["used_tokens"] + res["remaining_tokens"])
    return abs(_v - res['window_tokens']) <= 2e-05

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [
        f"tokens used {_fmt(res['used_tokens'])} tokens",
        f"tokens left {_fmt(res['remaining_tokens'])} tokens",
        f"window used {_fmt(res['usage_percent'])} percent",
        f"memory {_fmt(res['kv_bytes'])} bytes",
        f"memory {_fmt(res['kv_gb'])} gigabytes",
        f"memory {_fmt(res['kv_mb'])} megabytes",
    ]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
            'prompt_tokens': rng.choice([0, 1000, 8000, 50000]),
            'completion_tokens': rng.choice([0, 500, 2000, 10000]),
            'window_tokens': rng.choice([1000, 32000, 128000, 1000000]),
            'bytes_per_token': rng.choice([1, 2, 4, 8]),
        }
        res = calc_compute(inp)
        if res.get('usage_percent') is not None and res['usage_percent'] > 50:
            over += 1
    return f"100 seeded context window calculators: {over} using over half the window and {100 - over} at or under it."

inputs = {'prompt_tokens': 8000, 'completion_tokens': 2000, 'window_tokens': 128000, 'bytes_per_token': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

