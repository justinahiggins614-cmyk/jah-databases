"""Demo program for the Deep Space Communications Calculator Database (deep-space-communications-calculator-signature).
Run: python3 demo-deep-space-communications-calculator-signature.py
The calculator computes from the numbers given.
"""
# deep-space-communications-calculator-signature record 1: What A Deep Space Communications Calculator Is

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
    distance_mkm = inp.get("distance_mkm")
    if not _is_whole(distance_mkm) or distance_mkm < 1 or distance_mkm > 10000:
        return {"error": "The distance must be a whole number from one to ten thousand."}
    frequency_ghz = inp.get("frequency_ghz")
    if not _is_num(frequency_ghz) or frequency_ghz < 1 or frequency_ghz > 100:
        return {"error": "The frequency must be a number from one to one hundred."}
    tx_w = inp.get("tx_w")
    if not _is_whole(tx_w) or tx_w < 1 or tx_w > 10000:
        return {"error": "The transmit power must be a whole number from one to ten thousand."}
    rate_kbps = inp.get("rate_kbps")
    if not _is_whole(rate_kbps) or rate_kbps < 1 or rate_kbps > 10000:
        return {"error": "The data rate must be a whole number from one to ten thousand."}
    delay_s = _r5(distance_mkm * 1000000 / 299792.458)
    path_loss = _r5(20 * math.log10(4 * math.pi * distance_mkm * 1000000000 * frequency_ghz * 1000000000 / 299792458))
    received_dbw = _r5(10 * math.log10(tx_w) - path_loss)
    transmit_time = _r5(1000 / rate_kbps)
    return {"distance_mkm": int(distance_mkm), "frequency_ghz": frequency_ghz, "tx_w": int(tx_w), "rate_kbps": int(rate_kbps), "delay_s": delay_s, "path_loss": path_loss, "received_dbw": received_dbw, "transmit_time": transmit_time}
def _inputs_phrase(inp):
    return f"a deep space communications calculator with distance {_fmt(inp.get('distance_mkm'))} million kilometres, frequency {_fmt(inp.get('frequency_ghz'))} gigahertz, transmit power {_fmt(inp.get('tx_w'))} watts and data rate {_fmt(inp.get('rate_kbps'))} kilobits per second"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The signal delay is the distance times one million over two hundred ninety nine thousand seven hundred ninety two point four five eight, which is {_fmt(res['delay_s'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The signal delay is the distance times one million over two hundred ninety nine thousand seven hundred ninety two point four five eight, which is {_fmt(res['delay_s'])}.", f"The path loss is twenty times the log of four pi times the distance times the frequency over the speed of light, which is {_fmt(res['path_loss'])}.", f"The received power is ten times the log of the transmit power minus the path loss, which is {_fmt(res['received_dbw'])}."]
def alt_line(inp, res):
    return f"Check the transmit time the other way: one thousand over the data rate, which is {_fmt(_r5(1000 / res['rate_kbps']))}."
def alt_agrees(inp, res):
    return abs(res['transmit_time'] - (_r5(1000 / res['rate_kbps']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"signal delay {_fmt(res['delay_s'])}", f"path loss {_fmt(res['path_loss'])}", f"received power {_fmt(res['received_dbw'])}", f"transmit time {_fmt(res['transmit_time'])}"]
def seeded_hundred():
    rng = random.Random(1361)
    over = 0
    for _ in range(100):
        distance_mkm = rng.randrange(1, 10001)
        frequency_ghz = rng.randrange(100, 10001) / 100
        tx_w = rng.randrange(1, 10001)
        rate_kbps = rng.randrange(1, 10001)
        s = calc_compute({'distance_mkm': distance_mkm, 'frequency_ghz': frequency_ghz, 'tx_w': tx_w, 'rate_kbps': rate_kbps})
        if s['delay_s'] > 1000:
            over += 1
    return f'100 seeded deep space communications calculators: {over} with signal delay over one thousand and {100 - over} at or under it.'

inputs = {'distance_mkm': 400, 'frequency_ghz': 8, 'tx_w': 100, 'rate_kbps': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

