"""Demo program for the Optical Fiber Dispersion Calculator Database (optical-fiber-dispersion-calculator-signature).
Run: python3 demo-optical-fiber-dispersion-calculator-signature.py
The calculator computes from the numbers given.
"""
# optical-fiber-dispersion-calculator-signature record 1: What An Optical Fiber Dispersion Calculator Is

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
    L = inp.get("length_km")
    D = inp.get("dispersion_ps_nm_km")
    dl = inp.get("delta_lambda_nm")
    rate = inp.get("rate_gbps")
    if not _is_num(L) or L < 0 or L > 10000:
        return {"error": "The length must be a number from zero to ten thousand."}
    if not _is_num(D) or D < 0 or D > 100:
        return {"error": "The dispersion must be a number from zero to one hundred."}
    if not _is_num(dl) or dl < 0 or dl > 10:
        return {"error": "The spectral width must be a number from zero to ten."}
    if not _is_num(rate) or rate < 0.1 or rate > 100:
        return {"error": "The rate must be a number from one tenth to one hundred."}
    spread = _r5(D * L * dl)
    ns = _r5(spread / 1000)
    period = _r5(1000 / rate)
    max_km = _r5(period / (D * dl)) if D * dl > 0 else 0.0
    return {"length_km": L, "dispersion_ps_nm_km": D, "delta_lambda_nm": dl, "rate_gbps": rate,
            "spread_ps": spread, "spread_ns": ns, "bit_period_ps": period,
            "max_length_km": max_km}
def _inputs_phrase(inp):
    return f"a fibre {_fmt(inp.get('length_km'))} long with dispersion {_fmt(inp.get('dispersion_ps_nm_km'))} and a width of {_fmt(inp.get('delta_lambda_nm'))} at {_fmt(inp.get('rate_gbps'))} gigabits a second" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The spread is the dispersion times the length times the spectral width, which is {_fmt(res['spread_ps'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The spread is {_fmt(inp.get('dispersion_ps_nm_km'))} times {_fmt(inp.get('length_km'))} times {_fmt(inp.get('delta_lambda_nm'))}, which is {_fmt(res['spread_ps'])}." , f"The spread in nanoseconds is {_fmt(res['spread_ps'])} over one thousand, which is {_fmt(res['spread_ns'])}." , f"The bit period is one thousand over {_fmt(inp.get('rate_gbps'))}, which is {_fmt(res['bit_period_ps'])}." ]
def alt_line(inp, res):
    return f"Check the maximum length the other way: the period over the dispersion times the spectral width is {_fmt(_r5(res['bit_period_ps'] / (inp.get('dispersion_ps_nm_km') * inp.get('delta_lambda_nm')))) if inp.get('dispersion_ps_nm_km') * inp.get('delta_lambda_nm') > 0 else 0}, which is the maximum length." 
def alt_agrees(inp, res):
    return abs(res["max_length_km"] - res["bit_period_ps"] / (inp["dispersion_ps_nm_km"] * inp["delta_lambda_nm"])) <= 0.00001 if inp["dispersion_ps_nm_km"] * inp["delta_lambda_nm"] > 0 else res["max_length_km"] == 0
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"spread {_fmt(res['spread_ps'])}", f"spread in nanoseconds {_fmt(res['spread_ns'])}", f"bit period {_fmt(res['bit_period_ps'])}", f"maximum length {_fmt(res['max_length_km'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        D = rng.randrange(0, 1001) / 10
        L = rng.randrange(0, 100001) / 10
        dl = rng.randrange(0, 101) / 10
        if D * L * dl > 1000:
            over += 1
    return f'100 seeded fibres: {over} with a spread over one thousand and {100 - over} at or under it.'

inputs = {'length_km': 50, 'dispersion_ps_nm_km': 17, 'delta_lambda_nm': 0.1, 'rate_gbps': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

