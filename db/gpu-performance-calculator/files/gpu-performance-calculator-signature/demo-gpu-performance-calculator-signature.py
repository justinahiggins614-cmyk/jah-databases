"""Demo program for the GPU Performance Calculator Database (gpu-performance-calculator-signature).
Run: python3 demo-gpu-performance-calculator-signature.py
The calculator computes from the numbers given.
"""
# gpu-performance-calculator-signature record 1: What A GPU Performance Calculator Is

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
    cores = inp.get("cores")
    clock = inp.get("clock_ghz")
    ops = inp.get("ops_per_cycle")
    bw = inp.get("memory_bandwidth_gb_s")
    data = inp.get("data_gb")
    if not _is_whole(cores) or cores <= 0:
        return {"error": "The core count must be a whole number larger than zero."}
    if not _is_num(clock) or clock <= 0:
        return {"error": "The clock rate must be a number larger than zero."}
    if not _is_num(ops) or ops <= 0:
        return {"error": "The operations per cycle must be a number larger than zero."}
    if not _is_num(bw) or bw <= 0:
        return {"error": "The memory bandwidth must be a number larger than zero."}
    if not _is_num(data) or data < 0:
        return {"error": "The data size must be a number zero or larger."}
    gflops = cores * clock * ops
    return {"cores": cores, "clock_ghz": clock, "ops_per_cycle": ops,
            "memory_bandwidth_gb_s": bw, "data_gb": data,
            "peak_gflops": _r5(gflops),
            "peak_tflops": _r5(gflops / 1000.0),
            "operations_per_second": _r5(gflops * 1000000000.0),
            "memory_transfer_time_s": _r5(data / bw)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A graphics processor with " + _fmt(res["cores"]) + " cores at " +
            _fmt(res["clock_ghz"]) + " gigahertz and " +
            _fmt(res["ops_per_cycle"]) + " operations per cycle, with a memory "
            "bandwidth of " + _fmt(res["memory_bandwidth_gb_s"]) +
            " gigabytes a second and " + _fmt(res["data_gb"]) +
            " gigabytes of data, gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The peak rate is the cores times the clock times the operations per "
            "cycle: " + _fmt(res["cores"]) + " times " + _fmt(res["clock_ghz"]) +
            " times " + _fmt(res["ops_per_cycle"]) + ", is " +
            _fmt(res["peak_gflops"]) + " gigaflops.")

def reject_line(inp, res):
    return (f"A graphics processor with {_fmt(inp.get('cores'))} cores at "
            f"{_fmt(inp.get('clock_ghz'))} gigahertz and "
            f"{_fmt(inp.get('ops_per_cycle'))} operations per cycle, with a memory "
            f"bandwidth of {_fmt(inp.get('memory_bandwidth_gb_s'))} gigabytes a "
            f"second and {_fmt(inp.get('data_gb'))} gigabytes of data, is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A graphics processor with " + _fmt(inp["cores"]) + " cores at " +
            _fmt(inp["clock_ghz"]) + " gigahertz and " + _fmt(inp["ops_per_cycle"]) +
            " operations per cycle gives " + _fmt(res["peak_gflops"]) + " gigaflops.",
            "Dividing by one thousand gives " + _fmt(res["peak_tflops"]) + " teraflops.",
            _fmt(inp["data_gb"]) + " gigabytes at " + _fmt(inp["memory_bandwidth_gb_s"]) +
            " gigabytes a second takes " + _fmt(res["memory_transfer_time_s"]) + " seconds."]

def alt_line(inp, res):
    return ("The transfer time times the bandwidth is " +
            _fmt(res["memory_transfer_time_s"] * res["memory_bandwidth_gb_s"]) +
            " gigabytes, the same data size.")

def alt_agrees(inp, res):
    return abs(res["memory_transfer_time_s"] * res["memory_bandwidth_gb_s"] - res["data_gb"]) <= 0.001 * max(1.0, res["data_gb"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"peak rate {_fmt(res['peak_gflops'])} GFLOPS",
            f"peak rate {_fmt(res['peak_tflops'])} TFLOPS",
            f"operations per second {_fmt(res['operations_per_second'])}",
            f"memory transfer time {_fmt(res['memory_transfer_time_s'])} s"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        cores = rng.choice([512, 1024, 2048, 3584, 4096, 8192])
        clock = rng.uniform(1.0, 3.0)
        ops = rng.choice([1, 2, 2, 4])
        if cores * clock * ops / 1000.0 > 10.0:
            over += 1
    return f"100 seeded graphics processors: {over} with a peak rate over 10 and {100 - over} at or under it."

inputs = {'cores': 3584, 'clock_ghz': 1.8, 'ops_per_cycle': 2, 'memory_bandwidth_gb_s': 448, 'data_gb': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

