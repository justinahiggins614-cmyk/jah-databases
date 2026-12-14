"""Demo program for the Molecular Diagnostics Calculator Database (molecular-diagnostics-calculator-signature).
Run: python3 demo-molecular-diagnostics-calculator-signature.py
The calculator computes from the numbers given.
"""
# molecular-diagnostics-calculator-signature record 1: What A Molecular Diagnostics Calculator Is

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
    se = inp.get("sensitivity")
    sp = inp.get("specificity")
    p = inp.get("prevalence")
    if not _is_num(se) or se <= 0 or se >= 1:
        return {"error": "The sensitivity must be a number greater than zero and less than one."}
    if not _is_num(sp) or sp <= 0 or sp >= 1:
        return {"error": "The specificity must be a number greater than zero and less than one."}
    if not _is_num(p) or p <= 0 or p >= 1:
        return {"error": "The prevalence must be a number greater than zero and less than one."}
    ppv = _r5(se * p / (se * p + (1 - sp) * (1 - p)))
    npv = _r5(sp * (1 - p) / (sp * (1 - p) + (1 - se) * p))
    acc = _r5(se * p + sp * (1 - p))
    lr = _r5(se / (1 - sp))
    return {"sensitivity": se, "specificity": sp, "prevalence": p,
            "ppv": ppv, "npv": npv,
            "accuracy": acc, "likelihood_ratio": lr}
def _inputs_phrase(inp):
    return f"a test with a sensitivity of {_fmt(inp.get('sensitivity'))}, a specificity of {_fmt(inp.get('specificity'))}, and a prevalence of {_fmt(inp.get('prevalence'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The positive predictive value is {_fmt(inp.get('sensitivity'))} times {_fmt(inp.get('prevalence'))} over that plus one minus {_fmt(inp.get('specificity'))} times one minus {_fmt(inp.get('prevalence'))}, which is {_fmt(res['ppv'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The positive predictive value is {_fmt(inp.get('sensitivity'))} times {_fmt(inp.get('prevalence'))} over that plus one minus {_fmt(inp.get('specificity'))} times one minus {_fmt(inp.get('prevalence'))}, which is {_fmt(res['ppv'])}." , f"The accuracy is {_fmt(inp.get('sensitivity'))} times {_fmt(inp.get('prevalence'))} plus {_fmt(inp.get('specificity'))} times one minus {_fmt(inp.get('prevalence'))}, which is {_fmt(res['accuracy'])}." , f"The likelihood ratio is {_fmt(inp.get('sensitivity'))} over one minus {_fmt(inp.get('specificity'))}, which is {_fmt(res['likelihood_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the accuracy the other way: the sensitivity times the prevalence plus the specificity times one minus the prevalence is {_fmt(_r5(res['sensitivity'] * res['prevalence'] + res['specificity'] * (1 - res['prevalence'])))}, which is the accuracy." 
def alt_agrees(inp, res):
    return abs(res["accuracy"] - (res["sensitivity"] * res["prevalence"] + res["specificity"] * (1 - res["prevalence"]))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"positive predictive value {_fmt(res['ppv'])}", f"negative predictive value {_fmt(res['npv'])}", f"accuracy {_fmt(res['accuracy'])}", f"likelihood ratio {_fmt(res['likelihood_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        se = rng.randrange(1, 100) / 100
        sp = rng.randrange(1, 100) / 100
        if se / (1 - sp) > 1:
            over += 1
    return f'100 seeded tests: {over} with a likelihood ratio over one and {100 - over} at or under it.'

inputs = {'sensitivity': 0.4, 'specificity': 0.4, 'prevalence': 0.05}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

