"""Demo program for the Wind Field Calculator Database (wind-field-calculator-signature).
Run: python3 demo-wind-field-calculator-signature.py
The calculator computes from the numbers given.
"""
# wind-field-calculator-signature record 1: What A Wind Field Calculator Is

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
    u = inp.get("u_component_ms")
    v = inp.get("v_component_ms")
    if not _is_num(u) or u < -200 or u > 200:
        return {"error": "The eastward wind must be a number from minus two hundred to two hundred."}
    if not _is_num(v) or v < -200 or v > 200:
        return {"error": "The northward wind must be a number from minus two hundred to two hundred."}
    speed = _r5(math.hypot(u, v))
    direction = _r5(math.degrees(math.atan2(v, u)) % 360)
    ke = _r5(0.5 * speed ** 2)
    gust = _r5(speed * 1.5)
    return {"u_component_ms": u, "v_component_ms": v,
            "wind_speed_ms": speed, "wind_direction_deg": direction,
            "kinetic_energy": ke, "gust_speed_ms": gust}
def _inputs_phrase(inp):
    return f"a wind pushing {_fmt(inp.get('u_component_ms'))} east and {_fmt(inp.get('v_component_ms'))} north" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The wind speed is the square root of {_fmt(inp.get('u_component_ms'))} squared plus {_fmt(inp.get('v_component_ms'))} squared, which is {_fmt(res['wind_speed_ms'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The wind speed is the square root of {_fmt(inp.get('u_component_ms'))} squared plus {_fmt(inp.get('v_component_ms'))} squared, which is {_fmt(res['wind_speed_ms'])}." , f"The wind direction is the angle whose tangent is {_fmt(inp.get('v_component_ms'))} over {_fmt(inp.get('u_component_ms'))}, which is {_fmt(res['wind_direction_deg'])}." , f"The kinetic energy is one half times {_fmt(res['wind_speed_ms'])} squared, which is {_fmt(res['kinetic_energy'])}." ]
def alt_line(inp, res):
    return f"Check the speed the other way: the wind speed squared is {_fmt(_r5(res['wind_speed_ms'] ** 2))}, near {_fmt(inp.get('u_component_ms'))} squared plus {_fmt(inp.get('v_component_ms'))} squared." 
def alt_agrees(inp, res):
    return abs(res["wind_speed_ms"] ** 2 - (res["u_component_ms"] ** 2 + res["v_component_ms"] ** 2)) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"wind speed {_fmt(res['wind_speed_ms'])}", f"wind direction {_fmt(res['wind_direction_deg'])}", f"kinetic energy {_fmt(res['kinetic_energy'])}", f"gust speed {_fmt(res['gust_speed_ms'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        u = rng.randrange(-20000, 20001) / 100
        v = rng.randrange(-20000, 20001) / 100
        if math.hypot(u, v) > 100:
            over += 1
    return f'100 seeded winds: {over} faster than one hundred and {100 - over} at or under it.'

inputs = {'u_component_ms': 3, 'v_component_ms': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

