"""Demo program for the Throughput Calculator Database (throughput-calculator-signature).
Run: python3 demo-throughput-calculator-signature.py
The calculator computes from the numbers given.
"""
# throughput-calculator-signature record 1: What A Throughput Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries.
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs. Negative zero is normalised to
    # positive zero: JS toExponential(-0) prints no minus sign, while Python
    # %-formatting does, so the two sides must agree on "+0" here.
    if float(v) == 0:
        v = 0.0
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


def calc_compute(inp):
    data = inp.get("data_mb")
    t = inp.get("time_s")
    cap = inp.get("capacity_mbps")
    if not _is_num(data) or data < 0:
        return {"error": "The data size must be a number zero or larger."}
    if not _is_num(t) or t <= 0:
        return {"error": "The time must be a number larger than zero."}
    if not _is_num(cap) or cap <= 0:
        return {"error": "The capacity must be a number larger than zero."}
    mbps = data * 8.0 / t
    return {"data_mb": data, "time_s": t, "capacity_mbps": cap,
            "throughput_mbps": _r5(mbps),
            "throughput_mb_per_s": _r5(data / t),
            "utilization_percent": _r5(mbps / cap * 100.0),
            "data_gb": _r5(data / 1000.0),
            "time_min": _r5(t / 60.0)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("Moving " + _fmt(res["data_mb"]) + " megabytes in " +
            _fmt(res["time_s"]) + " seconds over a link of " +
            _fmt(res["capacity_mbps"]) + " megabits a second gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The throughput is the data in megabits over the time: " +
            _fmt(res["data_mb"]) + " times eight, over " + _fmt(res["time_s"]) +
            ", is " + _fmt(res["throughput_mbps"]) + " megabits a second.")

def reject_line(inp, res):
    return (f"Moving {_fmt(inp.get('data_mb'))} megabytes in {_fmt(inp.get('time_s'))} "
            f"seconds over a link of {_fmt(inp.get('capacity_mbps'))} megabits a second "
            f"is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Moving " + _fmt(inp["data_mb"]) + " megabytes is " +
            _fmt(inp["data_mb"] * 8.0) + " megabits.",
            "Over " + _fmt(inp["time_s"]) + " seconds that is " +
            _fmt(res["throughput_mbps"]) + " megabits a second.",
            "Against a capacity of " + _fmt(inp["capacity_mbps"]) +
            " megabits a second, the utilisation is " + _fmt(res["utilization_percent"]) + " percent."]

def alt_line(inp, res):
    return ("The throughput times the time is " +
            _fmt(res["throughput_mbps"] * res["time_s"]) +
            " megabits, the same data size.")

def alt_agrees(inp, res):
    return abs(res["throughput_mbps"] * res["time_s"] - res["data_mb"] * 8.0) <= 0.001 * max(1.0, res["data_mb"] * 8.0)

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"throughput {_fmt(res['throughput_mbps'])} Mbps",
            f"throughput {_fmt(res['throughput_mb_per_s'])} MB per s",
            f"utilisation {_fmt(res['utilization_percent'])} percent",
            f"data {_fmt(res['data_gb'])} GB",
            f"time {_fmt(res['time_min'])} min"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        data = rng.uniform(10.0, 10000.0)
        t = rng.uniform(1.0, 120.0)
        cap = rng.choice([100, 1000, 10000])
        if data * 8.0 / t / cap * 100.0 > 100.0:
            over += 1
    return f"100 seeded transfers: {over} over full utilisation and {100 - over} at or under it."

inputs = {'data_mb': 800, 'time_s': 10, 'capacity_mbps': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

