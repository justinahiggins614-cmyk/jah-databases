"""Demo program for the Parallel Processing Calculator Database (parallel-processing-calculator-signature).
Run: python3 demo-parallel-processing-calculator-signature.py
The calculator computes from the numbers given.
"""
# parallel-processing-calculator-signature record 1: What A Parallel Processing Calculator Is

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


SEGMENTS = [("speedup", "speedup", "times"),
            ("parallel time", "parallel_time_s", "s"),
            ("efficiency", "efficiency_pct", "percent")]

def _describe(inp):
    return ("A job with a serial fraction of " + _fmt(inp.get("serial_fraction")) +
            " on " + _fmt(inp.get("processors")) + " processors, taking " +
            _fmt(inp.get("total_time_s")) + " seconds in all")

def calc_compute(inp):
    s = inp.get("serial_fraction")
    p = inp.get("processors")
    total = inp.get("total_time_s")
    if not _is_num(s) or s < 0 or s > 1:
        return {"error": "The serial fraction must be a number from zero to one."}
    if not _is_whole(p) or p < 1:
        return {"error": "The processor count must be a whole number of one or more."}
    if not _is_num(total) or total <= 0:
        return {"error": "The total time must be a number larger than zero."}
    denom = s + (1.0 - s) / p
    speed = 1.0 / denom
    par_time = total * denom
    eff = speed / p * 100.0
    return {"serial_fraction": s, "processors": p, "total_time_s": total,
            "speedup": _r5(speed), "parallel_time_s": _r5(par_time),
            "efficiency_pct": _r5(eff)}

def record_equation(inp, res):
    return ("The speedup is one over the serial fraction plus the parallel fraction over the processors: one over " +
            _fmt(res["serial_fraction"]) + " plus " + _fmt(1.0 - res["serial_fraction"]) +
            " over " + _fmt(res["processors"]) + ", is " + _fmt(res["speedup"]) + ".")

def step_lines(inp, res):
    return ["A job with a serial fraction of 0.1 has a parallel fraction of 0.9.",
            "Over 8 processors the parallel part is 0.9 over 8, which is 0.1125, so the sum is 0.1 plus 0.1125, which is 0.2125.",
            "The speedup is 1 over 0.2125, which is 4.70588, and the parallel time is 100 times 0.2125, which is 21.25 seconds.",
            "The efficiency is 4.70588 over 8, times 100, which is 58.82353 percent."]

def alt_line(inp, res):
    return ("The parallel time times the speedup is " +
            _fmt(res["parallel_time_s"] * res["speedup"]) +
            ", the same total time in seconds.")

def alt_agrees(inp, res):
    return abs(res["parallel_time_s"] * res["speedup"] - res["total_time_s"]) <= 0.01

def seeded_hundred():
    return _seeded100(
        lambda rng: {"serial_fraction": rng.choice([0, 0.05, 0.1, 0.2, 0.5]),
                     "processors": rng.choice([2, 4, 8, 16]),
                     "total_time_s": rng.choice([10, 50, 100, 200])},
        lambda inp, res: res["speedup"] > 2,
        "jobs", "with a speedup over two", "at or under it")

inputs = {'serial_fraction': 0.1, 'processors': 8, 'total_time_s': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

