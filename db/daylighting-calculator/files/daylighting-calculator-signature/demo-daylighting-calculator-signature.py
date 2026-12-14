"""Demo program for the Daylighting Calculator Database (daylighting-calculator-signature).
Run: python3 demo-daylighting-calculator-signature.py
The calculator computes from the numbers given.
"""
# daylighting-calculator-signature record 1: What A Daylighting Calculator Is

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
    win = inp.get("window_area")
    floor = inp.get("floor_area")
    trans = inp.get("transmittance")
    lux = inp.get("outdoor_lux")
    if not _is_num(win) or win <= 0 or win > 10000:
        return {"error": "The window area must be a number greater than zero and no more than ten thousand."}
    if not _is_num(floor) or floor <= 0 or floor > 100000:
        return {"error": "The floor area must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(trans) or trans <= 0 or trans > 1:
        return {"error": "The transmittance must be a number greater than zero and no more than one."}
    if not _is_num(lux) or lux <= 0 or lux > 200000:
        return {"error": "The outdoor light must be a number greater than zero and no more than two hundred thousand."}
    ratio = _r5(win / floor)
    df = _r5(ratio * trans * 50)
    indoor = _r5(lux * df / 100)
    reqwin = _r5(floor * 0.02 / (trans * 0.5))
    return {"window_area": win, "floor_area": floor, "transmittance": trans,
            "outdoor_lux": lux, "window_floor_ratio": ratio, "daylight_factor_pct": df,
            "indoor_lux": indoor, "required_window_area": reqwin}
def _inputs_phrase(inp):
    return f"a window of {_fmt(inp.get('window_area'))} square feet in a floor of {_fmt(inp.get('floor_area'))} square feet, a transmittance of {_fmt(inp.get('transmittance'))}, and outdoor light of {_fmt(inp.get('outdoor_lux'))} lux" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The daylight factor is {_fmt(res['window_floor_ratio'])} times {_fmt(inp.get('transmittance'))} times fifty, which is {_fmt(res['daylight_factor_pct'])} percent." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The window to floor ratio is {_fmt(inp.get('window_area'))} over {_fmt(inp.get('floor_area'))}, which is {_fmt(res['window_floor_ratio'])}." , f"The daylight factor is {_fmt(res['window_floor_ratio'])} times {_fmt(inp.get('transmittance'))} times fifty, which is {_fmt(res['daylight_factor_pct'])} percent." , f"The indoor light is {_fmt(inp.get('outdoor_lux'))} times {_fmt(res['daylight_factor_pct'])} over one hundred, which is {_fmt(res['indoor_lux'])}." ]
def alt_line(inp, res):
    return f"Check the indoor light the other way: the outdoor light times the daylight factor over one hundred is {_fmt(_r5(res['outdoor_lux'] * res['daylight_factor_pct'] / 100))}, which is the indoor light." 
def alt_agrees(inp, res):
    return abs(res["indoor_lux"] - res["outdoor_lux"] * res["daylight_factor_pct"] / 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"window to floor ratio {_fmt(res['window_floor_ratio'])}", f"daylight factor {_fmt(res['daylight_factor_pct'])}", f"indoor light {_fmt(res['indoor_lux'])}", f"required window area {_fmt(res['required_window_area'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        win = rng.randrange(10, 100001) / 10
        floor = rng.randrange(100, 1000001) / 10
        trans = rng.randrange(1, 101) / 100
        if win / floor * trans * 50 > 2:
            over += 1
    return f'100 seeded rooms: {over} with a daylight factor over two percent and {100 - over} at or under it.'

inputs = {'window_area': 200, 'floor_area': 1000, 'transmittance': 0.4, 'outdoor_lux': 10000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

