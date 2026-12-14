"""Demo program for the Underwater Acoustics Calculator Database (underwater-acoustics-calculator-signature).
Run: python3 demo-underwater-acoustics-calculator-signature.py
The calculator computes from the numbers given.
"""
# underwater-acoustics-calculator-signature record 1: What An Underwater Acoustics Calculator Is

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
    f = inp.get("frequency_hz")
    d = inp.get("distance_m")
    sl = inp.get("source_level_db")
    depth = inp.get("depth_m")
    if not _is_num(f) or f < 1 or f > 100000:
        return {"error": "The frequency must be a number from one to one hundred thousand."}
    if not _is_num(d) or d < 1 or d > 100000:
        return {"error": "The distance must be a number from one to one hundred thousand."}
    if not _is_num(sl) or sl < 1 or sl > 300:
        return {"error": "The source level must be a number from one to three hundred."}
    if not _is_num(depth) or depth < 0 or depth > 11000:
        return {"error": "The depth must be a number from zero to eleven thousand."}
    wl = _r5(1500 / f)
    spread = _r5(20 * math.log10(d))
    absorb = _r5(0.1 * (f / 1000) * (d / 1000))
    recv = _r5(sl - spread - absorb)
    return {"frequency_hz": f, "distance_m": d, "source_level_db": sl, "depth_m": depth,
            "wavelength_m": wl, "spreading_loss_db": spread, "absorption_db": absorb,
            "received_level_db": recv}
def _inputs_phrase(inp):
    return f"a sound of {_fmt(inp.get('frequency_hz'))} hertz at a level of {_fmt(inp.get('source_level_db'))}, heard {_fmt(inp.get('distance_m'))} away at a depth of {_fmt(inp.get('depth_m'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The wavelength is fifteen hundred over the frequency, which is {_fmt(res['wavelength_m'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The wavelength is fifteen hundred over {_fmt(inp.get('frequency_hz'))}, which is {_fmt(res['wavelength_m'])}." , f"The spreading loss is twenty times the log of {_fmt(inp.get('distance_m'))}, which is {_fmt(res['spreading_loss_db'])}." , f"The received level is {_fmt(inp.get('source_level_db'))} minus {_fmt(res['spreading_loss_db'])} minus {_fmt(res['absorption_db'])}, which is {_fmt(res['received_level_db'])}." ]
def alt_line(inp, res):
    return f"Check the absorption the other way: one tenth times {_fmt(inp.get('frequency_hz'))} over one thousand times {_fmt(inp.get('distance_m'))} over one thousand is {_fmt(_r5(0.1 * (inp.get('frequency_hz') / 1000) * (inp.get('distance_m') / 1000)))}, which is the absorption." 
def alt_agrees(inp, res):
    return abs(res["absorption_db"] - 0.1 * (inp["frequency_hz"] / 1000) * (inp["distance_m"] / 1000)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"wavelength {_fmt(res['wavelength_m'])}", f"spreading loss {_fmt(res['spreading_loss_db'])}", f"absorption {_fmt(res['absorption_db'])}", f"received level {_fmt(res['received_level_db'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(1, 100001)
        if 20 * math.log10(d) > 80:
            over += 1
    return f'100 seeded sounds: {over} with spreading loss over eighty and {100 - over} at or under it.'

inputs = {'frequency_hz': 10000, 'distance_m': 1000, 'source_level_db': 150, 'depth_m': 15}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

