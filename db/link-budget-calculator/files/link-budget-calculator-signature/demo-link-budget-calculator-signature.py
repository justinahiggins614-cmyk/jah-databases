"""Demo program for the Link Budget Calculator Database (link-budget-calculator-signature).
Run: python3 demo-link-budget-calculator-signature.py
The calculator computes from the numbers given.
"""
# link-budget-calculator-signature record 1: What A Link Budget Calculator Is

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
    tx = inp.get("tx_power_dbm")
    txg = inp.get("tx_gain_db")
    rxg = inp.get("rx_gain_db")
    freq = inp.get("frequency_mhz")
    dist = inp.get("distance_km")
    losses = inp.get("losses_db")
    sens = inp.get("sensitivity_dbm")
    if not _is_num(tx) or tx < -100 or tx > 100:
        return {"error": "The transmit power must be a number from minus one hundred to one hundred."}
    if not _is_num(txg) or txg < 0 or txg > 100:
        return {"error": "The transmit gain must be a number from zero to one hundred."}
    if not _is_num(rxg) or rxg < 0 or rxg > 100:
        return {"error": "The receive gain must be a number from zero to one hundred."}
    if not _is_num(freq) or freq <= 0 or freq > 100000:
        return {"error": "The frequency must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(dist) or dist <= 0 or dist > 40000:
        return {"error": "The distance must be a number greater than zero and no more than forty thousand."}
    if not _is_num(losses) or losses < 0 or losses > 100:
        return {"error": "The other losses must be a number from zero to one hundred."}
    if not _is_num(sens) or sens < -200 or sens > 100:
        return {"error": "The receiver sensitivity must be a number from minus two hundred to one hundred."}
    wl = 299792458 / (freq * 1000000)
    fspl = _r5(20 * math.log10(4 * math.pi * dist * 1000 / wl))
    received = _r5(tx + txg + rxg - fspl - losses)
    margin = _r5(received - sens)
    return {"tx_power_dbm": tx, "tx_gain_db": txg, "rx_gain_db": rxg,
            "frequency_mhz": freq, "distance_km": dist, "losses_db": losses,
            "sensitivity_dbm": sens, "free_space_loss_db": fspl,
            "received_power_dbm": received, "margin_db": margin,
            "link_feasible": 1 if margin >= 0 else 0}
def _inputs_phrase(inp):
    return f"a link with transmit power {_fmt(inp.get('tx_power_dbm'))}, gains {_fmt(inp.get('tx_gain_db'))} and {_fmt(inp.get('rx_gain_db'))}, frequency {_fmt(inp.get('frequency_mhz'))} megahertz, distance {_fmt(inp.get('distance_km'))} kilometres, other losses {_fmt(inp.get('losses_db'))}, and sensitivity {_fmt(inp.get('sensitivity_dbm'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The received power is {_fmt(inp.get('tx_power_dbm'))} plus {_fmt(inp.get('tx_gain_db'))} plus {_fmt(inp.get('rx_gain_db'))} minus {_fmt(res['free_space_loss_db'])} minus {_fmt(inp.get('losses_db'))}, which is {_fmt(res['received_power_dbm'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The received power is {_fmt(inp.get('tx_power_dbm'))} plus {_fmt(inp.get('tx_gain_db'))} plus {_fmt(inp.get('rx_gain_db'))} minus {_fmt(res['free_space_loss_db'])} minus {_fmt(inp.get('losses_db'))}, which is {_fmt(res['received_power_dbm'])}." , f"The margin is {_fmt(res['received_power_dbm'])} minus {_fmt(inp.get('sensitivity_dbm'))}, which is {_fmt(res['margin_db'])}." , f"The free space loss is twenty times the log of four pi times the distance over the wavelength, which is {_fmt(res['free_space_loss_db'])}." ]
def alt_line(inp, res):
    return f"Check the margin the other way: the received power minus the margin is {_fmt(_r5(res['received_power_dbm'] - res['margin_db']))}, which is the sensitivity." 
def alt_agrees(inp, res):
    return abs((res["received_power_dbm"] - res["margin_db"]) - res["sensitivity_dbm"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"free space loss {_fmt(res['free_space_loss_db'])}", f"received power {_fmt(res['received_power_dbm'])}", f"margin {_fmt(res['margin_db'])}", f"link feasible {_fmt(res['link_feasible'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.randrange(1, 100001)
        d = rng.randrange(1, 40001)
        wl = 299792458 / (f * 1000000)
        fspl = 20 * math.log10(4 * math.pi * d * 1000 / wl)
        if fspl > 150:
            over += 1
    return f'100 seeded links: {over} with a free space loss over a hundred and fifty decibels and {100 - over} at or under it.'

inputs = {'tx_power_dbm': 20, 'tx_gain_db': 10, 'rx_gain_db': 10, 'frequency_mhz': 2400, 'distance_km': 1, 'losses_db': 3, 'sensitivity_dbm': -90}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

