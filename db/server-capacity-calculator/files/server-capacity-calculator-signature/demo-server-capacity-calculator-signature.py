"""Demo program for the Server Capacity Calculator Database (server-capacity-calculator-signature).
Run: python3 demo-server-capacity-calculator-signature.py
The calculator computes from the numbers given.
"""
# server-capacity-calculator-signature record 1: What A Server Capacity Calculator Is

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

def _snap(v):
    # Snap a value within 1e-9 relative of a whole number to that whole
    # number (one-ulp log divergence between Python and Node, e.g. an
    # entropy of exactly one bit, must not straddle a rounding boundary).
    r = round(float(v))
    if abs(float(v) - r) <= 1e-9 * max(1.0, abs(r)):
        return float(r)
    return float(v)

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

def segments(res):
    out = []
    for label, key, unit in SEGMENTS:
        s = label + " " + _fmt(res[key])
        if unit:
            s += " " + unit
        out.append(s)
    return out

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return _describe(inp) + ", gives " + ", ".join(segments(res)) + "."

def reject_line(inp, res):
    return _describe(inp) + ", is rejected: " + res["error"]

def focus_value(res, key):
    return _fmt(res.get(key))

def _seeded100(make_inputs, check, label, over_phrase, under_phrase):
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = make_inputs(rng)
        res = calc_compute(inp)
        if "error" not in res and check(inp, res):
            over += 1
    return f"100 seeded {label}: {over} {over_phrase} and {100 - over} {under_phrase}."


SEGMENTS = [("cpu utilisation", "cpu_utilization_pct", "percent"),
            ("memory used", "memory_used_gb", "GB"),
            ("maximum requests", "max_requests_per_sec", "per second")]

def _describe(inp):
    return ("A server taking " + _fmt(inp.get("requests_per_sec")) + " requests per second at " +
            _fmt(inp.get("cpu_ms_per_request")) + " milliseconds of CPU per request and " +
            _fmt(inp.get("memory_mb_per_request")) + " megabytes of memory per request, on " +
            _fmt(inp.get("cpu_cores")) + " cores with " + _fmt(inp.get("memory_gb")) +
            " gigabytes of memory")

def calc_compute(inp):
    rps = inp.get("requests_per_sec")
    cpu = inp.get("cpu_ms_per_request")
    mem = inp.get("memory_mb_per_request")
    cores = inp.get("cpu_cores")
    memgb = inp.get("memory_gb")
    if not _is_num(rps) or rps < 0:
        return {"error": "The requests per second must be a number zero or larger."}
    if not _is_num(cpu) or cpu <= 0:
        return {"error": "The CPU per request must be a number larger than zero."}
    if not _is_num(mem) or mem < 0:
        return {"error": "The memory per request must be a number zero or larger."}
    if not _is_whole(cores) or cores < 1:
        return {"error": "The core count must be a whole number of one or more."}
    if not _is_num(memgb) or memgb <= 0:
        return {"error": "The memory must be a number larger than zero."}
    util = rps * cpu / 1000.0 / cores * 100.0
    used = rps * mem / 1024.0
    maxr = 0.8 * cores * 1000.0 / cpu
    return {"requests_per_sec": rps, "cpu_ms_per_request": cpu,
            "memory_mb_per_request": mem, "cpu_cores": cores,
            "memory_gb": memgb, "cpu_utilization_pct": _r5(util),
            "memory_used_gb": _r5(used), "max_requests_per_sec": _r5(maxr)}

def record_equation(inp, res):
    return ("The CPU utilisation is the requests per second times the CPU per request, over one thousand, over the cores, times one hundred: " +
            _fmt(res["requests_per_sec"]) + " times " + _fmt(res["cpu_ms_per_request"]) +
            ", over one thousand, over " + _fmt(res["cpu_cores"]) +
            ", times one hundred, is " + _fmt(res["cpu_utilization_pct"]) + " percent.")

def step_lines(inp, res):
    return ["A server taking 1000 requests per second at 5 milliseconds each needs 1000 times 5, which is 5000 milliseconds of CPU in a second.",
            "Over 8 cores that is 5000 over 1000 over 8, which is 0.625, times 100, which is 62.5 percent.",
            "The memory used is 1000 times 2, which is 2000 megabytes, over 1024, which is 1.95313 gigabytes.",
            "The maximum at eighty percent is 0.8 times 8 times 1000, over 5, which is 1280 requests per second."]

def alt_line(inp, res):
    return ("The maximum times the CPU per request, over one thousand, over the cores, is " +
            _fmt(res["max_requests_per_sec"] * res["cpu_ms_per_request"] / 1000.0 / res["cpu_cores"]) +
            ", which is eight tenths of the CPU.")

def alt_agrees(inp, res):
    return abs(res["max_requests_per_sec"] * res["cpu_ms_per_request"] / 1000.0 / res["cpu_cores"] - 0.8) <= 0.001

def seeded_hundred():
    return _seeded100(
        lambda rng: {"requests_per_sec": rng.choice([100, 500, 1000, 2000, 5000]),
                     "cpu_ms_per_request": rng.choice([1, 2, 5, 10]),
                     "memory_mb_per_request": rng.choice([0.5, 1, 2, 4]),
                     "cpu_cores": rng.choice([2, 4, 8, 16]),
                     "memory_gb": rng.choice([16, 32, 64, 128])},
        lambda inp, res: res["cpu_utilization_pct"] > 50,
        "servers", "with a CPU utilisation over fifty percent", "at or under it")

inputs = {'requests_per_sec': 1000, 'cpu_ms_per_request': 5, 'memory_mb_per_request': 2, 'cpu_cores': 8, 'memory_gb': 32}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

