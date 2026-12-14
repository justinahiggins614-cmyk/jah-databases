"""Demo program for the Plug Flow Reactor Calculator Database (plug-flow-reactor-calculator-signature).
Run: python3 demo-plug-flow-reactor-calculator-signature.py
The calculator computes from the numbers given.
"""
# plug-flow-reactor-calculator-signature record 1: What A Plug Flow Reactor Calculator Is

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
    k = inp.get("rate_constant")
    tau = inp.get("residence_time_min")
    C0 = inp.get("initial_conc_mol_per_l")
    order = inp.get("order")
    if not _is_num(k) or k < 0.01 or k > 10:
        return {"error": "The rate constant must be a number from one hundredth to ten."}
    if not _is_num(tau) or tau < 0.1 or tau > 100:
        return {"error": "The residence time must be a number from one tenth to one hundred."}
    if not _is_num(C0) or C0 < 0.1 or C0 > 10:
        return {"error": "The initial concentration must be a number from one tenth to ten."}
    if not _is_num(order) or order < 1 or order > 2 or order != int(order):
        return {"error": "The order must be a whole number from one to two."}
    if order == 1:
        x = _r5(1 - math.exp(-k * tau))
    else:
        x = _r5(k * C0 * tau / (1 + k * C0 * tau))
    rem = _r5(1 - x)
    cout = _r5(C0 * rem)
    if order == 1:
        rate = _r5(k * cout)
    else:
        rate = _r5(k * cout * cout)
    return {"rate_constant": k, "residence_time_min": tau, "initial_conc_mol_per_l": C0,
            "order": order, "conversion": x, "remaining_fraction": rem,
            "outlet_conc_mol_per_l": cout, "reaction_rate": rate}
def _inputs_phrase(inp):
    return f"a rate constant of {_fmt(inp.get('rate_constant'))} per minute, a residence time of {_fmt(inp.get('residence_time_min'))} minutes, an initial concentration of {_fmt(inp.get('initial_conc_mol_per_l'))} moles per liter, and order {_fmt(inp.get('order'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The conversion is {_fmt(res['conversion'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The conversion is {_fmt(res['conversion'])}, and the remaining fraction is {_fmt(res['remaining_fraction'])}." , f"The outlet concentration is the initial concentration times the remaining fraction, which is {_fmt(res['outlet_conc_mol_per_l'])} moles per liter." , f"The reaction rate at the outlet is {_fmt(res['reaction_rate'])}." ]
def alt_line(inp, res):
    return f"Check the outlet concentration the other way: the initial concentration times the remaining fraction is {_fmt(_r5(inp.get('initial_conc_mol_per_l') * res['remaining_fraction']))}, which is the outlet concentration." 
def alt_agrees(inp, res):
    return abs(res["outlet_conc_mol_per_l"] - inp.get("initial_conc_mol_per_l") * res["remaining_fraction"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"conversion {_fmt(res['conversion'])}", f"remaining fraction {_fmt(res['remaining_fraction'])}", f"outlet concentration {_fmt(res['outlet_conc_mol_per_l'])}", f"reaction rate {_fmt(res['reaction_rate'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        k = rng.randrange(1, 1001) / 100
        tau = rng.randrange(1, 1001) / 10
        C0 = rng.randrange(1, 101) / 10
        order = rng.randrange(1, 3)
        if order == 1:
            x = 1 - math.exp(-k * tau)
        else:
            x = k * C0 * tau / (1 + k * C0 * tau)
        if x > 0.9:
            over += 1
    return f'100 seeded plug flow reactors: {over} convert more than ninety percent and {100 - over} convert less.'

inputs = {'rate_constant': 0.5, 'residence_time_min': 10, 'initial_conc_mol_per_l': 2, 'order': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

