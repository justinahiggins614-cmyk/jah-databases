"""Demo program for the Kalman Filter Calculator Database (kalman-filter-calculator-signature).
Run: python3 demo-kalman-filter-calculator-signature.py
The calculator computes from the numbers given.
"""
# kalman-filter-calculator-signature record 1: What A Kalman Filter Calculator Is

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
    state = inp.get("state")
    if not _is_whole(state) or state < 1 or state > 10000:
        return {"error": "The state must be a whole number from one to ten thousand."}
    measurement = inp.get("measurement")
    if not _is_whole(measurement) or measurement < 1 or measurement > 10000:
        return {"error": "The measurement must be a whole number from one to ten thousand."}
    prior_var = inp.get("prior_var")
    if not _is_num(prior_var) or prior_var < 0.1 or prior_var > 100:
        return {"error": "The prior variance must be a number from one tenth to one hundred."}
    meas_var = inp.get("meas_var")
    if not _is_num(meas_var) or meas_var < 0.1 or meas_var > 100:
        return {"error": "The measurement variance must be a number from one tenth to one hundred."}
    gain = _r5(prior_var / (prior_var + meas_var))
    updated = _r5(state + gain * (measurement - state))
    posterior = _r5((1 - gain) * prior_var)
    innovation = _r5(measurement - state)
    return {"state": int(state), "measurement": int(measurement), "prior_var": prior_var, "meas_var": meas_var, "gain": gain, "updated": updated, "posterior": posterior, "innovation": innovation}
def _inputs_phrase(inp):
    return f"a kalman filter calculator with state {_fmt(inp.get('state'))} units, measurement {_fmt(inp.get('measurement'))} units, prior variance {_fmt(inp.get('prior_var'))} variance and measurement variance {_fmt(inp.get('meas_var'))} variance"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The Kalman gain is the prior variance over the sum of the variances, which is {_fmt(res['gain'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The Kalman gain is the prior variance over the sum of the variances, which is {_fmt(res['gain'])}.", f"The updated state is the state plus the gain times the innovation, which is {_fmt(res['updated'])}.", f"The posterior variance is one minus the gain times the prior variance, which is {_fmt(res['posterior'])}."]
def alt_line(inp, res):
    return f"Check the updated state the other way: the state plus the gain times the innovation, which is {_fmt(_r5(res['state'] + res['gain'] * (res['measurement'] - res['state'])))}."
def alt_agrees(inp, res):
    return abs(res['updated'] - (_r5(res['state'] + res['gain'] * (res['measurement'] - res['state'])))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"Kalman gain {_fmt(res['gain'])}", f"updated state {_fmt(res['updated'])}", f"posterior variance {_fmt(res['posterior'])}", f"innovation {_fmt(res['innovation'])}"]
def seeded_hundred():
    rng = random.Random(1364)
    over = 0
    for _ in range(100):
        state = rng.randrange(1, 10001)
        measurement = rng.randrange(1, 10001)
        prior_var = rng.randrange(10, 10001) / 100
        meas_var = rng.randrange(10, 10001) / 100
        s = calc_compute({'state': state, 'measurement': measurement, 'prior_var': prior_var, 'meas_var': meas_var})
        if s['gain'] > 0.5:
            over += 1
    return f'100 seeded kalman filter calculators: {over} with Kalman gain over one half and {100 - over} at or under it.'

inputs = {'state': 100, 'measurement': 110, 'prior_var': 9, 'meas_var': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

