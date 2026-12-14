"""Demo program for the Shannon Capacity Calculator Database (shannon-capacity-calculator-signature).
Run: python3 demo-shannon-capacity-calculator-signature.py
The calculator computes from the numbers given.
"""
# shannon-capacity-calculator-signature record 1: What A Shannon Capacity Calculator Is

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
    snr = inp.get("snr_db")
    if not _is_num(bw) or bw <= 0 or bw > 1000:
        return {"error": "The bandwidth must be a number greater than zero and no more than one thousand."}
    if not _is_num(snr) or snr < -50 or snr > 50:
        return {"error": "The signal to noise must be a number from minus fifty to fifty."}
    lin = _r5(10 ** (snr / 10))
    eff = _r5(math.log2(1 + lin))
    cap = _r5(bw * eff)
    gbps = _r5(cap / 1000)
    return {"bandwidth_mhz": bw, "snr_db": snr, "snr_linear": lin,
            "spectral_efficiency": eff, "capacity_mbps": cap, "capacity_gbps": gbps}
def _inputs_phrase(inp):
    return f"a channel of {_fmt(inp.get('bandwidth_mhz'))} megahertz with signal to noise {_fmt(inp.get('snr_db'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The capacity is {_fmt(inp.get('bandwidth_mhz'))} times the log of one plus {_fmt(res['snr_linear'])}, which is {_fmt(res['capacity_mbps'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The linear ratio is ten to the power of {_fmt(inp.get('snr_db'))} over ten, which is {_fmt(res['snr_linear'])}." , f"The spectral efficiency is the log of one plus {_fmt(res['snr_linear'])}, which is {_fmt(res['spectral_efficiency'])}." , f"The capacity is {_fmt(inp.get('bandwidth_mhz'))} times {_fmt(res['spectral_efficiency'])}, which is {_fmt(res['capacity_mbps'])}." ]
def alt_line(inp, res):
    return f"Check the capacity the other way: the bandwidth times the spectral efficiency is {_fmt(_r5(res['bandwidth_mhz'] * res['spectral_efficiency']))}, which is the capacity." 
def alt_agrees(inp, res):
    return abs(res["capacity_mbps"] - res["bandwidth_mhz"] * res["spectral_efficiency"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"linear ratio {_fmt(res['snr_linear'])}", f"spectral efficiency {_fmt(res['spectral_efficiency'])}", f"capacity {_fmt(res['capacity_mbps'])}", f"capacity in gigabits {_fmt(res['capacity_gbps'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(-500, 501) / 10
        if 10 ** (s / 10) > 10:
            over += 1
    return f'100 seeded channels: {over} with a linear ratio over ten and {100 - over} at or under it.'

inputs = {'bandwidth_mhz': 20, 'snr_db': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

