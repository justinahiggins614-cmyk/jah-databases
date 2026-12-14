"""Demo program for the Productivity Calculator Database (productivity-calculator-signature).
Run: python3 demo-productivity-calculator-signature.py
The calculator computes from the numbers given.
"""
# productivity-calculator-signature record 1: What A Productivity Calculator Is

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
    output = inp.get("output")
    hours = inp.get("hours")
    workers = inp.get("workers")
    capital = inp.get("capital")
    if not _is_num(output) or output < 0 or output > 1000000:
        return {"error": "The output must be a number from zero to one million."}
    if not _is_num(hours) or hours < 0 or hours > 10000:
        return {"error": "The hours must be a number from zero to ten thousand."}
    if not _is_whole(workers) or workers < 0 or workers > 100000:
        return {"error": "The workers must be a whole number from zero to one hundred thousand."}
    if not _is_num(capital) or capital < 0 or capital > 1000000:
        return {"error": "The capital must be a number from zero to one million."}
    output = float(output)
    hours = float(hours)
    workers = int(workers)
    capital = float(capital)
    per_hour = _r5(output / hours) if hours > 0 else 0
    per_worker = _r5(output / workers) if workers > 0 else 0
    per_capital = _r5(output / capital) if capital > 0 else 0
    hours_per_worker = _r5(hours / workers) if workers > 0 else 0
    return {"output": output, "hours": hours, "workers": workers,
            "capital": capital, "output_per_hour": per_hour,
            "output_per_worker": per_worker, "output_per_capital": per_capital,
            "hours_per_worker": hours_per_worker}

def _inputs_phrase(inp):
    return (f"output {_fmt(inp.get('output'))}, {_fmt(inp.get('hours'))} hours, "
            f"{_fmt(inp.get('workers'))} workers, and capital {_fmt(inp.get('capital'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The output per hour is the output over the hours, which is "
            f"{_fmt(res['output'])} over {_fmt(res['hours'])}, which is "
            f"{_fmt(res['output_per_hour'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    lines = []
    if inp.get("hours"):
        lines.append(f"The output per hour is {_fmt(inp.get('output'))} over {_fmt(inp.get('hours'))}, which is {_fmt(res['output_per_hour'])}.")
    else:
        lines.append("With no hours there is no output per hour to take.")
    if inp.get("workers"):
        lines.append(f"The output per worker is {_fmt(inp.get('output'))} over {_fmt(inp.get('workers'))}, which is {_fmt(res['output_per_worker'])}.")
    else:
        lines.append("With no workers there is no output per worker to take.")
    if inp.get("capital"):
        lines.append(f"The output per capital is {_fmt(inp.get('output'))} over {_fmt(inp.get('capital'))}, which is {_fmt(res['output_per_capital'])}.")
    else:
        lines.append("With no capital there is no output per capital to take.")
    return lines

def alt_line(inp, res):
    if res["workers"] > 0:
        return (f"Work it from the hours per worker: {_fmt(res['hours'])} over {_fmt(res['workers'])} "
                f"is {_fmt(res['hours_per_worker'])}, the hours per worker.")
    return "With no workers there are no hours per worker to take."

def alt_agrees(inp, res):
    if res["workers"] == 0:
        return res["hours_per_worker"] == 0
    return _r5(res["hours"] / res["workers"]) == res["hours_per_worker"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"output per hour {_fmt(res['output_per_hour'])}",
            f"output per worker {_fmt(res['output_per_worker'])}",
            f"output per capital {_fmt(res['output_per_capital'])}",
            f"hours per worker {_fmt(res['hours_per_worker'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        output = rng.randrange(1000, 10001)
        hours = rng.randrange(100, 501)
        if _r5(output / hours) > 25:
            over += 1
    return f"100 seeded firms: {over} make over twenty five per hour and {100 - over} make twenty five or less."

inputs = {'output': 5000, 'hours': 250, 'workers': 10, 'capital': 20000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

