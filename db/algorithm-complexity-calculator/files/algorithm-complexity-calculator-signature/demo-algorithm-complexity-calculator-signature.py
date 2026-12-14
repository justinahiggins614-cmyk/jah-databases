"""Demo program for the Algorithm Complexity Calculator Database (algorithm-complexity-calculator-signature).
Run: python3 demo-algorithm-complexity-calculator-signature.py
The calculator computes from the numbers given.
"""
# algorithm-complexity-calculator-signature record 1: What An Algorithm Complexity Calculator Is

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
    k = inp.get("constant_k")
    if not _is_whole(n) or n < 2:
        return {"error": "The size must be a whole number of two or larger."}
    if not _is_num(k) or k < 0:
        return {"error": "The constant must be a number zero or larger."}
    lg = math.log2(n)
    return {"n": n, "constant_k": k,
            "log_ops": _r5(k * lg),
            "linear_ops": _r5(k * n),
            "n_log_n_ops": _r5(k * n * lg),
            "quadratic_ops": _r5(k * n * n),
            "cubic_ops": _r5(k * n * n * n),
            "quadratic_time_s": _r5(k * n * n / 1000000000.0)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("An algorithm of size " + _fmt(res["n"]) + " with constant " +
            _fmt(res["constant_k"]) + " gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The quadratic count is the constant times the size squared: " +
            _fmt(res["constant_k"]) + " times " + _fmt(res["n"]) + " times " +
            _fmt(res["n"]) + ", is " + _fmt(res["quadratic_ops"]) + " operations.")

def reject_line(inp, res):
    return (f"An algorithm of size {_fmt(inp.get('n'))} with constant "
            f"{_fmt(inp.get('constant_k'))} is rejected: {res['error']}")

def step_lines(inp, res):
    return ["The size " + _fmt(inp["n"]) + " has a base-two logarithm of " +
            _fmt(res["log_ops"]) + " when the constant is " + _fmt(inp["constant_k"]) + ".",
            "The linear count is " + _fmt(res["linear_ops"]) + " and the size-times-log count is " +
            _fmt(res["n_log_n_ops"]) + ".",
            "The quadratic count is " + _fmt(res["quadratic_ops"]) + ", which takes " +
            _fmt(res["quadratic_time_s"]) + " seconds at one billion operations a second."]

def alt_line(inp, res):
    if res["quadratic_ops"] == 0:
        return "The constant is zero, so each count is zero."
    return ("The cubic count over the quadratic count is " +
            _fmt(res["cubic_ops"] / res["quadratic_ops"]) +
            ", the same size.")

def alt_agrees(inp, res):
    if res["quadratic_ops"] == 0:
        return res["cubic_ops"] == 0
    return abs(res["cubic_ops"] / res["quadratic_ops"] - res["n"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"log count {_fmt(res['log_ops'])}",
            f"linear count {_fmt(res['linear_ops'])}",
            f"n log n count {_fmt(res['n_log_n_ops'])}",
            f"quadratic count {_fmt(res['quadratic_ops'])}",
            f"cubic count {_fmt(res['cubic_ops'])}",
            f"quadratic time {_fmt(res['quadratic_time_s'])} s"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.choice([10, 50, 100, 500, 1000])
        k = rng.uniform(0.5, 2.0)
        if k * n * n > 1000000.0:
            over += 1
    return f"100 seeded algorithms: {over} with a quadratic count over 1000000 and {100 - over} at or under it."

inputs = {'n': 1000, 'constant_k': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

