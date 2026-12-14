"""Demo program for the Photon Counting Calculator Database (photon-counting-calculator-signature).
Run: python3 demo-photon-counting-calculator-signature.py
The calculator computes from the numbers given.
"""
# photon-counting-calculator-signature record 1: What A Photon Counting Calculator Is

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
    rt = inp.get("rate")
    tm = inp.get("time")
    dt = inp.get("deadtime")
    if not _is_num(rt) or rt < 0 or rt > 10000:
        return {"error": "The count rate must be a number from zero to ten thousand."}
    if not _is_num(tm) or tm < 0 or tm > 3600:
        return {"error": "The time must be a number from zero to three thousand six hundred."}
    if not _is_num(dt) or dt < 0 or dt > 10:
        return {"error": "The dead time must be a number from zero to ten."}
    if rt == 0:
        return {"rate": rt, "time": tm, "deadtime": dt,
                "total": 0, "corrected": 0, "loss": 0}
    total = _r5(rt * tm)
    denom = 1 - rt * dt / 1000000
    corrected = _r5(rt / denom) if denom > 0 else 0
    loss = _r5((corrected - rt) / corrected * 100) if corrected > 0 else 0
    return {"rate": rt, "time": tm, "deadtime": dt,
            "total": total, "corrected": corrected, "loss": loss}
def _inputs_phrase(inp):
    return f"a count rate of {_fmt(inp.get('rate'))}, a time of {_fmt(inp.get('time'))}, and a dead time of {_fmt(inp.get('deadtime'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total counts are the count rate times the time, which is {_fmt(res['total'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total counts are the count rate times the time, which is {_fmt(res['total'])}." , f"The corrected rate is the count rate over one less the rate times the dead time, which is {_fmt(res['corrected'])}." , f"The loss in percent is the corrected rate less the count rate over the corrected rate times one hundred, which is {_fmt(res['loss'])}." ]
def alt_line(inp, res):
    return f"Check the total counts the other way: the count rate times the time is {_fmt(_r5(inp.get('rate') * inp.get('time')))}, which is the total counts." 
def alt_agrees(inp, res):
    return abs(res["total"] - _r5(inp["rate"] * inp["time"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total counts {_fmt(res['total'])}", f"corrected rate {_fmt(res['corrected'])}", f"loss in percent {_fmt(res['loss'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'rate': 1000, 'time': 10, 'deadtime': 1}
    ref = calc_compute(tb)['total']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'rate': round(rng.uniform(0, 10000), 2), 'time': round(rng.uniform(0, 3600), 2), 'deadtime': round(rng.uniform(0, 10), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['total'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a total counts above the textbook set and {100 - over} give one at or below it.'

inputs = {'rate': 1000, 'time': 10, 'deadtime': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

