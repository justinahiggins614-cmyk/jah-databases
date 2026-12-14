"""Demo program for the Streaming Bandwidth Calculator Database (streaming-bandwidth-calculator-signature).
Run: python3 demo-streaming-bandwidth-calculator-signature.py
The calculator computes from the numbers given.
"""
# streaming-bandwidth-calculator-signature record 1: What A Streaming Bandwidth Calculator Is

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
    v = inp.get("bitrate_mbps")
    if not _is_num(v) or v < 0.1 or v > 1000:
        return {"error": "The bitrate must be a number from one tenth to one thousand megabits per second."}
    bitrate_mbps = v
    v = inp.get("viewers")
    if not _is_whole(v) or v < 0 or v > 1000000:
        return {"error": "The viewers must be a whole number from zero to one million."}
    viewers = int(v)
    v = inp.get("hours")
    if not _is_num(v) or v < 0 or v > 720:
        return {"error": "The hours must be a number from zero to seven hundred and twenty."}
    hours = v
    v = inp.get("overhead_percent")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The overhead must be a number from zero to one hundred percent."}
    overhead_percent = v

    bandwidth_mbps = bitrate_mbps * viewers * (1.0 + overhead_percent / 100.0)
    data_per_viewer_gb = bitrate_mbps * hours * 3600.0 / 8.0 / 1000.0
    total_data_gb = data_per_viewer_gb * viewers
    total_data_tb = total_data_gb / 1000.0

    res = {"bitrate_mbps": bitrate_mbps, "viewers": viewers, "hours": hours, "overhead_percent": overhead_percent}
    res["bandwidth_mbps"] = _r5(bandwidth_mbps)
    res["data_per_viewer_gb"] = _r5(data_per_viewer_gb)
    res["total_data_gb"] = _r5(total_data_gb)
    res["total_data_tb"] = _r5(total_data_tb)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("bitrate " + _fmt(res["bitrate_mbps"]) + " megabits per second")
    parts.append("viewers " + _fmt(res["viewers"]) + " viewers")
    parts.append("hours " + _fmt(res["hours"]) + " hours")
    parts.append("overhead " + _fmt(res["overhead_percent"]) + " percent")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("bitrate " + _fmt(inp.get("bitrate_mbps")) + " megabits per second")
    parts.append("viewers " + _fmt(inp.get("viewers")) + " viewers")
    parts.append("hours " + _fmt(inp.get("hours")) + " hours")
    parts.append("overhead " + _fmt(inp.get("overhead_percent")) + " percent")
    return ", ".join(parts)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("With " + _inphrase(res) + ", the calculator gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("Working those inputs through the rule in the math proof gives " +
            ", ".join(segments(res)) + ".")

def reject_line(inp, res):
    return ("With " + _inphrase_inp(inp) + ", the input is rejected: " + res["error"])

def step_lines(inp, res):
    return ["First, take the inputs as given and check each one against its allowed range.",
            "Next, work the inputs through the rule in the math proof, one step at a time.",
            "The first answer is " + segments(res)[0] + ".",
            "The remaining answers follow the same rule: " + ", ".join(segments(res)[1:]) + "."]

def alt_line(inp, res):
    return ("Running the same inputs through the calculator a second time gives " +
            segments(res)[0] + ", the same first answer.")

def alt_agrees(inp, res):
    return calc_compute(inp) == res

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"bandwidth needed {_fmt(res['bandwidth_mbps'])} megabits per second", f"data per viewer {_fmt(res['data_per_viewer_gb'])} gigabytes", f"total data {_fmt(res['total_data_gb'])} gigabytes", f"total data {_fmt(res['total_data_tb'])} terabytes"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["bandwidth_mbps"] > 100:
            over += 1
    return f"100 seeded streaming bandwidth totals: {over} with bandwidth needed over 100 and {100 - over} at or under it."

TABLES = {'bitrate_mbps': [1, 5, 10, 25], 'viewers': [0, 100, 1000, 10000], 'hours': [0, 1, 2, 10], 'overhead_percent': [0, 5, 10, 20]}

inputs = {'bitrate_mbps': 5, 'viewers': 1000, 'hours': 2, 'overhead_percent': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

