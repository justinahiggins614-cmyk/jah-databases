"""Demo program for the CPU Performance Calculator Database (cpu-performance-calculator-signature).
Run: python3 demo-cpu-performance-calculator-signature.py
The calculator computes from the numbers given.
"""
# cpu-performance-calculator-signature record 1: What A CPU Performance Calculator Is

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
    f = inp.get("clock_ghz")
    c = inp.get("cores")
    i = inp.get("ipc")
    n = inp.get("instructions_billions")
    p = inp.get("parallel_fraction")
    if not _is_num(f) or f <= 0 or f > 10:
        return {"error": "The clock must be a number larger than zero."}
    if not _is_whole(c) or c < 1 or c > 256:
        return {"error": "The core count must be a whole number from one to two hundred and fifty-six."}
    if not _is_num(i) or i <= 0 or i > 10:
        return {"error": "The instructions per cycle must be a number larger than zero."}
    if not _is_num(n) or n < 0 or n > 1000000:
        return {"error": "The workload must be a number from zero upward, within the stated limit."}
    if not _is_num(p) or p < 0 or p > 1:
        return {"error": "The parallel share must be a number from zero to one."}
    peak = f * c * i
    secs = n / peak
    speedup = 1.0 / ((1.0 - p) + p / c)
    return {"clock_ghz": f, "cores": int(c), "ipc": i,
            "instructions_billions": n, "parallel_fraction": p,
            "peak_gips": _r5(peak), "time_seconds": _r5(secs),
            "amdahl_speedup": _r5(speedup),
            "efficiency_pct": _r5(speedup / c * 100.0),
            "effective_gips": _r5(f * i * speedup)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("At " + _fmt(res["clock_ghz"]) + " gigahertz, " +
            _fmt(res["cores"]) + " cores, and " + _fmt(res["ipc"]) +
            " instructions per cycle, the peak is " + _fmt(res["peak_gips"]) +
            " billion instructions a second; " +
            _fmt(res["instructions_billions"]) +
            " billion instructions take " + _fmt(res["time_seconds"]) +
            " seconds, and with " + _fmt(res["parallel_fraction"]) +
            " parallel the speedup is " + _fmt(res["amdahl_speedup"]) +
            ", an efficiency of " + _fmt(res["efficiency_pct"]) +
            " percent, for an effective " + _fmt(res["effective_gips"]) +
            " billion instructions a second.")

def record_equation(inp, res):
    return (_fmt(res["clock_ghz"]) + " gigahertz times " + _fmt(res["cores"]) +
            " cores times " + _fmt(res["ipc"]) +
            " instructions per cycle is " + _fmt(res["peak_gips"]) +
            " billion instructions a second.")

def reject_line(inp, res):
    return (f"{_fmt(inp.get('clock_ghz'))} gigahertz, {_fmt(inp.get('cores'))} cores, {_fmt(inp.get('ipc'))} instructions per cycle, {_fmt(inp.get('instructions_billions'))} billion instructions, {_fmt(inp.get('parallel_fraction'))} parallel, is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Three gigahertz is three billion cycles a second, and two instructions per cycle is six billion instructions a second per core.",
            "Four cores at six billion each is twenty-four billion instructions a second at peak.",
            "One hundred billion instructions over twenty-four billion a second is four point one six six six seven seconds.",
            "With nine tenths parallel, the speedup is one over nought point one plus nought point nine over four, which is three point nought seven six nine two, and the effective rate is three times two times that, which is eighteen point four six one five four."]

def alt_line(inp, res):
    return ("The peak over the cores is " +
            _fmt(res["peak_gips"] / res["cores"]) +
            " billion instructions a second per core, the same single-core rate.")

def alt_agrees(inp, res):
    return abs(res["peak_gips"] / res["cores"] - res["clock_ghz"] * res["ipc"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"peak {_fmt(res['peak_gips'])} GIPS",
            f"time {_fmt(res['time_seconds'])} seconds",
            f"speedup {_fmt(res['amdahl_speedup'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.uniform(1.0, 5.0)
        c = rng.choice([2, 4, 8, 16])
        i = rng.uniform(1.0, 4.0)
        if f * c * i > 50.0:
            over += 1
    return f"100 seeded processors: {over} peak over fifty billion instructions a second and {100 - over} stay at or under it."

inputs = {'clock_ghz': 3, 'cores': 4, 'ipc': 2, 'instructions_billions': 100, 'parallel_fraction': 0.9}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

