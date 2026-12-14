"""Demo program for the Navigation Filter Calculator Database (navigation-filter-calculator-signature).
Run: python3 demo-navigation-filter-calculator-signature.py
The calculator computes from the numbers given.
"""
# navigation-filter-calculator-signature record 1: What A Navigation Filter Calculator Is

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

def calc_compute(inp):
    prior_m = inp.get("prior_m")
    if not _is_whole(prior_m) or prior_m < 1 or prior_m > 10000:
        return {"error": "The prior estimate must be a whole number from one to ten thousand."}
    measurement_m = inp.get("measurement_m")
    if not _is_whole(measurement_m) or measurement_m < 1 or measurement_m > 10000:
        return {"error": "The measurement must be a whole number from one to ten thousand."}
    prior_var = inp.get("prior_var")
    if not _is_num(prior_var) or prior_var < 0.1 or prior_var > 1000:
        return {"error": "The prior variance must be a number from one tenth to one thousand."}
    meas_var = inp.get("meas_var")
    if not _is_num(meas_var) or meas_var < 0.1 or meas_var > 1000:
        return {"error": "The measurement variance must be a number from one tenth to one thousand."}
    gain = _r5(prior_var / (prior_var + meas_var))
    estimate = _r5(prior_m + gain * (measurement_m - prior_m))
    posterior_var = _r5((1 - gain) * prior_var)
    residual = _r5(measurement_m - prior_m)
    return {"prior_m": int(prior_m), "measurement_m": int(measurement_m), "prior_var": prior_var, "meas_var": meas_var, "gain": gain, "estimate": estimate, "posterior_var": posterior_var, "residual": residual}
def _inputs_phrase(inp):
    return f"a navigation filter calculator with prior estimate {_fmt(inp.get('prior_m'))} metres, measurement {_fmt(inp.get('measurement_m'))} metres, prior variance {_fmt(inp.get('prior_var'))} variance and measurement variance {_fmt(inp.get('meas_var'))} variance"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The filter gain is the prior variance over the sum of the variances, which is {_fmt(res['gain'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The filter gain is the prior variance over the sum of the variances, which is {_fmt(res['gain'])}.", f"The filtered estimate is the prior estimate plus the gain times the residual, which is {_fmt(res['estimate'])}.", f"The posterior variance is one minus the gain times the prior variance, which is {_fmt(res['posterior_var'])}."]
def alt_line(inp, res):
    return f"Check the filtered estimate the other way: the prior estimate plus the gain times the residual, which is {_fmt(_r5(res['prior_m'] + res['gain'] * (res['measurement_m'] - res['prior_m'])))}."
def alt_agrees(inp, res):
    return abs(res['estimate'] - (_r5(res['prior_m'] + res['gain'] * (res['measurement_m'] - res['prior_m'])))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"filter gain {_fmt(res['gain'])}", f"filtered estimate {_fmt(res['estimate'])}", f"posterior variance {_fmt(res['posterior_var'])}", f"residual {_fmt(res['residual'])}"]
def seeded_hundred():
    rng = random.Random(1363)
    over = 0
    for _ in range(100):
        prior_m = rng.randrange(1, 10001)
        measurement_m = rng.randrange(1, 10001)
        prior_var = rng.randrange(10, 100001) / 100
        meas_var = rng.randrange(10, 100001) / 100
        s = calc_compute({'prior_m': prior_m, 'measurement_m': measurement_m, 'prior_var': prior_var, 'meas_var': meas_var})
        if s['gain'] > 0.25:
            over += 1
    return f'100 seeded navigation filter calculators: {over} with filter gain over one quarter and {100 - over} at or under it.'

inputs = {'prior_m': 100, 'measurement_m': 110, 'prior_var': 25, 'meas_var': 25}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

