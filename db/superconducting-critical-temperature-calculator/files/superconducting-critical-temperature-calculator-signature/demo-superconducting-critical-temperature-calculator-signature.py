"""Demo program for the Superconducting Critical Temperature Calculator Database (superconducting-critical-temperature-calculator-signature).
Run: python3 demo-superconducting-critical-temperature-calculator-signature.py
The calculator computes from the numbers given.
"""
# superconducting-critical-temperature-calculator-signature record 1: What A Superconducting Critical Temperature Calculator Is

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
    debye_k = inp.get("debye_k")
    if not _is_whole(debye_k) or debye_k < 10 or debye_k > 1000:
        return {"error": "The debye temperature must be a whole number from ten to one thousand."}
    coupling = inp.get("coupling")
    if not _is_num(coupling) or coupling < 0.1 or coupling > 5:
        return {"error": "The coupling must be a number from one tenth to five."}
    coulomb = inp.get("coulomb")
    if not _is_num(coulomb) or coulomb < 0 or coulomb > 1:
        return {"error": "The coulomb repulsion must be a number from zero to one."}
    prefactor = inp.get("prefactor")
    if not _is_num(prefactor) or prefactor < 0.1 or prefactor > 5:
        return {"error": "The prefactor must be a number from one tenth to five."}
    scaled = _r5(prefactor * debye_k / 1.45)
    exponent = _r5(-1.04 * (1 + coupling) / max(coupling - coulomb * (1 + 0.62 * coupling), 0.05))
    critical_temp = _r5(scaled * math.exp(exponent))
    ratio = _r5(critical_temp / debye_k)
    return {"debye_k": int(debye_k), "coupling": coupling, "coulomb": coulomb, "prefactor": prefactor, "scaled": scaled, "exponent": exponent, "critical_temp": critical_temp, "ratio": ratio}
def _inputs_phrase(inp):
    return f"a superconducting critical temperature calculator with debye temperature {_fmt(inp.get('debye_k'))} kelvin, coupling {_fmt(inp.get('coupling'))} coupling, coulomb repulsion {_fmt(inp.get('coulomb'))} coupling and prefactor {_fmt(inp.get('prefactor'))} factor"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The scaled temperature is the prefactor times the Debye temperature over one point four five, which is {_fmt(res['scaled'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The scaled temperature is the prefactor times the Debye temperature over one point four five, which is {_fmt(res['scaled'])}.", f"The exponent is minus one point zero four times one plus the coupling over the coupling minus the repulsion term, which is {_fmt(res['exponent'])}.", f"The critical temperature is the scaled temperature times the exponential of the exponent, which is {_fmt(res['critical_temp'])}."]
def alt_line(inp, res):
    return f"Check the critical temperature the other way: the scaled temperature times the exponential of the exponent, which is {_fmt(_r5(res['scaled'] * math.exp(res['exponent'])))}."
def alt_agrees(inp, res):
    return abs(res['critical_temp'] - (_r5(res['scaled'] * math.exp(res['exponent'])))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"scaled temperature {_fmt(res['scaled'])}", f"exponent {_fmt(res['exponent'])}", f"critical temperature {_fmt(res['critical_temp'])}", f"temperature ratio {_fmt(res['ratio'])}"]
def seeded_hundred():
    rng = random.Random(1380)
    over = 0
    for _ in range(100):
        debye_k = rng.randrange(10, 1001)
        coupling = rng.randrange(10, 501) / 100
        coulomb = rng.randrange(0, 101) / 100
        prefactor = rng.randrange(10, 501) / 100
        s = calc_compute({'debye_k': debye_k, 'coupling': coupling, 'coulomb': coulomb, 'prefactor': prefactor})
        if s['scaled'] > 2:
            over += 1
    return f'100 seeded superconducting critical temperature calculators: {over} with scaled temperature over two and {100 - over} at or under it.'

inputs = {'debye_k': 400, 'coupling': 0.5, 'coulomb': 0.1, 'prefactor': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

