"""Demo program for the Spacecraft Link Budget Calculator Database (spacecraft-link-budget-calculator-signature).
Run: python3 demo-spacecraft-link-budget-calculator-signature.py
The calculator computes from the numbers given.
"""
# spacecraft-link-budget-calculator-signature record 1: What A Spacecraft Link Budget Calculator Is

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
    tx_dbw = inp.get("tx_dbw")
    if not _is_whole(tx_dbw) or tx_dbw < 0 or tx_dbw > 100:
        return {"error": "The transmit power must be a whole number from zero to one hundred."}
    tx_gain = inp.get("tx_gain")
    if not _is_whole(tx_gain) or tx_gain < 0 or tx_gain > 100:
        return {"error": "The transmit gain must be a whole number from zero to one hundred."}
    path_loss = inp.get("path_loss")
    if not _is_whole(path_loss) or path_loss < 50 or path_loss > 400:
        return {"error": "The path loss must be a whole number from fifty to four hundred."}
    rx_gain = inp.get("rx_gain")
    if not _is_whole(rx_gain) or rx_gain < 0 or rx_gain > 100:
        return {"error": "The receive gain must be a whole number from zero to one hundred."}
    eirp = _r5(tx_dbw + tx_gain)
    total_gain = _r5(tx_gain + rx_gain)
    received = _r5(eirp - path_loss + rx_gain)
    margin = _r5(received + 120)
    return {"tx_dbw": int(tx_dbw), "tx_gain": int(tx_gain), "path_loss": int(path_loss), "rx_gain": int(rx_gain), "eirp": eirp, "total_gain": total_gain, "received": received, "margin": margin}
def _inputs_phrase(inp):
    return f"a spacecraft link budget calculator with transmit power {_fmt(inp.get('tx_dbw'))} decibel watts, transmit gain {_fmt(inp.get('tx_gain'))} decibels, path loss {_fmt(inp.get('path_loss'))} decibels and receive gain {_fmt(inp.get('rx_gain'))} decibels"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The effective power is the transmit power plus the transmit gain, which is {_fmt(res['eirp'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The effective power is the transmit power plus the transmit gain, which is {_fmt(res['eirp'])}.", f"The total gain is the transmit gain plus the receive gain, which is {_fmt(res['total_gain'])}.", f"The received power is the effective power minus the path loss plus the receive gain, which is {_fmt(res['received'])}."]
def alt_line(inp, res):
    return f"Check the received power the other way: the effective power minus the path loss plus the receive gain, which is {_fmt(_r5(res['eirp'] - res['path_loss'] + res['rx_gain']))}."
def alt_agrees(inp, res):
    return abs(res['received'] - (_r5(res['eirp'] - res['path_loss'] + res['rx_gain']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"effective power {_fmt(res['eirp'])}", f"total gain {_fmt(res['total_gain'])}", f"received power {_fmt(res['received'])}", f"link margin {_fmt(res['margin'])}"]
def seeded_hundred():
    rng = random.Random(1360)
    over = 0
    for _ in range(100):
        tx_dbw = rng.randrange(0, 101)
        tx_gain = rng.randrange(0, 101)
        path_loss = rng.randrange(50, 401)
        rx_gain = rng.randrange(0, 101)
        s = calc_compute({'tx_dbw': tx_dbw, 'tx_gain': tx_gain, 'path_loss': path_loss, 'rx_gain': rx_gain})
        if s['eirp'] > 25:
            over += 1
    return f'100 seeded spacecraft link budget calculators: {over} with effective power over twenty-five and {100 - over} at or under it.'

inputs = {'tx_dbw': 20, 'tx_gain': 30, 'path_loss': 200, 'rx_gain': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

