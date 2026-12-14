"""Demo program for the Atomic Clock Stability Calculator Database (atomic-clock-stability-calculator-signature).
Run: python3 demo-atomic-clock-stability-calculator-signature.py
The calculator computes from the numbers given.
"""
# atomic-clock-stability-calculator-signature record 1: What An Atomic Clock Stability Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    tau = inp.get("tau")
    noi = inp.get("noise")
    drf = inp.get("drift")
    if not _is_num(tau) or tau < 0 or tau > 100000:
        return {"error": "The averaging time must be a number from zero to one hundred thousand."}
    if not _is_num(noi) or noi < 0 or noi > 1:
        return {"error": "The noise level must be a number from zero to one."}
    if not _is_num(drf) or drf < 0 or drf > 1:
        return {"error": "The drift per day must be a number from zero to one."}
    if tau == 0:
        return {"tau": tau, "noise": noi, "drift": drf,
                "allan": 0, "drift_ppm": 0, "daily": 0}
    allan = _r5(noi / math.sqrt(tau))
    drift_ppm = _r5(drf * tau / 86400 * 1000000)
    daily = _r5(noi / math.sqrt(86400))
    return {"tau": tau, "noise": noi, "drift": drf,
            "allan": allan, "drift_ppm": drift_ppm, "daily": daily}
def _inputs_phrase(inp):
    return f"an averaging time of {_fmt(inp.get('tau'))}, a noise level of {_fmt(inp.get('noise'))}, and a drift per day of {_fmt(inp.get('drift'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The allan deviation is the noise level over the root of the averaging time, which is {_fmt(res['allan'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The allan deviation is the noise level over the root of the averaging time, which is {_fmt(res['allan'])}." , f"The drift in parts per million is the drift per day times the averaging time over the seconds in a day times one million, which is {_fmt(res['drift_ppm'])}." , f"The daily stability is the noise level over the root of the seconds in a day, which is {_fmt(res['daily'])}." ]
def alt_line(inp, res):
    return f"Check the daily stability the other way: the noise level over the root of the seconds in a day is {_fmt(_r5(inp.get('noise') / math.sqrt(86400)))}, which is the daily stability." 
def alt_agrees(inp, res):
    return abs(res["daily"] - _r5(inp["noise"] / math.sqrt(86400))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"allan deviation {_fmt(res['allan'])}", f"drift in parts per million {_fmt(res['drift_ppm'])}", f"daily stability {_fmt(res['daily'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'tau': 100, 'noise': 0.01, 'drift': 0.0001}
    ref = calc_compute(tb)['allan']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'tau': round(rng.uniform(0, 100000), 2), 'noise': round(rng.uniform(0, 1), 2), 'drift': round(rng.uniform(0, 1), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['allan'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a allan deviation above the textbook set and {100 - over} give one at or below it.'

inputs = {'tau': 100, 'noise': 0.01, 'drift': 0.0001}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

