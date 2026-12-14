"""Demo program for the Electrolyte Activity Calculator Database (electrolyte-activity-calculator-signature).
Run: python3 demo-electrolyte-activity-calculator-signature.py
The calculator computes from the numbers given.
"""
# electrolyte-activity-calculator-signature record 1: What A Electrolyte Activity Calculator Is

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
    I = inp.get("ionic_strength")
    z = inp.get("charge")
    a = inp.get("ion_size_a")
    c = inp.get("concentration")
    if not _is_num(I) or I < 0.0001 or I > 1:
        return {"error": "The ionic strength must be a number from one ten thousandth to one."}
    if not _is_num(z) or z < 1 or z > 4 or z != int(z):
        return {"error": "The charge must be a whole number from one to four."}
    if not _is_num(a) or a < 1 or a > 10:
        return {"error": "The ion size must be a number from one to ten."}
    if not _is_num(c) or c < 0.001 or c > 1:
        return {"error": "The concentration must be a number from one thousandth to one."}
    sI = _r5(math.sqrt(I))
    logg = _r5(-0.509 * z ** 2 * sI / (1 + 0.328 * a * sI))
    gamma = _r5(10 ** logg)
    act = _r5(gamma * c)
    return {"ionic_strength": I, "charge": z, "ion_size_a": a,
            "concentration": c, "sqrt_ionic_strength": sI,
            "log_gamma": logg, "gamma": gamma, "activity": act}
def _inputs_phrase(inp):
    return f"an ionic strength of {_fmt(inp.get('ionic_strength'))} moles per liter, a charge of {_fmt(inp.get('charge'))}, an ion size of {_fmt(inp.get('ion_size_a'))} angstroms, and a concentration of {_fmt(inp.get('concentration'))} moles per liter" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The activity coefficient is {_fmt(res['gamma'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The square root of the ionic strength is {_fmt(res['sqrt_ionic_strength'])}." , f"The logarithm of the activity coefficient is {_fmt(res['log_gamma'])}, so the activity coefficient is {_fmt(res['gamma'])}." , f"The activity is {_fmt(res['activity'])} moles per liter." ]
def alt_line(inp, res):
    return f"Check the activity the other way: the activity coefficient times the concentration is {_fmt(_r5(res['gamma'] * inp.get('concentration')))}, which is the activity." 
def alt_agrees(inp, res):
    return abs(res["activity"] - res["gamma"] * inp.get("concentration")) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"square root of ionic strength {_fmt(res['sqrt_ionic_strength'])}", f"logarithm of activity coefficient {_fmt(res['log_gamma'])}", f"activity coefficient {_fmt(res['gamma'])}", f"activity {_fmt(res['activity'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        I = rng.randrange(1, 10001) / 10000
        z = rng.randrange(1, 5)
        a = rng.randrange(10, 101) / 10
        sI = math.sqrt(I)
        logg = -0.509 * z ** 2 * sI / (1 + 0.328 * a * sI)
        if logg < -0.1:
            over += 1
    return f'100 seeded electrolytes: {over} have a log activity below minus one tenth and {100 - over} do not.'

inputs = {'ionic_strength': 0.01, 'charge': 1, 'ion_size_a': 4, 'concentration': 0.1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

