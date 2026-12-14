"""Demo program for the Multisensor Tracking Calculator Database (multisensor-tracking-calculator-signature).
Run: python3 demo-multisensor-tracking-calculator-signature.py
The calculator computes from the numbers given.
"""
# multisensor-tracking-calculator-signature record 1: What A Multisensor Tracking Calculator Is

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
    sig = inp.get("sigma")
    q = inp.get("process_noise")
    dt = inp.get("time_step")
    if not _is_num(sig) or sig <= 0 or sig > 10:
        return {"error": "The measurement noise must be a number greater than zero and no more than ten."}
    if not _is_num(q) or q <= 0 or q > 10:
        return {"error": "The process noise must be a number greater than zero and no more than ten."}
    if not _is_num(dt) or dt <= 0 or dt > 10:
        return {"error": "The time step must be a number greater than zero and no more than ten."}
    pred = _r5(sig * sig + q * dt)
    gain = _r5(pred / (pred + sig * sig))
    upd = _r5((1 - gain) * pred)
    err = _r5(math.sqrt(upd))
    return {"sigma": sig, "process_noise": q, "time_step": dt,
            "predicted_variance": pred, "kalman_gain": gain,
            "updated_variance": upd, "tracking_error": err}
def _inputs_phrase(inp):
    return f"a tracker with measurement noise of {_fmt(inp.get('sigma'))}, process noise of {_fmt(inp.get('process_noise'))}, and a time step of {_fmt(inp.get('time_step'))} seconds" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The predicted variance is {_fmt(inp.get('sigma'))} squared plus {_fmt(inp.get('process_noise'))} times {_fmt(inp.get('time_step'))}, which is {_fmt(res['predicted_variance'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The predicted variance is {_fmt(inp.get('sigma'))} squared plus {_fmt(inp.get('process_noise'))} times {_fmt(inp.get('time_step'))}, which is {_fmt(res['predicted_variance'])}." , f"The gain is {_fmt(res['predicted_variance'])} over {_fmt(res['predicted_variance'])} plus the measurement variance, which is {_fmt(res['kalman_gain'])}." , f"The updated variance is one minus {_fmt(res['kalman_gain'])} times {_fmt(res['predicted_variance'])}, which is {_fmt(res['updated_variance'])}." ]
def alt_line(inp, res):
    return f"Check the tracking error the other way: the root of the updated variance is {_fmt(_r5(math.sqrt(res['updated_variance'])))}, which is the tracking error." 
def alt_agrees(inp, res):
    return abs(res["tracking_error"] - math.sqrt(res["updated_variance"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"predicted variance {_fmt(res['predicted_variance'])}", f"gain {_fmt(res['kalman_gain'])}", f"updated variance {_fmt(res['updated_variance'])}", f"tracking error {_fmt(res['tracking_error'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 1001) / 100
        q = rng.randrange(1, 1001) / 100
        if s * s + q > 5:
            over += 1
    return f'100 seeded trackers: {over} with a predicted variance over five and {100 - over} at or under it.'

inputs = {'sigma': 2, 'process_noise': 1, 'time_step': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

