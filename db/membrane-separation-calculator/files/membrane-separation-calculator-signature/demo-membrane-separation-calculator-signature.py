"""Demo program for the Membrane Separation Calculator Database (membrane-separation-calculator-signature).
Run: python3 demo-membrane-separation-calculator-signature.py
The calculator computes from the numbers given.
"""
# membrane-separation-calculator-signature record 1: What A Membrane Separation Calculator Is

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
    P = inp.get("permeability_lmh_per_bar")
    dP = inp.get("pressure_bar")
    Cf = inp.get("feed_conc_mg_per_l")
    Cp = inp.get("permeate_conc_mg_per_l")
    A = inp.get("area_m2")
    if not _is_num(P) or P < 0.1 or P > 100:
        return {"error": "The permeability must be a number from one tenth to one hundred."}
    if not _is_num(dP) or dP < 0.1 or dP > 50:
        return {"error": "The pressure must be a number from one tenth to fifty."}
    if not _is_num(Cf) or Cf < 100 or Cf > 100000:
        return {"error": "The feed concentration must be a number from one hundred to one hundred thousand."}
    if not _is_num(Cp) or Cp < 0.1 or Cp > 1000:
        return {"error": "The permeate concentration must be a number from one tenth to one thousand."}
    if not _is_num(A) or A < 0.1 or A > 100:
        return {"error": "The area must be a number from one tenth to one hundred."}
    if Cp >= Cf:
        return {"error": "The permeate concentration must be below the feed concentration."}
    J = _r5(P * dP)
    R = _r5((1 - Cp / Cf) * 100)
    Q = _r5(J * A)
    CF = _r5(Cf / Cp)
    return {"permeability_lmh_per_bar": P, "pressure_bar": dP, "feed_conc_mg_per_l": Cf,
            "permeate_conc_mg_per_l": Cp, "area_m2": A, "flux_lmh": J,
            "rejection_pct": R, "flow_rate_lph": Q, "concentration_factor": CF}
def _inputs_phrase(inp):
    return f"a permeability of {_fmt(inp.get('permeability_lmh_per_bar'))} liters per square meter per hour per bar, a pressure of {_fmt(inp.get('pressure_bar'))} bar, a feed concentration of {_fmt(inp.get('feed_conc_mg_per_l'))} milligrams per liter, a permeate concentration of {_fmt(inp.get('permeate_conc_mg_per_l'))} milligrams per liter, and an area of {_fmt(inp.get('area_m2'))} square meters" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The flux is {_fmt(res['flux_lmh'])} liters per square meter per hour." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The flux is the permeability times the pressure, which is {_fmt(res['flux_lmh'])} liters per square meter per hour." , f"The rejection is one minus the permeate concentration over the feed concentration times one hundred, which is {_fmt(res['rejection_pct'])} percent." , f"The flow is {_fmt(res['flow_rate_lph'])} liters per hour, and the concentration factor is {_fmt(res['concentration_factor'])}." ]
def alt_line(inp, res):
    return f"Check the flow the other way: the flux times the area is {_fmt(_r5(res['flux_lmh'] * inp.get('area_m2')))}, which is the flow." 
def alt_agrees(inp, res):
    return abs(res["flow_rate_lph"] - res["flux_lmh"] * inp.get("area_m2")) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"flux {_fmt(res['flux_lmh'])}", f"rejection {_fmt(res['rejection_pct'])}", f"flow rate {_fmt(res['flow_rate_lph'])}", f"concentration factor {_fmt(res['concentration_factor'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        P = rng.randrange(1, 1001) / 10
        dP = rng.randrange(1, 501) / 10
        J = P * dP
        if J > 100:
            over += 1
    return f'100 seeded membranes: {over} pass more than one hundred liters per square meter per hour and {100 - over} pass less.'

inputs = {'permeability_lmh_per_bar': 10, 'pressure_bar': 5, 'feed_conc_mg_per_l': 1000, 'permeate_conc_mg_per_l': 10, 'area_m2': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

