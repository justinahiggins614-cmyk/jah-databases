"""Demo program for the Ocean Acoustics Calculator Database (ocean-acoustics-calculator-signature).
Run: python3 demo-ocean-acoustics-calculator-signature.py
The calculator computes from the numbers given.
"""
# ocean-acoustics-calculator-signature record 1: What A Ocean Acoustics Calculator Is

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
    t = inp.get("temperature_c")
    s = inp.get("salinity_ppt")
    d = inp.get("depth_m")
    if not _is_num(t) or t < -10 or t > 40:
        return {"error": "The temperature must be a number from minus ten to forty."}
    if not _is_num(s) or s < 0 or s > 100:
        return {"error": "The salinity must be a number from zero to one hundred."}
    if not _is_num(d) or d < 0 or d > 10000:
        return {"error": "The depth must be a number from zero to ten thousand."}
    tt = _r5(4.591 * t - 5.304e-2 * t ** 2 + 2.374e-4 * t ** 3)
    st = _r5(1.340 * (s - 35))
    dt = _r5(1.63e-2 * d + 1.675e-7 * d ** 2 - 1.025e-2 * t * (s - 35) - 7.139e-13 * t * d ** 3)
    c = _r5(1448.96 + tt + st + dt)
    return {"temperature_c": t, "salinity_ppt": s, "depth_m": d,
            "temperature_term": tt, "salinity_term": st,
            "depth_term": dt, "sound_speed_ms": c}
def _inputs_phrase(inp):
    return f"a sea at {_fmt(inp.get('temperature_c'))} degrees, salinity {_fmt(inp.get('salinity_ppt'))}, depth {_fmt(inp.get('depth_m'))} metres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The temperature term is four point five nine one times {_fmt(inp.get('temperature_c'))} minus zero point zero five three zero four times {_fmt(inp.get('temperature_c'))} squared plus zero point zero zero zero two three seven four times {_fmt(inp.get('temperature_c'))} cubed, which is {_fmt(res['temperature_term'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The temperature term is four point five nine one times {_fmt(inp.get('temperature_c'))} minus zero point zero five three zero four times {_fmt(inp.get('temperature_c'))} squared plus zero point zero zero zero two three seven four times {_fmt(inp.get('temperature_c'))} cubed, which is {_fmt(res['temperature_term'])}." , f"The salinity term is one point three four times {_fmt(inp.get('salinity_ppt'))} minus thirty-five, which is {_fmt(res['salinity_term'])}." , f"The sound speed is one thousand four hundred and forty-eight point nine six plus {_fmt(res['temperature_term'])} plus {_fmt(res['salinity_term'])} plus {_fmt(res['depth_term'])}, which is {_fmt(res['sound_speed_ms'])}." ]
def alt_line(inp, res):
    return f"Check the sound speed the other way: one thousand four hundred and forty-eight point nine six plus the three terms is {_fmt(_r5(1448.96 + res['temperature_term'] + res['salinity_term'] + res['depth_term']))}, which is the sound speed." 
def alt_agrees(inp, res):
    return abs(1448.96 + res["temperature_term"] + res["salinity_term"] + res["depth_term"] - res["sound_speed_ms"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"temperature term {_fmt(res['temperature_term'])}", f"salinity term {_fmt(res['salinity_term'])}", f"depth term {_fmt(res['depth_term'])}", f"sound speed {_fmt(res['sound_speed_ms'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = rng.randrange(-1000, 4001) / 100
        if 4.591 * t - 5.304e-2 * t ** 2 + 2.374e-4 * t ** 3 > 50:
            over += 1
    return f'100 seeded seas: {over} with a temperature term over fifty and {100 - over} at or under it.'

inputs = {'temperature_c': 20, 'salinity_ppt': 35, 'depth_m': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

