"""Demo program for the Unified Physics Model Explorer Database (unified-physics-model-explorer-signature).
Run: python3 demo-unified-physics-model-explorer-signature.py
The calculator computes from the numbers given.
"""
# unified-physics-model-explorer-signature record 1: What An Unified Physics Model Explorer Is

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
    theories = inp.get("theories")
    predictions = inp.get("predictions")
    matches = inp.get("matches")
    if not _is_whole(models) or models < 2 or models > 100:
        return {"error": "The model count must be a whole number from two to one hundred."}
    if not _is_whole(theories) or theories < 2 or theories > 1000:
        return {"error": "The theory count must be a whole number from two to one thousand."}
    if not _is_whole(predictions) or predictions < 0 or predictions > 100000:
        return {"error": "The prediction count must be a whole number from zero to one hundred thousand."}
    if not _is_whole(matches) or matches < 0 or matches > 100000:
        return {"error": "The match count must be a whole number from zero to one hundred thousand."}
    theories_per_model = _r5(inp.get("theories") / inp.get("models") if inp.get("models") > 0 else 0)
    predictions_per_theory = _r5(inp.get("predictions") / inp.get("theories") if inp.get("theories") > 0 else 0)
    match_rate = _r5(inp.get("matches") / inp.get("predictions") * 100 if inp.get("predictions") > 0 else 0)
    total_ideas = _r5(inp.get("models") + inp.get("theories"))
    return {"models": models, "theories": theories, "predictions": predictions, "matches": matches, "theories_per_model": theories_per_model, "predictions_per_theory": predictions_per_theory, "match_rate": match_rate, "total_ideas": total_ideas}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('models'))}, {_fmt(inp.get('theories'))}, {_fmt(inp.get('predictions'))}, and {_fmt(inp.get('matches'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The theories per model is {_fmt(res['theories_per_model'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The theories per model are the theories over the models, which is {_fmt(res['theories_per_model'])}." , f"The predictions per theory are the predictions over the theories, which is {_fmt(res['predictions_per_theory'])}." , f"The match rate is the matches over the predictions, times one hundred, which is {_fmt(res['match_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the theories per model times the models gives {_fmt(_r5(res['theories_per_model'] * (inp.get('models'))))} which is the theory count." 
def alt_agrees(inp, res):
    return abs(_r5(res['theories_per_model'] * (inp.get('models'))) - (inp.get('theories'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"theories per model {_fmt(res['theories_per_model'])}", f"predictions per theory {_fmt(res['predictions_per_theory'])}", f"match rate {_fmt(res['match_rate'])}", f"total ideas {_fmt(res['total_ideas'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'models': rng.randrange(2, 101), 'theories': rng.randrange(2, 1001), 'predictions': rng.randrange(0, 100001), 'matches': rng.randrange(0, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["theories_per_model"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a theories per model above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'models': 10, 'theories': 100, 'predictions': 10000, 'matches': 8000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

