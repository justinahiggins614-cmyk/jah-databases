"""Demo program for the Memory Bandwidth Calculator Database (memory-bandwidth-calculator-signature).
Run: python3 demo-memory-bandwidth-calculator-signature.py
The calculator computes from the numbers given.
"""
# memory-bandwidth-calculator-signature record 1: What A Memory Bandwidth Calculator Is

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
    bus_width_bits = inp.get("bus_width_bits")
    clock_mhz = inp.get("clock_mhz")
    data_mb = inp.get("data_mb")
    efficiency_pct = inp.get("efficiency_pct")
    if not _is_whole(bus_width_bits) or bus_width_bits < 8 or bus_width_bits > 512:
        return {"error": "The bus width must be a whole number from eight to five hundred twelve."}
    if not _is_num(clock_mhz) or clock_mhz <= 0 or clock_mhz > 10000:
        return {"error": "The clock must be a number greater than zero and no more than ten thousand."}
    if not _is_num(data_mb) or data_mb <= 0 or data_mb > 1000000:
        return {"error": "The data size must be a number greater than zero and no more than one million."}
    if not _is_num(efficiency_pct) or efficiency_pct <= 0 or efficiency_pct > 100:
        return {"error": "The efficiency must be a number greater than zero and no more than one hundred."}
    bandwidth_gb_s = _r5(bus_width_bits * clock_mhz / 8000)
    transfer_time_ms = _r5(data_mb / (bandwidth_gb_s * 1000) * 1000)
    achieved_bw_gb_s = _r5(efficiency_pct / 100 * bandwidth_gb_s)
    efficiency_check_pct = _r5(achieved_bw_gb_s / bandwidth_gb_s * 100)
    return {"bus_width_bits": int(bus_width_bits), "clock_mhz": clock_mhz, "data_mb": data_mb, "efficiency_pct": efficiency_pct, "bandwidth_gb_s": bandwidth_gb_s, "transfer_time_ms": transfer_time_ms, "achieved_bw_gb_s": achieved_bw_gb_s, "efficiency_check_pct": efficiency_check_pct}
def _inputs_phrase(inp):
    return f"a memory bandwidth with {_fmt(inp.get('bus_width_bits'))} bits, {_fmt(inp.get('clock_mhz'))} megahertz, {_fmt(inp.get('data_mb'))} megabytes and {_fmt(inp.get('efficiency_pct'))} percent" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The theoretical bandwidth is the bus width times the clock over eight thousand, which is {_fmt(res['bandwidth_gb_s'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The theoretical bandwidth is the bus width times the clock over eight thousand, which is {_fmt(res['bandwidth_gb_s'])}" , f"The transfer time is the data size over the bandwidth, in milliseconds, which is {_fmt(res['transfer_time_ms'])}" , f"The achieved bandwidth is the efficiency over a hundred times the theoretical bandwidth, which is {_fmt(res['achieved_bw_gb_s'])}" ]
def alt_line(inp, res):
    return f"Check the efficiency check the other way: the achieved bandwidth over the theoretical bandwidth times a hundred is {_fmt(_r5(res['achieved_bw_gb_s'] / res['bandwidth_gb_s'] * 100))}, which is the efficiency check." 
def alt_agrees(inp, res):
    return abs(res["efficiency_check_pct"] - res["achieved_bw_gb_s"] / res["bandwidth_gb_s"] * 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"theoretical bandwidth {_fmt(res['bandwidth_gb_s'])}", f"transfer time {_fmt(res['transfer_time_ms'])}", f"achieved bandwidth {_fmt(res['achieved_bw_gb_s'])}", f"efficiency check {_fmt(res['efficiency_check_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['bus_width_bits'] = rng.randrange(8, 512 + 1)
        d['clock_mhz'] = rng.randrange(int(1 * 100), int(10000 * 100) + 1) / 100.0
        d['data_mb'] = rng.randrange(int(0.01 * 100), int(1000000 * 100) + 1) / 100.0
        d['efficiency_pct'] = rng.randrange(int(1 * 100), int(100 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['bandwidth_gb_s'] > 8.0:
            over += 1
    return f'100 seeded memory bandwidth: {over} with theoretical bandwidth over {_fmt(8.0)} and {100 - over} at or under it.'

inputs = {'bus_width_bits': 64, 'clock_mhz': 1000, 'data_mb': 100, 'efficiency_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

