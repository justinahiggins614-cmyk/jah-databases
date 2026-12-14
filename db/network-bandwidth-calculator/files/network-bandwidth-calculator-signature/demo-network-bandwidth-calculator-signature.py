"""Demo program for the Network Bandwidth Calculator Database (network-bandwidth-calculator-signature).
Run: python3 demo-network-bandwidth-calculator-signature.py
The calculator computes from the numbers given.
"""
# network-bandwidth-calculator-signature record 1: What A Network Bandwidth Calculator Is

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
    bw = inp.get("bandwidth_mbps")
    size = inp.get("file_size_mb")
    ov = inp.get("overhead_percent")
    if not _is_num(bw) or bw <= 0:
        return {"error": "The bandwidth must be a number larger than zero."}
    if not _is_num(size) or size < 0:
        return {"error": "The file size must be a number zero or larger."}
    if not _is_num(ov) or ov < 0 or ov >= 100:
        return {"error": "The overhead must be a number from zero up to but not including one hundred."}
    eff = bw * (1.0 - ov / 100.0)
    mbits = size * 8.0
    t = mbits / eff
    return {"bandwidth_mbps": bw, "file_size_mb": size, "overhead_percent": ov,
            "effective_mbps": _r5(eff),
            "file_size_megabits": _r5(mbits),
            "transfer_time_s": _r5(t),
            "transfer_time_min": _r5(t / 60.0),
            "throughput_mb_per_s": _r5(eff / 8.0)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A file of " + _fmt(res["file_size_mb"]) + " megabytes over a link of " +
            _fmt(res["bandwidth_mbps"]) + " megabits a second with " +
            _fmt(res["overhead_percent"]) + " percent overhead gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The transfer time is the file size in megabits over the effective "
            "bandwidth: " + _fmt(res["file_size_megabits"]) + " over " +
            _fmt(res["effective_mbps"]) + ", is " + _fmt(res["transfer_time_s"]) +
            " seconds.")

def reject_line(inp, res):
    return (f"A file of {_fmt(inp.get('file_size_mb'))} megabytes over a link of "
            f"{_fmt(inp.get('bandwidth_mbps'))} megabits a second with "
            f"{_fmt(inp.get('overhead_percent'))} percent overhead is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A link of " + _fmt(inp["bandwidth_mbps"]) + " megabits a second with " +
            _fmt(inp["overhead_percent"]) + " percent overhead has an effective bandwidth of " +
            _fmt(res["effective_mbps"]) + " megabits a second.",
            "A file of " + _fmt(inp["file_size_mb"]) + " megabytes holds " +
            _fmt(res["file_size_megabits"]) + " megabits.",
            "The transfer time is " + _fmt(res["file_size_megabits"]) + " over " +
            _fmt(res["effective_mbps"]) + ", which is " + _fmt(res["transfer_time_s"]) + " seconds."]

def alt_line(inp, res):
    return ("The transfer time times the effective bandwidth is " +
            _fmt(res["transfer_time_s"] * res["effective_mbps"]) +
            " megabits, the same file size.")

def alt_agrees(inp, res):
    return abs(res["transfer_time_s"] * res["effective_mbps"] - res["file_size_megabits"]) <= 0.001 * max(1.0, res["file_size_megabits"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"effective bandwidth {_fmt(res['effective_mbps'])} Mbps",
            f"file size {_fmt(res['file_size_megabits'])} megabits",
            f"transfer time {_fmt(res['transfer_time_s'])} s",
            f"transfer time {_fmt(res['transfer_time_min'])} min",
            f"throughput {_fmt(res['throughput_mb_per_s'])} MB per s"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        bw = rng.choice([10, 25, 50, 100, 1000])
        size = rng.uniform(10.0, 5000.0)
        ov = rng.uniform(0.0, 20.0)
        eff = bw * (1.0 - ov / 100.0)
        if size * 8.0 / eff > 60.0:
            over += 1
    return f"100 seeded transfers: {over} over a minute and {100 - over} at or under it."

inputs = {'bandwidth_mbps': 100, 'file_size_mb': 500, 'overhead_percent': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

