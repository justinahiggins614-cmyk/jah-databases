"""Demo program for the Ecological Risk Assessment Calculator Database (ecological-risk-assessment-calculator-signature).
Run: python3 demo-ecological-risk-assessment-calculator-signature.py
The calculator computes from the numbers given.
"""
# ecological-risk-assessment-calculator-signature record 1: What An Ecological Risk Assessment Calculator Is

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
    ex = inp.get("exposure")
    ne = inp.get("noeffect")
    sp = inp.get("species")
    af = inp.get("affected")
    if not _is_num(ex) or ex < 0 or ex > 1000:
        return {"error": "The exposure must be a number from zero to one thousand."}
    if not _is_num(ne) or ne < 0 or ne > 1000:
        return {"error": "The no-effect level must be a number from zero to one thousand."}
    if not _is_num(sp) or sp < 0 or sp > 1000:
        return {"error": "The species count must be a number from zero to one thousand."}
    if not _is_num(af) or af < 0 or af > 100:
        return {"error": "The affected share must be a number from zero to one hundred."}
    if ne == 0:
        return {"exposure": ex, "noeffect": ne, "species": sp, "affected": af,
                "rq": 0, "risk_pct": 0, "affected_species": 0}
    rq = _r5(ex / ne)
    risk_pct = _r5(rq * 100)
    affected_species = _r5(sp * af / 100)
    return {"exposure": ex, "noeffect": ne, "species": sp, "affected": af,
            "rq": rq, "risk_pct": risk_pct, "affected_species": affected_species}
def _inputs_phrase(inp):
    return f"an exposure of {_fmt(inp.get('exposure'))}, a no-effect level of {_fmt(inp.get('noeffect'))}, a species count of {_fmt(inp.get('species'))}, and an affected share of {_fmt(inp.get('affected'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The risk quotient is the exposure over the no-effect level, which is {_fmt(res['rq'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The risk quotient is the exposure over the no-effect level, which is {_fmt(res['rq'])}." , f"The risk in percent is the risk quotient times one hundred, which is {_fmt(res['risk_pct'])}." , f"The affected species are the species count times the affected share over one hundred, which is {_fmt(res['affected_species'])}." ]
def alt_line(inp, res):
    return f"Check the risk in percent the other way: the risk quotient times one hundred is {_fmt(_r5(res['rq'] * 100))}, which is the risk in percent." 
def alt_agrees(inp, res):
    return abs(res["risk_pct"] - _r5(res["rq"] * 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"risk quotient {_fmt(res['rq'])}", f"risk in percent {_fmt(res['risk_pct'])}", f"affected species {_fmt(res['affected_species'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'exposure': 5, 'noeffect': 10, 'species': 100, 'affected': 20}
    ref = calc_compute(tb)['rq']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'exposure': round(rng.uniform(0, 1000), 2), 'noeffect': round(rng.uniform(0, 1000), 2), 'species': rng.randrange(0, 1001), 'affected': round(rng.uniform(0, 100), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['rq'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a risk quotient above the textbook set and {100 - over} give one at or below it.'

inputs = {'exposure': 5, 'noeffect': 10, 'species': 100, 'affected': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

