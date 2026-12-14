"""Demo program for the Batch Reactor Calculator Database (batch-reactor-calculator-signature).
Run: python3 demo-batch-reactor-calculator-signature.py
The calculator computes from the numbers given.
"""
# batch-reactor-calculator-signature record 1: What A Batch Reactor Calculator Is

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
    X = inp.get("conversion")
    C0 = inp.get("initial_conc_mol_per_l")
    V = inp.get("volume_l")
    if not _is_num(k) or k < 0.01 or k > 10:
        return {"error": "The rate constant must be a number from one hundredth to ten."}
    if not _is_num(X) or X < 0.01 or X > 0.99:
        return {"error": "The conversion must be a number from one hundredth to ninety-nine hundredths."}
    if not _is_num(C0) or C0 < 0.1 or C0 > 10:
        return {"error": "The initial concentration must be a number from one tenth to ten."}
    if not _is_num(V) or V < 1 or V > 10000:
        return {"error": "The volume must be a number from one to ten thousand."}
    t = _r5(-math.log(1 - X) / k)
    cout = _r5(C0 * (1 - X))
    rate = _r5(k * cout)
    moles = _r5(C0 * V * X)
    return {"rate_constant": k, "conversion": X, "initial_conc_mol_per_l": C0,
            "volume_l": V, "batch_time_min": t, "outlet_conc_mol_per_l": cout,
            "reaction_rate": rate, "moles_reacted": moles}
def _inputs_phrase(inp):
    return f"a rate constant of {_fmt(inp.get('rate_constant'))} per minute, a conversion of {_fmt(inp.get('conversion'))}, an initial concentration of {_fmt(inp.get('initial_conc_mol_per_l'))} moles per liter, and a volume of {_fmt(inp.get('volume_l'))} liters" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The batch time is {_fmt(res['batch_time_min'])} minutes." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The batch time is the negative natural logarithm of one minus the conversion over the rate constant, which is {_fmt(res['batch_time_min'])} minutes." , f"The outlet concentration is the initial concentration times one minus the conversion, which is {_fmt(res['outlet_conc_mol_per_l'])} moles per liter." , f"The reaction rate is {_fmt(res['reaction_rate'])}, and the moles reacted are {_fmt(res['moles_reacted'])}." ]
def alt_line(inp, res):
    return f"Check the moles reacted the other way: the initial concentration times the volume times the conversion is {_fmt(_r5(inp.get('initial_conc_mol_per_l') * inp.get('volume_l') * inp.get('conversion')))}, which is the moles reacted." 
def alt_agrees(inp, res):
    return abs(res["moles_reacted"] - inp.get("initial_conc_mol_per_l") * inp.get("volume_l") * inp.get("conversion")) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"batch time {_fmt(res['batch_time_min'])}", f"outlet concentration {_fmt(res['outlet_conc_mol_per_l'])}", f"reaction rate {_fmt(res['reaction_rate'])}", f"moles reacted {_fmt(res['moles_reacted'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        k = rng.randrange(1, 1001) / 100
        X = rng.randrange(1, 100) / 100
        t = -math.log(1 - X) / k
        if t > 1:
            over += 1
    return f'100 seeded batches: {over} take more than one minute and {100 - over} take less.'

inputs = {'rate_constant': 0.5, 'conversion': 0.4, 'initial_conc_mol_per_l': 2, 'volume_l': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

