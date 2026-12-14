"""Demo program for the Statistical Process Control Calculator Database (statistical-process-control-calculator-signature).
Run: python3 demo-statistical-process-control-calculator-signature.py
The calculator computes from the numbers given.
"""
# statistical-process-control-calculator-signature record 1: What A Statistical Process Control Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries. Non-finite
    # values raise honestly instead of flooring infinity.
    # NOTE: floor(x*100000+0.5) is NOT Math.round once x*100000 reaches
    # 2**52: the scaled value is then an exact integer, and adding 0.5
    # rounds it up by ties-to-even, so Python would overshoot JS by one
    # unit in the last place (caught by the wave-106 probe on a difficulty
    # of 2**55 hashes). Compare the fraction instead.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    m = float(v) * 100000
    fl = math.floor(m)
    r = (fl if (m - fl) < 0.5 else math.ceil(m)) / 100000
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    if isinstance(v, bool):
        return False
    if isinstance(v, int):
        return True
    if isinstance(v, float):
        return math.isfinite(v) and v == int(v)
    return False

def _is_str(v):
    return isinstance(v, str)

def _norm_text(v):
    return " ".join(str(v).strip().lower().split())

def _comb(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)

def _div_round(num, den):
    # Round num/den to the nearest integer, halves away from zero.
    q, r = divmod(abs(num), abs(den))
    if 2 * r >= abs(den):
        q += 1
    return q if (num >= 0) == (den >= 0) else -q

def calc_compute(inp):
    mean = inp.get("mean")
    sd = inp.get("stddev")
    n = inp.get("sample_size")
    if not _is_num(mean) or mean < -10000 or mean > 10000:
        return {"error": "The mean must be a number from minus ten thousand to ten thousand."}
    if not _is_num(sd) or sd < 0.01 or sd > 10000:
        return {"error": "The standard deviation must be a number from one hundredth to ten thousand."}
    if not _is_whole(n) or n < 1 or n > 10000:
        return {"error": "The sample size must be a whole number from one to ten thousand."}
    se = _r5(sd / math.sqrt(n))
    return {"mean": mean, "stddev": sd, "sample_size": int(n),
            "standard_error": se,
            "ucl": _r5(mean + 3 * se),
            "lcl": _r5(mean - 3 * se)}

def _inputs_phrase(inp):
    return (f"a mean of {_fmt(inp.get('mean'))} with a deviation of {_fmt(inp.get('stddev'))} "
            f"and a sample of {_fmt(inp.get('sample_size'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The standard error is the deviation {_fmt(inp.get('stddev'))} divided by the square root of "
            f"{_fmt(inp.get('sample_size'))}, which is {_fmt(res['standard_error'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The standard error is the deviation {_fmt(inp.get('stddev'))} divided by the square root of {_fmt(inp.get('sample_size'))}, which is {_fmt(res['standard_error'])}.",
            f"The upper control limit is {_fmt(inp.get('mean'))} plus three times {_fmt(res['standard_error'])}, which is {_fmt(res['ucl'])}.",
            f"The lower control limit is {_fmt(inp.get('mean'))} minus three times {_fmt(res['standard_error'])}, which is {_fmt(res['lcl'])}."]

def alt_line(inp, res):
    return ("Work the limits the other way, by adding the upper and lower limits, "
            "and the sum agrees with twice the mean.")

def alt_agrees(inp, res):
    return abs(res["ucl"] + res["lcl"] - 2 * float(inp.get("mean"))) < 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"upper control limit {_fmt(res['ucl'])}",
            f"lower control limit {_fmt(res['lcl'])}",
            f"standard error {_fmt(res['standard_error'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        mean = rng.randrange(0, 1000001) / 100
        sd = (1 + rng.randrange(1000000)) / 100
        n = rng.randrange(1, 10001)
        res = calc_compute({"mean": mean, "stddev": sd, "sample_size": n})
        if "error" not in res and res["ucl"] > 100:
            over += 1
    return f"100 seeded controls: {over} with an upper limit over one hundred and {100 - over} at or under it."

inputs = {'mean': 100, 'stddev': 5, 'sample_size': 25}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

