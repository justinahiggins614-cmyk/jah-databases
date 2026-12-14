"""Demo program for the Big-O Calculator Database (big-o-calculator-signature).
Run: python3 demo-big-o-calculator-signature.py
The calculator computes from the numbers given.
"""
# big-o-calculator-signature record 1: What A Big-O Calculator Is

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
    n = inp.get("n")
    base = inp.get("base_time_ms")
    if not _is_whole(n) or n < 2:
        return {"error": "The size must be a whole number of two or larger."}
    if not _is_num(base) or base < 0:
        return {"error": "The base time must be a number zero or larger."}
    lg_n = math.log2(n)
    lg_2n = math.log2(2 * n)
    log_ratio = lg_2n / lg_n
    nlogn_ratio = (2 * n * lg_2n) / (n * lg_n)
    return {"n": n, "base_time_ms": base,
            "constant_time_ms": _r5(base),
            "log_time_ms": _r5(base * log_ratio),
            "linear_time_ms": _r5(2.0 * base),
            "n_log_n_time_ms": _r5(base * nlogn_ratio),
            "quadratic_time_ms": _r5(4.0 * base),
            "log_growth_ratio": _r5(log_ratio),
            "n_log_n_growth_ratio": _r5(nlogn_ratio)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A measured time of " + _fmt(res["base_time_ms"]) +
            " milliseconds at size " + _fmt(res["n"]) +
            " grows at twice the size to " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The quadratic time at twice the size is four times the base time: "
            "four times " + _fmt(res["base_time_ms"]) + ", is " +
            _fmt(res["quadratic_time_ms"]) + " milliseconds.")

def reject_line(inp, res):
    return (f"A measured time of {_fmt(inp.get('base_time_ms'))} milliseconds at "
            f"size {_fmt(inp.get('n'))} is rejected: {res['error']}")

def step_lines(inp, res):
    return ["At size " + _fmt(inp["n"]) + ", doubling the size doubles a linear time: " +
            _fmt(res["linear_time_ms"]) + " milliseconds.",
            "A quadratic time grows fourfold: " + _fmt(res["quadratic_time_ms"]) + " milliseconds.",
            "A logarithmic time grows only by the ratio " + _fmt(res["log_growth_ratio"]) +
            ", to " + _fmt(res["log_time_ms"]) + " milliseconds."]

def alt_line(inp, res):
    return ("The linear time halved is " + _fmt(res["linear_time_ms"] / 2.0) +
            " milliseconds, the same base time.")

def alt_agrees(inp, res):
    return abs(res["linear_time_ms"] / 2.0 - res["base_time_ms"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"constant {_fmt(res['constant_time_ms'])} ms",
            f"logarithmic {_fmt(res['log_time_ms'])} ms",
            f"linear {_fmt(res['linear_time_ms'])} ms",
            f"n log n {_fmt(res['n_log_n_time_ms'])} ms",
            f"quadratic {_fmt(res['quadratic_time_ms'])} ms"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.choice([100, 500, 1000, 5000])
        base = rng.uniform(1.0, 100.0)
        if 4.0 * base > 100.0:
            over += 1
    return f"100 seeded measurements: {over} with a quadratic time over 100 and {100 - over} at or under it."

inputs = {'n': 1000, 'base_time_ms': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

