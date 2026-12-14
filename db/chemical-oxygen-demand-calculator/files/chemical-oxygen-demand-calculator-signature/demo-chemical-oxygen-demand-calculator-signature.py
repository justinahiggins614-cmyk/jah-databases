"""Demo program for the Chemical Oxygen Demand Calculator Database (chemical-oxygen-demand-calculator-signature).
Run: python3 demo-chemical-oxygen-demand-calculator-signature.py
The calculator computes from the numbers given.
"""
# chemical-oxygen-demand-calculator-signature record 1: What A Chemical Oxygen Demand Calculator Is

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
    blank = inp.get("blank_ml")
    st = inp.get("sample_ml_titrant")
    N = inp.get("normality")
    vol = inp.get("sample_volume_ml")
    bod = inp.get("bod5")
    if not _is_num(blank) or blank < 0 or blank > 100:
        return {"error": "The blank titration must be a number from zero to one hundred."}
    if not _is_num(st) or st < 0 or st > 100 or st > blank:
        return {"error": "The sample titration must be a number from zero to the blank titration."}
    if not _is_num(N) or N < 0.01 or N > 1:
        return {"error": "The normality must be a number from one hundredth to one."}
    if not _is_num(vol) or vol < 1 or vol > 1000:
        return {"error": "The sample volume must be a number from one to one thousand."}
    if not _is_num(bod) or bod < 0 or bod > 1000:
        return {"error": "The five-day demand must be a number from zero to one thousand."}
    used = _r5(blank - st)
    cod = _r5(used * N * 8000 / vol)
    ratio = _r5(cod / bod) if bod > 0 else 0.0
    return {"blank_ml": blank, "sample_ml_titrant": st, "normality": N, "sample_volume_ml": vol,
            "bod5": bod, "titrant_used": used, "cod": cod, "cod_bod_ratio": ratio}
def _inputs_phrase(inp):
    return f"a blank titration of {_fmt(inp.get('blank_ml'))} and a sample titration of {_fmt(inp.get('sample_ml_titrant'))} at normality {_fmt(inp.get('normality'))} in a sample of {_fmt(inp.get('sample_volume_ml'))} millilitres with a five-day demand of {_fmt(inp.get('bod5'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The chemical demand is the titrant used times the normality times eight thousand over the sample volume, which is {_fmt(res['cod'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The titrant used is the blank titration {_fmt(inp.get('blank_ml'))} minus the sample titration {_fmt(inp.get('sample_ml_titrant'))}, which is {_fmt(res['titrant_used'])}." , f"The chemical demand is the titrant used times the normality {_fmt(inp.get('normality'))} times eight thousand over the sample volume {_fmt(inp.get('sample_volume_ml'))}, which is {_fmt(res['cod'])}." , f"The ratio is the chemical demand {_fmt(res['cod'])} over the five-day demand {_fmt(inp.get('bod5'))}, which is {_fmt(res['cod_bod_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the chemical demand the other way: the chemical demand times the sample volume over eight thousand is {_fmt(_r5(res['cod'] * res['sample_volume_ml'] / 8000))}, and the titrant used times the normality is {_fmt(_r5(res['titrant_used'] * res['normality']))}." 
def alt_agrees(inp, res):
    return abs(_r5(res["cod"] * res["sample_volume_ml"] / 8000) - _r5(res["titrant_used"] * res["normality"])) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"titrant used {_fmt(res['titrant_used'])}", f"chemical oxygen demand {_fmt(res['cod'])}", f"demand ratio {_fmt(res['cod_bod_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        blank = rng.randrange(101, 10001) / 100
        st = blank * rng.randrange(10, 90) / 100
        N = rng.randrange(1, 101) / 100
        vol = rng.randrange(100, 100001) / 100
        if _r5(_r5(blank - st) * N * 8000 / vol) > 500:
            over += 1
    return f'100 seeded samples: {over} with a chemical demand over five hundred and {100 - over} at or under it.'

inputs = {'blank_ml': 25, 'sample_ml_titrant': 10, 'normality': 0.25, 'sample_volume_ml': 50, 'bod5': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

