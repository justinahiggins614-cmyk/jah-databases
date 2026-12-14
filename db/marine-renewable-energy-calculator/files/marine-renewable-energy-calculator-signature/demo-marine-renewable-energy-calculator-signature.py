"""Demo program for the Marine Renewable Energy Calculator Database (marine-renewable-energy-calculator-signature).
Run: python3 demo-marine-renewable-energy-calculator-signature.py
The calculator computes from the numbers given.
"""
# marine-renewable-energy-calculator-signature record 1: What A Marine Renewable Energy Calculator Is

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
    H = inp.get("wave_height_m")
    T = inp.get("period_s")
    W = inp.get("width_m")
    eff = inp.get("efficiency_pct")
    if not _is_num(H) or H < 0 or H > 20:
        return {"error": "The wave height must be a number from zero to twenty."}
    if not _is_num(T) or T < 1 or T > 30:
        return {"error": "The wave period must be a number from one to thirty."}
    if not _is_num(W) or W < 1 or W > 1000:
        return {"error": "The width must be a number from one to one thousand."}
    if not _is_num(eff) or eff < 0 or eff > 100:
        return {"error": "The efficiency must be a number from zero to one hundred."}
    per_m = _r5(0.5 * H * H * T)
    total = _r5(per_m * W)
    captured = _r5(total * eff / 100)
    annual = _r5(captured * 8760 / 1000)
    return {"wave_height_m": H, "period_s": T, "width_m": W, "efficiency_pct": eff,
            "power_per_m_kw": per_m, "total_kw": total, "captured_kw": captured,
            "annual_mwh": annual}
def _inputs_phrase(inp):
    return f"waves of {_fmt(inp.get('wave_height_m'))} with a period of {_fmt(inp.get('period_s'))} seconds over {_fmt(inp.get('width_m'))} at {_fmt(inp.get('efficiency_pct'))} efficiency" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The power per metre is one half times the wave height squared times the period, which is {_fmt(res['power_per_m_kw'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The power per metre is one half times {_fmt(inp.get('wave_height_m'))} squared times {_fmt(inp.get('period_s'))}, which is {_fmt(res['power_per_m_kw'])}." , f"The total is {_fmt(res['power_per_m_kw'])} times {_fmt(inp.get('width_m'))}, which is {_fmt(res['total_kw'])}." , f"The captured is {_fmt(res['total_kw'])} times {_fmt(inp.get('efficiency_pct'))} over one hundred, which is {_fmt(res['captured_kw'])}." ]
def alt_line(inp, res):
    return f"Check the annual the other way: the captured times eight thousand seven hundred sixty over one thousand is {_fmt(_r5(res['captured_kw'] * 8760 / 1000))}, which is the annual energy." 
def alt_agrees(inp, res):
    return abs(res["annual_mwh"] - res["captured_kw"] * 8760 / 1000) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"power per metre {_fmt(res['power_per_m_kw'])}", f"total power {_fmt(res['total_kw'])}", f"captured power {_fmt(res['captured_kw'])}", f"annual energy {_fmt(res['annual_mwh'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        H = rng.randrange(0, 201) / 10
        T = rng.randrange(10, 301) / 10
        if 0.5 * H * H * T > 100:
            over += 1
    return f'100 seeded seas: {over} with power per metre over one hundred and {100 - over} at or under it.'

inputs = {'wave_height_m': 2, 'period_s': 8, 'width_m': 20, 'efficiency_pct': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

