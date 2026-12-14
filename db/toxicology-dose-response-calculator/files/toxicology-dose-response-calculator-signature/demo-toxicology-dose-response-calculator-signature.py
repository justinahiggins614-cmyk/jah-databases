"""Demo program for the Toxicology Dose Response Calculator Database (toxicology-dose-response-calculator-signature).
Run: python3 demo-toxicology-dose-response-calculator-signature.py
The calculator computes from the numbers given.
"""
# toxicology-dose-response-calculator-signature record 1: What A Toxicology Dose Response Calculator Is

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
    dose = inp.get("dose")
    ec = inp.get("ec50")
    n = inp.get("hill_n")
    emax = inp.get("emax")
    if not _is_num(dose) or dose <= 0 or dose > 10000:
        return {"error": "The dose must be a number greater than zero and no more than ten thousand."}
    if not _is_num(ec) or ec <= 0 or ec > 10000:
        return {"error": "The half-maximal dose must be a number greater than zero and no more than ten thousand."}
    if not _is_num(n) or n <= 0 or n > 5:
        return {"error": "The Hill coefficient must be a number greater than zero and no more than five."}
    if not _is_num(emax) or emax <= 0 or emax > 200:
        return {"error": "The maximum response must be a number greater than zero and no more than two hundred."}
    dn = dose ** n
    en = ec ** n
    response = _r5(emax * dn / (en + dn))
    ratio = _r5(dose / ec)
    log_ratio = _r5(math.log10(dose / ec))
    pct = _r5(response / emax * 100)
    return {"dose": dose, "ec50": ec, "hill_n": n, "emax": emax,
            "response": response, "dose_ratio": ratio,
            "log_dose_ratio": log_ratio, "response_pct": pct}
def _inputs_phrase(inp):
    return f"a dose of {_fmt(inp.get('dose'))} against a half-maximal dose of {_fmt(inp.get('ec50'))} with a Hill coefficient of {_fmt(inp.get('hill_n'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The response is {_fmt(inp.get('emax'))} times {_fmt(inp.get('dose'))} to the Hill power over the sum of the two powers, which is {_fmt(res['response'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The dose ratio is {_fmt(inp.get('dose'))} over {_fmt(inp.get('ec50'))}, which is {_fmt(res['dose_ratio'])}." , f"The response is {_fmt(inp.get('emax'))} times the dose power over the sum of the dose power and the half-maximal power, which is {_fmt(res['response'])}." , f"The share is {_fmt(res['response'])} over {_fmt(inp.get('emax'))} times one hundred, which is {_fmt(res['response_pct'])}." ]
def alt_line(inp, res):
    return f"Check the share the other way: the response over the maximum times one hundred is {_fmt(_r5(res['response'] / res['emax'] * 100))}, which is the share." 
def alt_agrees(inp, res):
    return abs(res["response"] / res["emax"] * 100 - res["response_pct"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"response {_fmt(res['response'])}", f"dose ratio {_fmt(res['dose_ratio'])}", f"log dose ratio {_fmt(res['log_dose_ratio'])}", f"response share {_fmt(res['response_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(1, 10001)
        e = rng.randrange(1, 10001)
        if d > e:
            over += 1
    return f'100 seeded pairs: {over} with a dose over the half-maximal dose and {100 - over} at or under it.'

inputs = {'dose': 10, 'ec50': 10, 'hill_n': 1, 'emax': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

