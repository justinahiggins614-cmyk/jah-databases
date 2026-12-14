"""Demo program for the Radar Calculator Database (radar-calculator-signature).
Run: python3 demo-radar-calculator-signature.py
The calculator computes from the numbers given.
"""
# radar-calculator-signature record 1: What A Radar Calculator Is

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
    freq = inp.get("frequency_ghz")
    rng = inp.get("range_km")
    bw = inp.get("bandwidth_mhz")
    prf = inp.get("prf_khz")
    if not _is_num(freq) or freq <= 0 or freq > 100:
        return {"error": "The frequency must be a number greater than zero and no more than one hundred."}
    if not _is_num(rng) or rng < 0 or rng > 1000:
        return {"error": "The range must be a number from zero to one thousand."}
    if not _is_num(bw) or bw <= 0 or bw > 1000:
        return {"error": "The bandwidth must be a number greater than zero and no more than one thousand."}
    if not _is_num(prf) or prf <= 0 or prf > 100:
        return {"error": "The pulse repetition frequency must be a number greater than zero and no more than one hundred."}
    wavelength = _r5(0.299792458 / freq)
    delay = _r5(2 * rng * 1000 / 299792458 * 1000000)
    resolution = _r5(149.896229 / bw)
    unamb = _r5(149.896229 / prf)
    return {"frequency_ghz": freq, "range_km": rng, "bandwidth_mhz": bw,
            "prf_khz": prf, "wavelength_m": wavelength, "delay_us": delay,
            "range_resolution_m": resolution, "unambiguous_range_km": unamb}
def _inputs_phrase(inp):
    return f"{_fmt(inp.get('frequency_ghz'))} gigahertz at {_fmt(inp.get('range_km'))} kilometres with {_fmt(inp.get('bandwidth_mhz'))} megahertz of bandwidth and {_fmt(inp.get('prf_khz'))} kilohertz of pulse rate" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The wavelength is the speed of light over {_fmt(inp.get('frequency_ghz'))} gigahertz, which is {_fmt(res['wavelength_m'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The wavelength is the speed of light over {_fmt(inp.get('frequency_ghz'))} gigahertz, which is {_fmt(res['wavelength_m'])}." , f"The delay is twice {_fmt(inp.get('range_km'))} kilometres over the speed of light, which is {_fmt(res['delay_us'])}." , f"The range resolution follows the bandwidth, which is {_fmt(res['range_resolution_m'])}." ]
def alt_line(inp, res):
    return f"Work it back: twice the range over the speed of light is {_fmt(_r5(2 * res['range_km'] * 1000 / 299792458 * 1000000))} microseconds, the delay." 
def alt_agrees(inp, res):
    return res["delay_us"] == _r5(2 * res["range_km"] * 1000 / 299792458 * 1000000)
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"wavelength {_fmt(res['wavelength_m'])}", f"delay {_fmt(res['delay_us'])}", f"range resolution {_fmt(res['range_resolution_m'])}", f"unambiguous range {_fmt(res['unambiguous_range_km'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(0, 501)
        if 2 * r * 1000 / 299792458 * 1000000 > 1000:
            over += 1
    return f'100 seeded radar ranges: {over} with more than a thousand microseconds of delay and {100 - over} at or under it.'

inputs = {'frequency_ghz': 10, 'range_km': 150, 'bandwidth_mhz': 100, 'prf_khz': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

