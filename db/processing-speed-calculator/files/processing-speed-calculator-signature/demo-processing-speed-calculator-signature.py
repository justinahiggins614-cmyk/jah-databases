"""Demo program for the Processing Speed Calculator Database (processing-speed-calculator-signature).
Run: python3 demo-processing-speed-calculator-signature.py
The calculator computes from the numbers given.
"""
# processing-speed-calculator-signature record 1: What A Processing Speed Calculator Is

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
    clock = inp.get("clock_ghz")
    cores = inp.get("cores")
    ipc = inp.get("ipc")
    inst = inp.get("instructions_billions")
    if not _is_num(clock) or clock <= 0:
        return {"error": "The clock rate must be a number larger than zero."}
    if not _is_whole(cores) or cores <= 0:
        return {"error": "The core count must be a whole number larger than zero."}
    if not _is_num(ipc) or ipc <= 0:
        return {"error": "The instructions per cycle must be a number larger than zero."}
    if not _is_num(inst) or inst < 0:
        return {"error": "The instruction count must be a number zero or larger."}
    ips = clock * 1000000000.0 * cores * ipc
    return {"clock_ghz": clock, "cores": cores, "ipc": ipc,
            "instructions_billions": inst,
            "instructions_per_second": _r5(ips),
            "billions_per_second": _r5(clock * cores * ipc),
            "instructions_per_core_per_second": _r5(clock * 1000000000.0 * ipc),
            "time_s": _r5(inst * 1000000000.0 / ips)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A processor at " + _fmt(res["clock_ghz"]) + " gigahertz with " +
            _fmt(res["cores"]) + " cores and " + _fmt(res["ipc"]) +
            " instructions per cycle, running " +
            _fmt(res["instructions_billions"]) +
            " billion instructions, gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The instructions per second are the clock times one billion times "
            "the cores times the instructions per cycle: " +
            _fmt(res["clock_ghz"]) + " times one billion times " +
            _fmt(res["cores"]) + " times " + _fmt(res["ipc"]) + ", is " +
            _fmt(res["instructions_per_second"]) + " instructions per second.")

def reject_line(inp, res):
    return (f"A processor at {_fmt(inp.get('clock_ghz'))} gigahertz with "
            f"{_fmt(inp.get('cores'))} cores and {_fmt(inp.get('ipc'))} instructions "
            f"per cycle, running {_fmt(inp.get('instructions_billions'))} billion "
            f"instructions, is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A processor at " + _fmt(inp["clock_ghz"]) + " gigahertz with " +
            _fmt(inp["cores"]) + " cores and " + _fmt(inp["ipc"]) +
            " instructions per cycle runs " + _fmt(res["billions_per_second"]) +
            " billion instructions a second.",
            "One core runs " + _fmt(res["instructions_per_core_per_second"]) +
            " instructions a second.",
            _fmt(inp["instructions_billions"]) + " billion instructions at " +
            _fmt(res["billions_per_second"]) + " billion a second take " +
            _fmt(res["time_s"]) + " seconds."]

def alt_line(inp, res):
    return ("The time times the instructions per second is " +
            _fmt(res["time_s"] * res["instructions_per_second"]) +
            " instructions, the same count.")

def alt_agrees(inp, res):
    return abs(res["time_s"] * res["instructions_per_second"] - res["instructions_billions"] * 1000000000.0) <= 0.001 * max(1.0, res["instructions_billions"] * 1000000000.0)

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"instructions per second {_fmt(res['instructions_per_second'])}",
            f"billions per second {_fmt(res['billions_per_second'])}",
            f"per core per second {_fmt(res['instructions_per_core_per_second'])}",
            f"time {_fmt(res['time_s'])} s"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        clock = rng.uniform(1.0, 5.0)
        cores = rng.choice([1, 2, 4, 8, 16, 32])
        ipc = rng.choice([1, 2, 2, 4])
        if clock * cores * ipc > 50.0:
            over += 1
    return f"100 seeded processors: {over} over 50 billion instructions a second and {100 - over} at or under it."

inputs = {'clock_ghz': 3.5, 'cores': 8, 'ipc': 2, 'instructions_billions': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

