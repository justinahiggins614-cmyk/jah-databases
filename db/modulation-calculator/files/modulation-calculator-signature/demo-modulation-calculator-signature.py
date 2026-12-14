"""Demo program for the Modulation Calculator Database (modulation-calculator-signature).
Run: python3 demo-modulation-calculator-signature.py
The calculator computes from the numbers given.
"""
# modulation-calculator-signature record 1: What A Modulation Calculator Is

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
    bits = inp.get("bits_per_symbol")
    rate = inp.get("symbol_rate_msps")
    bw = inp.get("bandwidth_mhz")
    if not _is_whole(bits) or bits < 1 or bits > 10:
        return {"error": "The bits per symbol must be a whole number from one to ten."}
    if not _is_num(rate) or rate <= 0 or rate > 1000:
        return {"error": "The symbol rate must be a number greater than zero and no more than one thousand."}
    if not _is_num(bw) or bw <= 0 or bw > 1000:
        return {"error": "The bandwidth must be a number greater than zero and no more than one thousand."}
    data = _r5(bits * rate)
    eff = _r5(data / bw)
    const = _r5(2 ** bits)
    period = _r5(1 / rate)
    return {"bits_per_symbol": int(bits), "symbol_rate_msps": rate,
            "bandwidth_mhz": bw, "data_rate_mbps": data,
            "spectral_efficiency": eff, "constellation_size": const,
            "symbol_period_us": period}
def _inputs_phrase(inp):
    return f"a modulation of {_fmt(inp.get('bits_per_symbol'))} bits per symbol at {_fmt(inp.get('symbol_rate_msps'))} megasymbols per second over {_fmt(inp.get('bandwidth_mhz'))} megahertz" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The data rate is {_fmt(inp.get('bits_per_symbol'))} times {_fmt(inp.get('symbol_rate_msps'))}, which is {_fmt(res['data_rate_mbps'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The data rate is {_fmt(inp.get('bits_per_symbol'))} times {_fmt(inp.get('symbol_rate_msps'))}, which is {_fmt(res['data_rate_mbps'])}." , f"The spectral efficiency is {_fmt(res['data_rate_mbps'])} over {_fmt(inp.get('bandwidth_mhz'))}, which is {_fmt(res['spectral_efficiency'])}." , f"The constellation size is two to the power of {_fmt(inp.get('bits_per_symbol'))}, which is {_fmt(res['constellation_size'])}." ]
def alt_line(inp, res):
    return f"Check the rate the other way: the spectral efficiency times the bandwidth is {_fmt(_r5(res['spectral_efficiency'] * res['bandwidth_mhz']))}, which is the data rate." 
def alt_agrees(inp, res):
    return abs(res["spectral_efficiency"] * res["bandwidth_mhz"] - res["data_rate_mbps"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"data rate {_fmt(res['data_rate_mbps'])}", f"spectral efficiency {_fmt(res['spectral_efficiency'])}", f"constellation size {_fmt(res['constellation_size'])}", f"symbol period {_fmt(res['symbol_period_us'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        b = rng.randrange(1, 11)
        if 2 ** b >= 64:
            over += 1
    return f'100 seeded modulations: {over} with a constellation of sixty-four or more and {100 - over} under it.'

inputs = {'bits_per_symbol': 4, 'symbol_rate_msps': 10, 'bandwidth_mhz': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

