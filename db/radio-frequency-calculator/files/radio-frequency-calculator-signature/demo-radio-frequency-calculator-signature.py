"""Demo program for the Radio Frequency Calculator Database (radio-frequency-calculator-signature).
Run: python3 demo-radio-frequency-calculator-signature.py
The calculator computes from the numbers given.
"""
# radio-frequency-calculator-signature record 1: What A Radio Frequency Calculator Is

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
    freq = inp.get("frequency_mhz")
    power = inp.get("power_dbm")
    dist = inp.get("distance_km")
    gain = inp.get("antenna_gain")
    if not _is_num(freq) or freq <= 0 or freq > 100000:
        return {"error": "The frequency must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(power) or power < -100 or power > 100:
        return {"error": "The transmit power must be a number from minus one hundred to one hundred."}
    if not _is_num(dist) or dist <= 0 or dist > 10000:
        return {"error": "The distance must be a number greater than zero and no more than ten thousand."}
    if not _is_num(gain) or gain < -10 or gain > 50:
        return {"error": "The antenna gain must be a number from minus ten to fifty."}
    wl = _r5(299.792458 / freq)
    loss = _r5(20 * math.log10(dist) + 20 * math.log10(freq) + 32.44)
    received = _r5(power - loss + gain)
    wl_cm = _r5(wl * 100)
    return {"frequency_mhz": freq, "power_dbm": power, "distance_km": dist,
            "antenna_gain": gain, "wavelength_m": wl, "free_space_loss_db": loss,
            "received_power_dbm": received, "wavelength_cm": wl_cm}
def _inputs_phrase(inp):
    return f"a link at {_fmt(inp.get('frequency_mhz'))} megahertz over {_fmt(inp.get('distance_km'))} kilometres with {_fmt(inp.get('power_dbm'))} dBm and {_fmt(inp.get('antenna_gain'))} dBi of gain" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The wavelength is the speed of light over {_fmt(inp.get('frequency_mhz'))}, which is {_fmt(res['wavelength_m'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The wavelength is the speed of light over {_fmt(inp.get('frequency_mhz'))}, which is {_fmt(res['wavelength_m'])}." , f"The free-space loss is twenty log of the distance plus twenty log of the frequency plus thirty-two point four four, which is {_fmt(res['free_space_loss_db'])}." , f"The received power is {_fmt(inp.get('power_dbm'))} minus {_fmt(res['free_space_loss_db'])} plus {_fmt(inp.get('antenna_gain'))}, which is {_fmt(res['received_power_dbm'])}." ]
def alt_line(inp, res):
    return f"Check the power the other way: the transmit power minus the loss plus the gain is {_fmt(_r5(res['power_dbm'] - res['free_space_loss_db'] + res['antenna_gain']))}, the received power." 
def alt_agrees(inp, res):
    return res["received_power_dbm"] == _r5(res["power_dbm"] - res["free_space_loss_db"] + res["antenna_gain"])
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"wavelength {_fmt(res['wavelength_m'])}", f"free-space loss {_fmt(res['free_space_loss_db'])}", f"received power {_fmt(res['received_power_dbm'])}", f"wavelength in centimetres {_fmt(res['wavelength_cm'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.randrange(1, 10001)
        d = rng.randrange(1, 101) / 10
        if 20 * math.log10(d) + 20 * math.log10(f) + 32.44 > 100:
            over += 1
    return f'100 seeded links: {over} with more than a hundred decibels of free-space loss and {100 - over} at or under it.'

inputs = {'frequency_mhz': 2400, 'power_dbm': 20, 'distance_km': 1, 'antenna_gain': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

