"""Demo program for the Ship Hydrodynamics Calculator Database (ship-hydrodynamics-calculator-signature).
Run: python3 demo-ship-hydrodynamics-calculator-signature.py
The calculator computes from the numbers given.
"""
# ship-hydrodynamics-calculator-signature record 1: What A Ship Hydrodynamics Calculator Is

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
    v = inp.get("speed_m_s")
    disp = inp.get("displacement_t")
    L = inp.get("length_m")
    wave = inp.get("wave_height_m")
    if not _is_num(v) or v < 0 or v > 30:
        return {"error": "The speed must be a number from zero to thirty."}
    if not _is_num(disp) or disp < 1 or disp > 1000000:
        return {"error": "The displacement must be a number from one to one million."}
    if not _is_num(L) or L < 1 or L > 500:
        return {"error": "The length must be a number from one to five hundred."}
    if not _is_num(wave) or wave < 0 or wave > 20:
        return {"error": "The wave height must be a number from zero to twenty."}
    froude = _r5(v / math.sqrt(9.81 * L))
    added = _r5(wave * disp * 0.05)
    loss = _r5(min(50.0, wave * 2))
    eff = _r5(v * (1 - loss / 100))
    pf = _r5((v / eff) ** 3) if eff > 0 else 0.0
    return {"speed_m_s": v, "displacement_t": disp, "length_m": L, "wave_height_m": wave,
            "froude_number": froude, "added_resistance_kn": added, "speed_loss_pct": loss,
            "effective_speed": eff, "power_factor": pf}
def _inputs_phrase(inp):
    return f"a ship of {_fmt(inp.get('displacement_t'))} tonnes and {_fmt(inp.get('length_m'))} long at {_fmt(inp.get('speed_m_s'))} in waves of {_fmt(inp.get('wave_height_m'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The added resistance is the wave height times the displacement times five hundredths, which is {_fmt(res['added_resistance_kn'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The Froude number is {_fmt(inp.get('speed_m_s'))} over the root of nine and eighty-one hundredths times {_fmt(inp.get('length_m'))}, which is {_fmt(res['froude_number'])}." , f"The added resistance is {_fmt(inp.get('wave_height_m'))} times {_fmt(inp.get('displacement_t'))} times five hundredths, which is {_fmt(res['added_resistance_kn'])}." , f"The effective speed is {_fmt(inp.get('speed_m_s'))} times one minus {_fmt(res['speed_loss_pct'])} over one hundred, which is {_fmt(res['effective_speed'])}." ]
def alt_line(inp, res):
    return f"Check the power factor the other way: the speed over the effective speed cubed is {_fmt(_r5((inp.get('speed_m_s') / res['effective_speed']) ** 3)) if res['effective_speed'] > 0 else 0}, which is the power factor." 
def alt_agrees(inp, res):
    return abs(res["power_factor"] - (inp["speed_m_s"] / res["effective_speed"]) ** 3) <= 0.00001 if res["effective_speed"] > 0 else res["power_factor"] == 0
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"Froude number {_fmt(res['froude_number'])}", f"added resistance {_fmt(res['added_resistance_kn'])}", f"speed loss {_fmt(res['speed_loss_pct'])}", f"effective speed {_fmt(res['effective_speed'])}", f"power factor {_fmt(res['power_factor'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        w = rng.randrange(0, 201) / 10
        d = rng.randrange(1, 1000001)
        if w * d * 0.05 > 10000:
            over += 1
    return f'100 seeded ships: {over} with added resistance over ten thousand and {100 - over} at or under it.'

inputs = {'speed_m_s': 12, 'displacement_t': 50000, 'length_m': 200, 'wave_height_m': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

