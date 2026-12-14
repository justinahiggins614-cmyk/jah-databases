"""Demo program for the Ocean Wave Spectrum Calculator Database (ocean-wave-spectrum-calculator-signature).
Run: python3 demo-ocean-wave-spectrum-calculator-signature.py
The calculator computes from the numbers given.
"""
# ocean-wave-spectrum-calculator-signature record 1: What A Ocean Wave Spectrum Calculator Is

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
    u = inp.get("wind_speed_ms")
    fetch = inp.get("fetch_km")
    if not _is_num(u) or u <= 0 or u > 100:
        return {"error": "The wind speed must be a number greater than zero and no more than one hundred."}
    if not _is_num(fetch) or fetch <= 0 or fetch > 10000:
        return {"error": "The fetch must be a number greater than zero and no more than ten thousand."}
    hs = _r5(0.21 * u ** 2 / 9.81)
    tp = _r5(0.8 * u)
    wl = _r5(9.81 * tp ** 2 / (2 * math.pi))
    en = _r5(1025 * 9.81 * hs ** 2 / 16)
    return {"wind_speed_ms": u, "fetch_km": fetch,
            "significant_wave_height_m": hs, "peak_period_s": tp,
            "wavelength_m": wl, "wave_energy_j_m2": en}
def _inputs_phrase(inp):
    return f"a wind of {_fmt(inp.get('wind_speed_ms'))} metres per second blowing over {_fmt(inp.get('fetch_km'))} kilometres of sea" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The significant wave height is zero point two one times {_fmt(inp.get('wind_speed_ms'))} squared over nine point eight one, which is {_fmt(res['significant_wave_height_m'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The significant wave height is zero point two one times {_fmt(inp.get('wind_speed_ms'))} squared over nine point eight one, which is {_fmt(res['significant_wave_height_m'])}." , f"The peak period is zero point eight times {_fmt(inp.get('wind_speed_ms'))}, which is {_fmt(res['peak_period_s'])}." , f"The wavelength is nine point eight one times {_fmt(res['peak_period_s'])} squared over two times pi, which is {_fmt(res['wavelength_m'])}." ]
def alt_line(inp, res):
    return f"Check the period the other way: the peak period over zero point eight is {_fmt(_r5(res['peak_period_s'] / 0.8))}, which is the wind speed." 
def alt_agrees(inp, res):
    return abs(res["peak_period_s"] / 0.8 - res["wind_speed_ms"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"significant wave height {_fmt(res['significant_wave_height_m'])}", f"peak period {_fmt(res['peak_period_s'])}", f"wavelength {_fmt(res['wavelength_m'])}", f"wave energy {_fmt(res['wave_energy_j_m2'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        u = rng.randrange(1, 10001) / 100
        if 0.21 * u ** 2 / 9.81 > 5:
            over += 1
    return f'100 seeded seas: {over} with waves over five metres and {100 - over} at or under it.'

inputs = {'wind_speed_ms': 10, 'fetch_km': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

