"""Demo program for the Optical Communications Calculator Database (optical-communications-calculator-signature).
Run: python3 demo-optical-communications-calculator-signature.py
The calculator computes from the numbers given.
"""
# optical-communications-calculator-signature record 1: What An Optical Communications Calculator Is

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
    power_dbm = inp.get("power_dbm")
    distance_km = inp.get("distance_km")
    loss_db_per_km = inp.get("loss_db_per_km")
    if not _is_num(power_dbm) or power_dbm < -50 or power_dbm > 50:
        return {"error": "The launch power must be a number from minus fifty to fifty."}
    if not _is_num(distance_km) or distance_km < 1 or distance_km > 100:
        return {"error": "The distance must be a number from one to one hundred."}
    if not _is_num(loss_db_per_km) or loss_db_per_km < 0.1 or loss_db_per_km > 5:
        return {"error": "The loss must be a number from one tenth to five."}
    total_loss_db = _r5(distance_km * loss_db_per_km)
    received_dbm = _r5(power_dbm - total_loss_db)
    received_mw = _r5(math.pow(10, received_dbm / 10))
    margin_db = _r5(received_dbm + 30)
    return {"power_dbm": power_dbm, "distance_km": distance_km, "loss_db_per_km": loss_db_per_km, "total_loss_db": total_loss_db, "received_dbm": received_dbm, "received_mw": received_mw, "margin_db": margin_db}
def _inputs_phrase(inp):
    return f"An optical communications calculator with launch power {_fmt(inp.get('power_dbm'))} decibel-milliwatts, distance {_fmt(inp.get('distance_km'))} kilometres, loss {_fmt(inp.get('loss_db_per_km'))} decibels per kilometre"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total loss is {_fmt(inp.get('distance_km'))} times {_fmt(inp.get('loss_db_per_km'))}, which is {_fmt(res['total_loss_db'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total loss is {_fmt(inp.get('distance_km'))} times {_fmt(inp.get('loss_db_per_km'))}, which is {_fmt(res['total_loss_db'])}.", f"The received power is {_fmt(inp.get('power_dbm'))} minus {_fmt(res['total_loss_db'])}, which is {_fmt(res['received_dbm'])}.", f"The margin is {_fmt(res['received_dbm'])} plus thirty, which is {_fmt(res['margin_db'])}."]
def alt_line(inp, res):
    return f"Check the received power the other way: the launch power minus the total loss is {_fmt(_r5(res['power_dbm'] - res['total_loss_db']))}, which is the received power."
def alt_agrees(inp, res):
    return abs(res['received_dbm'] - (res['power_dbm'] - res['total_loss_db'])) <= 0.00001 * max(1, abs(res['received_dbm']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total loss {_fmt(res['total_loss_db'])}", f"received power {_fmt(res['received_dbm'])}", f"received power in milliwatts {_fmt(res['received_mw'])}", f"margin {_fmt(res['margin_db'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"power_dbm": rng.randrange(-5000, 5001) / 100, "distance_km": rng.randrange(100, 10001) / 100, "loss_db_per_km": rng.randrange(10, 501) / 100}
        res = calc_compute(inp)
        if "error" not in res and res['received_dbm'] > 0:
            over += 1
    return f'100 seeded optical communications calculators: {over} with received power over 0 and {100 - over} at or under it.'

inputs = {'power_dbm': 10, 'distance_km': 10, 'loss_db_per_km': 0.2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

