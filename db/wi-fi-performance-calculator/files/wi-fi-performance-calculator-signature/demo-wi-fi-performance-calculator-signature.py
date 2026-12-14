"""Demo program for the Wi-Fi Performance Calculator Database (wi-fi-performance-calculator-signature).
Run: python3 demo-wi-fi-performance-calculator-signature.py
The calculator computes from the numbers given.
"""
# wi-fi-performance-calculator-signature record 1: What A Wi-Fi Performance Calculator Is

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
    bw = inp.get("bandwidth_mhz")
    clients = inp.get("clients")
    sig = inp.get("signal_dbm")
    inter = inp.get("interference_dbm")
    if not _is_num(bw) or bw <= 0 or bw > 1000:
        return {"error": "The bandwidth must be a number greater than zero and no more than one thousand."}
    if not _is_whole(clients) or clients < 1 or clients > 1000:
        return {"error": "The clients must be a whole number from one to one thousand."}
    if not _is_num(sig) or sig < -100 or sig > 0:
        return {"error": "The signal must be a number from minus one hundred to zero."}
    if not _is_num(inter) or inter < -120 or inter > 0:
        return {"error": "The interference must be a number from minus one hundred and twenty to zero."}
    snr_db = _r5(sig - inter)
    snr = _r5(10 ** (snr_db / 10))
    capacity = _r5(bw * math.log2(1 + snr))
    per_client = _r5(capacity / clients)
    return {"bandwidth_mhz": bw, "clients": int(clients), "signal_dbm": sig,
            "interference_dbm": inter, "snr_db": snr_db, "snr_linear": snr,
            "capacity_mbps": capacity, "per_client_mbps": per_client}
def _inputs_phrase(inp):
    return f"a network with {_fmt(inp.get('bandwidth_mhz'))} megahertz of bandwidth, {_fmt(inp.get('clients'))} clients, a signal of {_fmt(inp.get('signal_dbm'))} dBm, and interference of {_fmt(inp.get('interference_dbm'))} dBm" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The signal-to-noise ratio is {_fmt(inp.get('signal_dbm'))} minus {_fmt(inp.get('interference_dbm'))}, which is {_fmt(res['snr_db'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The signal-to-noise ratio is {_fmt(inp.get('signal_dbm'))} minus {_fmt(inp.get('interference_dbm'))}, which is {_fmt(res['snr_db'])}." , f"The capacity is {_fmt(inp.get('bandwidth_mhz'))} times log base two of one plus {_fmt(res['snr_linear'])}, which is {_fmt(res['capacity_mbps'])}." , f"The per-client share is {_fmt(res['capacity_mbps'])} over {_fmt(inp.get('clients'))}, which is {_fmt(res['per_client_mbps'])}." ]
def alt_line(inp, res):
    return f"Check the share the other way: the per-client share times the clients is {_fmt(_r5(res['per_client_mbps'] * res['clients']))}, near the capacity." 
def alt_agrees(inp, res):
    return abs(res["per_client_mbps"] * res["clients"] - res["capacity_mbps"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"signal-to-noise ratio {_fmt(res['snr_db'])}", f"linear ratio {_fmt(res['snr_linear'])}", f"capacity {_fmt(res['capacity_mbps'])}", f"per-client share {_fmt(res['per_client_mbps'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        bw = rng.randrange(1, 201)
        snr = rng.randrange(1, 1001)
        if bw * math.log2(1 + snr) > 500:
            over += 1
    return f'100 seeded networks: {over} with more than five hundred megabits per second of capacity and {100 - over} at or under it.'

inputs = {'bandwidth_mhz': 80, 'clients': 10, 'signal_dbm': -30, 'interference_dbm': -60}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

