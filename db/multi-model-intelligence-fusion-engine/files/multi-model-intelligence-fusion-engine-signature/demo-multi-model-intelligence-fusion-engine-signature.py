"""Demo program for the Multi-Model Intelligence Fusion Engine Database (multi-model-intelligence-fusion-engine-signature).
Run: python3 demo-multi-model-intelligence-fusion-engine-signature.py
The calculator computes from the numbers given.
"""
# multi-model-intelligence-fusion-engine-signature record 1: What A Multi-Model Intelligence Fusion Engine Is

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
    fusions = inp.get("fusions")
    outputs = inp.get("outputs")
    agreed = inp.get("agreed")
    if not _is_whole(models) or models < 2 or models > 1000:
        return {"error": "The model count must be a whole number from two to one thousand."}
    if not _is_whole(fusions) or fusions < 2 or fusions > 10000:
        return {"error": "The fusion count must be a whole number from two to ten thousand."}
    if not _is_whole(outputs) or outputs < 0 or outputs > 100000:
        return {"error": "The output count must be a whole number from zero to one hundred thousand."}
    if not _is_whole(agreed) or agreed < 0 or agreed > 100000:
        return {"error": "The agreed count must be a whole number from zero to one hundred thousand."}
    fusions_per_model = _r5(inp.get("fusions") / inp.get("models") if inp.get("models") > 0 else 0)
    outputs_per_fusion = _r5(inp.get("outputs") / inp.get("fusions") if inp.get("fusions") > 0 else 0)
    agreement_rate = _r5(inp.get("agreed") / inp.get("outputs") * 100 if inp.get("outputs") > 0 else 0)
    total_units = _r5(inp.get("models") + inp.get("fusions"))
    return {"models": models, "fusions": fusions, "outputs": outputs, "agreed": agreed, "fusions_per_model": fusions_per_model, "outputs_per_fusion": outputs_per_fusion, "agreement_rate": agreement_rate, "total_units": total_units}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('models'))}, {_fmt(inp.get('fusions'))}, {_fmt(inp.get('outputs'))}, and {_fmt(inp.get('agreed'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The fusions per model is {_fmt(res['fusions_per_model'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The fusions per model are the fusions over the models, which is {_fmt(res['fusions_per_model'])}." , f"The outputs per fusion are the outputs over the fusions, which is {_fmt(res['outputs_per_fusion'])}." , f"The agreement rate is the agreed over the outputs, times one hundred, which is {_fmt(res['agreement_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the fusions per model times the models gives {_fmt(_r5(res['fusions_per_model'] * (inp.get('models'))))} which is the fusion count." 
def alt_agrees(inp, res):
    return abs(_r5(res['fusions_per_model'] * (inp.get('models'))) - (inp.get('fusions'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"fusions per model {_fmt(res['fusions_per_model'])}", f"outputs per fusion {_fmt(res['outputs_per_fusion'])}", f"agreement rate {_fmt(res['agreement_rate'])}", f"total units {_fmt(res['total_units'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'models': rng.randrange(2, 1001), 'fusions': rng.randrange(2, 10001), 'outputs': rng.randrange(0, 100001), 'agreed': rng.randrange(0, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["fusions_per_model"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a fusions per model above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'models': 10, 'fusions': 1000, 'outputs': 10000, 'agreed': 9000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

