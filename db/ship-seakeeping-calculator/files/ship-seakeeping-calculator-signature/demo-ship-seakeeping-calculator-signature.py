"""Demo program for the Ship Seakeeping Calculator Database (ship-seakeeping-calculator-signature).
Run: python3 demo-ship-seakeeping-calculator-signature.py
The calculator computes from the numbers given.
"""
# ship-seakeeping-calculator-signature record 1: What A Ship Seakeeping Calculator Is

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
    L = inp.get("length_m")
    H = inp.get("wave_height_m")
    T = inp.get("period_s")
    v = inp.get("speed_m_s")
    if not _is_num(L) or L < 1 or L > 500:
        return {"error": "The length must be a number from one to five hundred."}
    if not _is_num(H) or H < 0 or H > 20:
        return {"error": "The wave height must be a number from zero to twenty."}
    if not _is_num(T) or T < 1 or T > 30:
        return {"error": "The wave period must be a number from one to thirty."}
    if not _is_num(v) or v < 0 or v > 30:
        return {"error": "The speed must be a number from zero to thirty."}
    lam = _r5(9.81 * T * T / (2 * math.pi))
    enc = _r5(1 / (1 / T + v / lam))
    heave = _r5(H * 0.7)
    roll = _r5(H / L * 57.29578 * 2)
    pitch = _r5(H / L * 57.29578)
    return {"length_m": L, "wave_height_m": H, "period_s": T, "speed_m_s": v,
            "wavelength_m": lam, "encounter_period_s": enc, "heave_m": heave,
            "roll_deg": roll, "pitch_deg": pitch}
def _inputs_phrase(inp):
    return f"a ship {_fmt(inp.get('length_m'))} long in waves of {_fmt(inp.get('wave_height_m'))} with a period of {_fmt(inp.get('period_s'))} seconds at {_fmt(inp.get('speed_m_s'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The wavelength is nine and eighty-one hundredths times the period squared over two pi, which is {_fmt(res['wavelength_m'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The wavelength is nine and eighty-one hundredths times {_fmt(inp.get('period_s'))} squared over two pi, which is {_fmt(res['wavelength_m'])}." , f"The encounter period is one over one over {_fmt(inp.get('period_s'))} plus {_fmt(inp.get('speed_m_s'))} over {_fmt(res['wavelength_m'])}, which is {_fmt(res['encounter_period_s'])}." , f"The heave is {_fmt(inp.get('wave_height_m'))} times seven tenths, which is {_fmt(res['heave_m'])}." ]
def alt_line(inp, res):
    return f"Check the roll the other way: the wave height over the length times fifty-seven and twenty-nine thousand five hundred seventy-eight hundred thousandths times two is {_fmt(_r5(inp.get('wave_height_m') / inp.get('length_m') * 57.29578 * 2))}, which is the roll." 
def alt_agrees(inp, res):
    return abs(res["roll_deg"] - inp["wave_height_m"] / inp["length_m"] * 57.29578 * 2) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"wavelength {_fmt(res['wavelength_m'])}", f"encounter period {_fmt(res['encounter_period_s'])}", f"heave {_fmt(res['heave_m'])}", f"roll {_fmt(res['roll_deg'])}", f"pitch {_fmt(res['pitch_deg'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        T = rng.randrange(10, 301) / 10
        if 9.81 * T * T / (2 * math.pi) > 500:
            over += 1
    return f'100 seeded seas: {over} with a wavelength over five hundred and {100 - over} at or under it.'

inputs = {'length_m': 150, 'wave_height_m': 3, 'period_s': 8, 'speed_m_s': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

