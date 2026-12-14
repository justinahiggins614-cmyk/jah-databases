"""Demo program for the Optical Network Calculator Database (optical-network-calculator-signature).
Run: python3 demo-optical-network-calculator-signature.py
The calculator computes from the numbers given.
"""
# optical-network-calculator-signature record 1: What An Optical Network Calculator Is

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
    channels = inp.get("channels")
    wavelengths = inp.get("wavelengths")
    per_wl = inp.get("capacity_per_wavelength_gbps")
    traffic = inp.get("traffic_gbps")
    distance = inp.get("distance_km")
    if not _is_whole(channels) or channels < 1 or channels > 1000:
        return {"error": "The channels must be a whole number from one to one thousand."}
    if not _is_whole(wavelengths) or wavelengths < 1 or wavelengths > 1000:
        return {"error": "The wavelengths must be a whole number from one to one thousand."}
    if not _is_num(per_wl) or per_wl <= 0 or per_wl > 1000:
        return {"error": "The capacity per wavelength must be a number greater than zero and no more than one thousand."}
    if not _is_num(traffic) or traffic < 0 or traffic > 100000:
        return {"error": "The traffic must be a number from zero to one hundred thousand."}
    if not _is_num(distance) or distance <= 0 or distance > 1000:
        return {"error": "The distance must be a number greater than zero and no more than one thousand."}
    wl_per = _r5(wavelengths / channels)
    total = _r5(wavelengths * per_wl)
    util = _r5(traffic / total * 100) if total > 0 else 0.0
    loss = _r5(0.2 * distance)
    return {"channels": int(channels), "wavelengths": int(wavelengths),
            "capacity_per_wavelength_gbps": per_wl, "traffic_gbps": traffic,
            "distance_km": distance, "wavelengths_per_channel": wl_per,
            "total_capacity_gbps": total, "utilization_pct": util, "total_loss_db": loss}
def _inputs_phrase(inp):
    return f"an optical network of {_fmt(inp.get('channels'))} channels with {_fmt(inp.get('wavelengths'))} wavelengths at {_fmt(inp.get('capacity_per_wavelength_gbps'))} gigabits per second each, carrying {_fmt(inp.get('traffic_gbps'))} gigabits per second over {_fmt(inp.get('distance_km'))} kilometres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total capacity is {_fmt(inp.get('wavelengths'))} times {_fmt(inp.get('capacity_per_wavelength_gbps'))}, which is {_fmt(res['total_capacity_gbps'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total capacity is {_fmt(inp.get('wavelengths'))} times {_fmt(inp.get('capacity_per_wavelength_gbps'))}, which is {_fmt(res['total_capacity_gbps'])}." , f"The utilization is {_fmt(inp.get('traffic_gbps'))} over {_fmt(res['total_capacity_gbps'])} times one hundred, which is {_fmt(res['utilization_pct'])}." , f"The total loss is two tenths times {_fmt(inp.get('distance_km'))}, which is {_fmt(res['total_loss_db'])}." ]
def alt_line(inp, res):
    return f"Check the capacity the other way: the utilization over one hundred times the total capacity is {_fmt(_r5(res['utilization_pct'] / 100 * res['total_capacity_gbps']))}, near the traffic." 
def alt_agrees(inp, res):
    return abs(res["utilization_pct"] / 100 * res["total_capacity_gbps"] - res["traffic_gbps"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"wavelengths per channel {_fmt(res['wavelengths_per_channel'])}", f"total capacity {_fmt(res['total_capacity_gbps'])}", f"utilization {_fmt(res['utilization_pct'])}", f"total loss {_fmt(res['total_loss_db'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        wl = rng.randrange(1, 1001)
        ch = rng.randrange(1, 1001)
        if wl / ch > 2:
            over += 1
    return f'100 seeded optical networks: {over} with more than two wavelengths per channel and {100 - over} at or under two.'

inputs = {'channels': 10, 'wavelengths': 40, 'capacity_per_wavelength_gbps': 10, 'traffic_gbps': 200, 'distance_km': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

