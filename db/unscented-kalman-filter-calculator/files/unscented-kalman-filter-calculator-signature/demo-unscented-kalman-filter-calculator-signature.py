"""Demo program for the Unscented Kalman Filter Calculator Database (unscented-kalman-filter-calculator-signature).
Run: python3 demo-unscented-kalman-filter-calculator-signature.py
The calculator computes from the numbers given.
"""
# unscented-kalman-filter-calculator-signature record 1: What An Unscented Kalman Filter Calculator Is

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
    if not _is_whole(state) or state < 1 or state > 100:
        return {"error": "The state must be a whole number from one to one hundred."}
    spread = inp.get("spread")
    if not _is_num(spread) or spread < 0.1 or spread > 10:
        return {"error": "The spread must be a number from one tenth to ten."}
    prior_var = inp.get("prior_var")
    if not _is_num(prior_var) or prior_var < 0.1 or prior_var > 100:
        return {"error": "The prior variance must be a number from one tenth to one hundred."}
    sigma_plus = _r5(state + spread * math.sqrt(prior_var))
    sigma_minus = _r5(state - spread * math.sqrt(prior_var))
    predicted = _r5((sigma_plus * sigma_plus + sigma_minus * sigma_minus + state * state) / 3)
    spread_mean = _r5((sigma_plus + sigma_minus) / 2)
    return {"state": int(state), "spread": spread, "prior_var": prior_var, "sigma_plus": sigma_plus, "sigma_minus": sigma_minus, "predicted": predicted, "spread_mean": spread_mean}
def _inputs_phrase(inp):
    return f"a unscented kalman filter calculator with state {_fmt(inp.get('state'))} units, spread {_fmt(inp.get('spread'))} spread and prior variance {_fmt(inp.get('prior_var'))} variance"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The upper sigma point is the state plus the spread times the square root of the prior variance, which is {_fmt(res['sigma_plus'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The upper sigma point is the state plus the spread times the square root of the prior variance, which is {_fmt(res['sigma_plus'])}.", f"The lower sigma point is the state minus the spread times the square root of the prior variance, which is {_fmt(res['sigma_minus'])}.", f"The predicted measurement is the squares of the three points added and over three, which is {_fmt(res['predicted'])}."]
def alt_line(inp, res):
    return f"Check the sigma mean the other way: the upper sigma point plus the lower sigma point, over two, which is {_fmt(_r5((res['sigma_plus'] + res['sigma_minus']) / 2))}."
def alt_agrees(inp, res):
    return abs(res['spread_mean'] - (_r5((res['sigma_plus'] + res['sigma_minus']) / 2))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"upper sigma point {_fmt(res['sigma_plus'])}", f"lower sigma point {_fmt(res['sigma_minus'])}", f"predicted measurement {_fmt(res['predicted'])}", f"sigma mean {_fmt(res['spread_mean'])}"]
def seeded_hundred():
    rng = random.Random(1366)
    over = 0
    for _ in range(100):
        state = rng.randrange(1, 101)
        spread = rng.randrange(10, 1001) / 100
        prior_var = rng.randrange(10, 10001) / 100
        s = calc_compute({'state': state, 'spread': spread, 'prior_var': prior_var})
        if s['sigma_plus'] > 12:
            over += 1
    return f'100 seeded unscented kalman filter calculators: {over} with upper sigma point over twelve and {100 - over} at or under it.'

inputs = {'state': 10, 'spread': 2, 'prior_var': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

