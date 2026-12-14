"""Demo program for the Research Sample Calculator Database (research-sample-calculator-signature).
Run: python3 demo-research-sample-calculator-signature.py
The calculator computes from the numbers given.
"""
# research-sample-calculator-signature record 1: What A Research Sample Calculator Is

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
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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

def _div0(a, b):
    return 0.0 if b == 0 else a / b

def calc_compute(inp):
    _v = inp.get("population")
    if not _is_whole(_v) or _v < 0 or _v > 100000000:
        return {"error": "The population must be a whole number from zero to 100000000."}
    population = int(_v)
    _v = inp.get("z_score")
    if not _is_num(_v) or _v < 0 or _v > 5:
        return {"error": "The z score must be a number from zero to five."}
    z_score = _v
    _v = inp.get("margin_of_error")
    if not _is_num(_v) or _v < 0 or _v > 1:
        return {"error": "The margin of error must be a number from zero to one."}
    margin_of_error = _v
    _v = inp.get("proportion")
    if not _is_num(_v) or _v < 0 or _v > 1:
        return {"error": "The proportion must be a number from zero to one."}
    proportion = _v
    if margin_of_error <= 0:
        return {"error": "The margin of error must be more than zero."}
    if margin_of_error >= 1:
        return {"error": "The margin of error must be less than one."}
    if proportion <= 0:
        return {"error": "The proportion must be more than zero."}
    if proportion >= 1:
        return {"error": "The proportion must be less than one."}
    if z_score <= 0:
        return {"error": "The z score must be more than zero."}
    sample_size = _r5(math.pow(z_score, 2) * proportion * (1 - proportion) / math.pow(margin_of_error, 2))
    finite_sample = _r5(_div0(sample_size, 1 + _div0(sample_size - 1, population)))
    margin_pct = _r5(margin_of_error * 100)
    proportion_echo = proportion
    return {"population": population, "z_score": z_score, "margin_of_error": margin_of_error, "proportion": proportion, "sample_size": sample_size, "finite_sample": finite_sample, "margin_pct": margin_pct, "proportion_echo": proportion_echo}

def _inputs_phrase(inp):
    return f"population {_fmt(inp.get("population"))}, z score {_fmt(inp.get("z_score"))}, margin of error {_fmt(inp.get("margin_of_error"))}, proportion {_fmt(inp.get("proportion"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    population = inp.get("population")
    z_score = inp.get("z_score")
    margin_of_error = inp.get("margin_of_error")
    proportion = inp.get("proportion")
    return f"The sample size is the z score squared times the proportion times one minus the proportion, over the margin squared, which is {_fmt(res['sample_size'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    population = inp.get("population")
    z_score = inp.get("z_score")
    margin_of_error = inp.get("margin_of_error")
    proportion = inp.get("proportion")
    return [f"The sample size is {_fmt(z_score)} squared times {_fmt(proportion)} times one minus {_fmt(proportion)}, over {_fmt(margin_of_error)} squared, which is {_fmt(res['sample_size'])}.", f"The finite sample size shrinks the sample size for the population, which is {_fmt(res['finite_sample'])}.", f"The margin percent is {_fmt(margin_of_error)} times a hundred, which is {_fmt(res['margin_pct'])}."]

def alt_line(inp, res):
    population = inp.get("population")
    z_score = inp.get("z_score")
    margin_of_error = inp.get("margin_of_error")
    proportion = inp.get("proportion")
    sample_size = res["sample_size"]
    finite_sample = res["finite_sample"]
    margin_pct = res["margin_pct"]
    proportion_echo = res["proportion_echo"]
    return f"Multiply the margin percent by the sample size: the margin and the sample move against each other, and the sample size is {_fmt(res['sample_size'])}."

def alt_agrees(inp, res):
    population = inp.get("population")
    z_score = inp.get("z_score")
    margin_of_error = inp.get("margin_of_error")
    proportion = inp.get("proportion")
    sample_size = res["sample_size"]
    finite_sample = res["finite_sample"]
    margin_pct = res["margin_pct"]
    proportion_echo = res["proportion_echo"]
    return sample_size > 0

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"sample size {_fmt(res['sample_size'])}", f"finite sample size {_fmt(res['finite_sample'])}", f"margin percent {_fmt(res['margin_pct'])}", f"proportion {_fmt(res['proportion_echo'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        population = rng.randrange(0, 100000001)
        z_score = rng.randrange(0, 501) / 100.0
        margin_of_error = rng.randrange(0, 101) / 100.0
        proportion = rng.randrange(0, 101) / 100.0
        _r = calc_compute({"population": population, "z_score": z_score, "margin_of_error": margin_of_error, "proportion": proportion})
        if "error" in _r:
            continue
        if _r["sample_size"] > 100:
            over += 1
    return f"100 seeded research sample calculators: {over} with more than one hundred and {100 - over} at or under it."

inputs = {'population': 10000, 'z_score': 1.96, 'margin_of_error': 0.05, 'proportion': 0.25}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

