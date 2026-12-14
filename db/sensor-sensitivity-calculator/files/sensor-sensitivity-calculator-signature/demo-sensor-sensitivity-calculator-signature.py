"""Demo program for the Sensor Sensitivity Calculator Database (sensor-sensitivity-calculator-signature).
Run: python3 demo-sensor-sensitivity-calculator-signature.py
The calculator computes from the numbers given.
"""
# sensor-sensitivity-calculator-signature record 1: What A Sensor Sensitivity Calculator Is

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
    sig = inp.get("signal_mv")
    noise = inp.get("noise_mv")
    chg = inp.get("input_change")
    if not _is_num(sig) or sig < 0 or sig > 1000:
        return {"error": "The signal must be a number from zero to one thousand."}
    if not _is_num(noise) or noise <= 0 or noise > 100:
        return {"error": "The noise must be a number greater than zero and no more than one hundred."}
    if not _is_num(chg) or chg <= 0 or chg > 100:
        return {"error": "The input change must be a number greater than zero and no more than one hundred."}
    sens = _r5(sig / chg)
    snr = _r5(sig / noise)
    nei = _r5(noise / sens) if sens > 0 else 0.0
    margin = _r5(sig - noise)
    return {"signal_mv": sig, "noise_mv": noise, "input_change": chg,
            "sensitivity": sens, "snr": snr,
            "noise_equivalent_input": nei, "margin": margin}
def _inputs_phrase(inp):
    return f"a sensor reading {_fmt(inp.get('signal_mv'))} millivolts against {_fmt(inp.get('noise_mv'))} millivolts of noise for an input change of {_fmt(inp.get('input_change'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The sensitivity is {_fmt(inp.get('signal_mv'))} over {_fmt(inp.get('input_change'))}, which is {_fmt(res['sensitivity'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The sensitivity is {_fmt(inp.get('signal_mv'))} over {_fmt(inp.get('input_change'))}, which is {_fmt(res['sensitivity'])}." , f"The signal to noise is {_fmt(inp.get('signal_mv'))} over {_fmt(inp.get('noise_mv'))}, which is {_fmt(res['snr'])}." , f"The margin is {_fmt(inp.get('signal_mv'))} minus {_fmt(inp.get('noise_mv'))}, which is {_fmt(res['margin'])}." ]
def alt_line(inp, res):
    return f"Check the signal to noise the other way: the sensitivity times the input change over the noise is {_fmt(_r5(res['sensitivity'] * res['input_change'] / res['noise_mv']))}, which is the signal to noise." 
def alt_agrees(inp, res):
    return abs(res["snr"] - res["sensitivity"] * res["input_change"] / res["noise_mv"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"sensitivity {_fmt(res['sensitivity'])}", f"signal to noise {_fmt(res['snr'])}", f"noise-equivalent input {_fmt(res['noise_equivalent_input'])}", f"margin {_fmt(res['margin'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(0, 100001) / 100
        n = rng.randrange(1, 10001) / 100
        if s / n > 10:
            over += 1
    return f'100 seeded sensors: {over} with a signal to noise over ten and {100 - over} at or under it.'

inputs = {'signal_mv': 50, 'noise_mv': 2, 'input_change': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

