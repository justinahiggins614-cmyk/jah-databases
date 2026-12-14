"""Demo program for the Predictive Control Calculator Database (predictive-control-calculator-signature).
Run: python3 demo-predictive-control-calculator-signature.py
The calculator computes from the numbers given.
"""
# predictive-control-calculator-signature record 1: What A Predictive Control Calculator Is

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
    horizon = inp.get("horizon")
    cur = inp.get("current_value")
    target = inp.get("target")
    rate = inp.get("rate")
    gain = inp.get("model_gain")
    if not _is_whole(horizon) or horizon < 1 or horizon > 100:
        return {"error": "The horizon must be a whole number from one to one hundred."}
    if not _is_num(cur) or cur < -1000 or cur > 1000:
        return {"error": "The current value must be a number from minus one thousand to one thousand."}
    if not _is_num(target) or target < -1000 or target > 1000:
        return {"error": "The target value must be a number from minus one thousand to one thousand."}
    if not _is_num(rate) or rate < -100 or rate > 100:
        return {"error": "The rate of change must be a number from minus one hundred to one hundred."}
    if not _is_num(gain) or gain <= 0 or gain > 100:
        return {"error": "The model gain must be a number greater than zero and no more than one hundred."}
    pred = _r5(cur + rate * horizon)
    err = _r5(target - pred)
    action = _r5(err / gain)
    final = _r5(pred + action * gain)
    return {"horizon": int(horizon), "current_value": cur, "target": target,
            "rate": rate, "model_gain": gain, "predicted": pred,
            "predicted_error": err, "control_action": action, "final_value": final}
def _inputs_phrase(inp):
    return f"a controller looking {_fmt(inp.get('horizon'))} steps ahead from {_fmt(inp.get('current_value'))} toward {_fmt(inp.get('target'))} at {_fmt(inp.get('rate'))} per step with a gain of {_fmt(inp.get('model_gain'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The predicted value is {_fmt(inp.get('current_value'))} plus {_fmt(inp.get('rate'))} times {_fmt(inp.get('horizon'))}, which is {_fmt(res['predicted'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The predicted value is {_fmt(inp.get('current_value'))} plus {_fmt(inp.get('rate'))} times {_fmt(inp.get('horizon'))}, which is {_fmt(res['predicted'])}." , f"The predicted error is {_fmt(inp.get('target'))} minus {_fmt(res['predicted'])}, which is {_fmt(res['predicted_error'])}." , f"The final value is {_fmt(res['predicted'])} plus the action times the gain, which is {_fmt(res['final_value'])}." ]
def alt_line(inp, res):
    return f"Check the final value the other way: the predicted value plus the action times the gain is {_fmt(_r5(res['predicted'] + res['control_action'] * res['model_gain']))}, near the target." 
def alt_agrees(inp, res):
    return abs(res["final_value"] - res["target"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"predicted value {_fmt(res['predicted'])}", f"predicted error {_fmt(res['predicted_error'])}", f"control action {_fmt(res['control_action'])}", f"final value {_fmt(res['final_value'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        h = rng.randrange(1, 21)
        cur = rng.randrange(-100, 101)
        rate = rng.randrange(-10, 11)
        if abs(cur + rate * h) > 50:
            over += 1
    return f'100 seeded controllers: {over} with a predicted value beyond fifty in size and {100 - over} within it.'

inputs = {'horizon': 10, 'current_value': 50, 'target': 100, 'rate': 2, 'model_gain': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

