"""Demo program for the Satellite Communications Calculator Database (satellite-communications-calculator-signature).
Run: python3 demo-satellite-communications-calculator-signature.py
The calculator computes from the numbers given.
"""
# satellite-communications-calculator-signature record 1: What A Satellite Communications Calculator Is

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
    alt = inp.get("altitude_km")
    freq = inp.get("frequency_ghz")
    bw = inp.get("bandwidth_mhz")
    snr = inp.get("snr_db")
    rain = inp.get("rain_fade_db")
    if not _is_num(alt) or alt <= 0 or alt > 40000:
        return {"error": "The altitude must be a number greater than zero and no more than forty thousand."}
    if not _is_num(freq) or freq <= 0 or freq > 100:
        return {"error": "The frequency must be a number greater than zero and no more than one hundred."}
    if not _is_num(bw) or bw <= 0 or bw > 1000:
        return {"error": "The bandwidth must be a number greater than zero and no more than one thousand."}
    if not _is_num(snr) or snr < -50 or snr > 50:
        return {"error": "The signal to noise must be a number from minus fifty to fifty."}
    if not _is_num(rain) or rain < 0 or rain > 50:
        return {"error": "The rain fade must be a number from zero to fifty."}
    delay = _r5(2 * alt * 1000 / 299792458 * 1000)
    wl = 299792458 / (freq * 1000000000)
    fspl = _r5(20 * math.log10(4 * math.pi * alt * 1000 / wl))
    rate = _r5(bw * math.log2(1 + 10 ** (snr / 10)))
    total = _r5(fspl + rain)
    return {"altitude_km": alt, "frequency_ghz": freq, "bandwidth_mhz": bw,
            "snr_db": snr, "rain_fade_db": rain, "delay_ms": delay,
            "free_space_loss_db": fspl, "data_rate_mbps": rate, "total_loss_db": total}
def _inputs_phrase(inp):
    return f"a satellite link at {_fmt(inp.get('altitude_km'))} kilometres and {_fmt(inp.get('frequency_ghz'))} gigahertz with {_fmt(inp.get('bandwidth_mhz'))} megahertz, signal to noise {_fmt(inp.get('snr_db'))}, and rain fade {_fmt(inp.get('rain_fade_db'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The delay is two times {_fmt(inp.get('altitude_km'))} over the speed of light, which is {_fmt(res['delay_ms'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The delay is two times {_fmt(inp.get('altitude_km'))} over the speed of light, which is {_fmt(res['delay_ms'])}." , f"The total loss is {_fmt(res['free_space_loss_db'])} plus {_fmt(inp.get('rain_fade_db'))}, which is {_fmt(res['total_loss_db'])}." , f"The data rate is {_fmt(inp.get('bandwidth_mhz'))} times the log of one plus the signal to noise, which is {_fmt(res['data_rate_mbps'])}." ]
def alt_line(inp, res):
    return f"Check the loss the other way: the total loss minus the rain fade is {_fmt(_r5(res['total_loss_db'] - res['rain_fade_db']))}, which is the free space loss." 
def alt_agrees(inp, res):
    return abs((res["total_loss_db"] - res["rain_fade_db"]) - res["free_space_loss_db"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"delay {_fmt(res['delay_ms'])}", f"free space loss {_fmt(res['free_space_loss_db'])}", f"data rate {_fmt(res['data_rate_mbps'])}", f"total loss {_fmt(res['total_loss_db'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 40001)
        if 2 * a * 1000 / 299792458 * 1000 > 100:
            over += 1
    return f'100 seeded satellite links: {over} with a delay over a hundred milliseconds and {100 - over} at or under it.'

inputs = {'altitude_km': 10000, 'frequency_ghz': 12, 'bandwidth_mhz': 36, 'snr_db': 10, 'rain_fade_db': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

