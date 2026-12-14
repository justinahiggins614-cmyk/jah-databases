"""Demo program for the Drug Interaction Modeling Calculator Database (drug-interaction-modeling-calculator-signature).
Run: python3 demo-drug-interaction-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# drug-interaction-modeling-calculator-signature record 1: What A Drug Interaction Modeling Calculator Is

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
    base = inp.get("baseline_conc")
    inh = inp.get("inhibitor_pct")
    ind = inp.get("inducer_pct")
    if not _is_num(base) or base <= 0 or base > 10000:
        return {"error": "The baseline concentration must be a number greater than zero and no more than ten thousand."}
    if not _is_num(inh) or inh < 0 or inh > 100:
        return {"error": "The inhibitor must be a number from zero to one hundred."}
    if not _is_num(ind) or ind < 0 or ind > 100:
        return {"error": "The inducer must be a number from zero to one hundred."}
    inf = _r5(1 + inh / 100)
    indf = _r5(1 - ind / 100)
    adj = _r5(base * inf * indf)
    ch = _r5((adj - base) / base * 100)
    return {"baseline_conc": base, "inhibitor_pct": inh, "inducer_pct": ind,
            "inhibition_factor": inf, "induction_factor": indf,
            "adjusted_conc": adj, "change_pct": ch}
def _inputs_phrase(inp):
    return f"a baseline concentration of {_fmt(inp.get('baseline_conc'))} with an inhibitor of {_fmt(inp.get('inhibitor_pct'))} percent and an inducer of {_fmt(inp.get('inducer_pct'))} percent" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The inhibition factor is one plus {_fmt(inp.get('inhibitor_pct'))} over one hundred, which is {_fmt(res['inhibition_factor'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The inhibition factor is one plus {_fmt(inp.get('inhibitor_pct'))} over one hundred, which is {_fmt(res['inhibition_factor'])}." , f"The induction factor is one minus {_fmt(inp.get('inducer_pct'))} over one hundred, which is {_fmt(res['induction_factor'])}." , f"The adjusted concentration is {_fmt(inp.get('baseline_conc'))} times {_fmt(res['inhibition_factor'])} times {_fmt(res['induction_factor'])}, which is {_fmt(res['adjusted_conc'])}." ]
def alt_line(inp, res):
    return f"Check the adjusted level the other way: the adjusted concentration over the baseline is {_fmt(_r5(res['adjusted_conc'] / res['baseline_conc']))}, near the two factors multiplied." 
def alt_agrees(inp, res):
    return abs(res["adjusted_conc"] / res["baseline_conc"] - res["inhibition_factor"] * res["induction_factor"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"inhibition factor {_fmt(res['inhibition_factor'])}", f"induction factor {_fmt(res['induction_factor'])}", f"adjusted concentration {_fmt(res['adjusted_conc'])}", f"change {_fmt(res['change_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inh = rng.randrange(0, 10001) / 100
        ind = rng.randrange(0, 10001) / 100
        if (1 + inh / 100) * (1 - ind / 100) > 1:
            over += 1
    return f'100 seeded pairs: {over} with a net lift and {100 - over} with no net lift.'

inputs = {'baseline_conc': 100, 'inhibitor_pct': 50, 'inducer_pct': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

