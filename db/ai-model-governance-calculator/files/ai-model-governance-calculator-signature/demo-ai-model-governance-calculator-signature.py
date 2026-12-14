"""Demo program for the AI Model Governance Calculator Database (ai-model-governance-calculator-signature).
Run: python3 demo-ai-model-governance-calculator-signature.py
The calculator computes from the numbers given.
"""
# ai-model-governance-calculator-signature record 1: What An AI Model Governance Calculator Is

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
    models = inp.get("models")
    audits = inp.get("audits")
    viols = inp.get("violations")
    if not _is_whole(models) or models < 1 or models > 10000:
        return {"error": "The models must be a whole number from one to ten thousand."}
    if not _is_whole(audits) or audits < 0 or audits > 1000:
        return {"error": "The audits must be a whole number from zero to one thousand."}
    if not _is_whole(viols) or viols < 0 or viols > 1000:
        return {"error": "The violations must be a whole number from zero to one thousand."}
    apm = _r5(audits / models)
    rate = _r5(viols / audits * 100) if audits > 0 else 0.0
    compliance = _r5(100 - rate)
    score = _r5((audits + 1) / (models + 1) * 100)
    return {"models": models, "audits": audits, "violations": viols,
            "audits_per_model": apm, "violation_rate": rate,
            "compliance": compliance, "governance_score": score}
def _inputs_phrase(inp):
    return f"a registry with {_fmt(inp.get('models'))} models, {_fmt(inp.get('audits'))} audits, and {_fmt(inp.get('violations'))} violations" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The audits per model are {_fmt(inp.get('audits'))} over {_fmt(inp.get('models'))}, which is {_fmt(res['audits_per_model'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The audits per model are {_fmt(inp.get('audits'))} over {_fmt(inp.get('models'))}, which is {_fmt(res['audits_per_model'])}." , f"The violation rate is {_fmt(inp.get('violations'))} over {_fmt(inp.get('audits'))} times one hundred, which is {_fmt(res['violation_rate'])}." , f"The compliance is one hundred minus {_fmt(res['violation_rate'])}, which is {_fmt(res['compliance'])}." ]
def alt_line(inp, res):
    return f"Check the compliance the other way: one hundred minus the violation rate is {_fmt(_r5(100 - res['violation_rate']))}, which is the compliance." 
def alt_agrees(inp, res):
    return abs(res["compliance"] - (100 - res["violation_rate"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"audits per model {_fmt(res['audits_per_model'])}", f"violation rate {_fmt(res['violation_rate'])}", f"compliance {_fmt(res['compliance'])}", f"governance score {_fmt(res['governance_score'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"models": rng.randrange(1, 10001), "audits": rng.randrange(0, 1001), "violations": rng.randrange(0, 1001)}
        res = calc_compute(inp)
        if res["compliance"] > 90:
            over += 1
    return f'100 seeded AI model governance calculators: {over} over ninety percent compliance and {100 - over} at or under ninety percent compliance.'

inputs = {'models': 100, 'audits': 50, 'violations': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

