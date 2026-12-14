"""Demo program for the Alternative Model Comparison Calculator Database (alternative-model-comparison-calculator-signature).
Run: python3 demo-alternative-model-comparison-calculator-signature.py
The calculator computes from the numbers given.
"""
# alternative-model-comparison-calculator-signature record 1: What An Alternative Model Comparison Calculator Is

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
    metrics = inp.get("metrics")
    tests = inp.get("tests")
    winners = inp.get("winners")
    if not _is_whole(models) or models < 2 or models > 1000:
        return {"error": "The model count must be a whole number from two to one thousand."}
    if not _is_whole(metrics) or metrics < 2 or metrics > 10000:
        return {"error": "The metric count must be a whole number from two to ten thousand."}
    if not _is_whole(tests) or tests < 2 or tests > 100000:
        return {"error": "The test count must be a whole number from two to one hundred thousand."}
    if not _is_whole(winners) or winners < 2 or winners > 1000:
        return {"error": "The winner count must be a whole number from two to one thousand."}
    metrics_per_model = _r5(inp.get("metrics") / inp.get("models") if inp.get("models") > 0 else 0)
    tests_per_model = _r5(inp.get("tests") / inp.get("models") if inp.get("models") > 0 else 0)
    win_rate = _r5(inp.get("winners") / inp.get("models") * 100 if inp.get("models") > 0 else 0)
    total_checks = _r5(inp.get("metrics") + inp.get("tests"))
    return {"models": models, "metrics": metrics, "tests": tests, "winners": winners, "metrics_per_model": metrics_per_model, "tests_per_model": tests_per_model, "win_rate": win_rate, "total_checks": total_checks}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('models'))}, {_fmt(inp.get('metrics'))}, {_fmt(inp.get('tests'))}, and {_fmt(inp.get('winners'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The metrics per model is {_fmt(res['metrics_per_model'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The metrics per model are the metrics over the models, which is {_fmt(res['metrics_per_model'])}." , f"The tests per model are the tests over the models, which is {_fmt(res['tests_per_model'])}." , f"The win rate is the winners over the models, times one hundred, which is {_fmt(res['win_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the metrics per model times the models gives {_fmt(_r5(res['metrics_per_model'] * (inp.get('models'))))} which is the metric count." 
def alt_agrees(inp, res):
    return abs(_r5(res['metrics_per_model'] * (inp.get('models'))) - (inp.get('metrics'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"metrics per model {_fmt(res['metrics_per_model'])}", f"tests per model {_fmt(res['tests_per_model'])}", f"win rate {_fmt(res['win_rate'])}", f"total checks {_fmt(res['total_checks'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'models': rng.randrange(2, 1001), 'metrics': rng.randrange(2, 10001), 'tests': rng.randrange(2, 100001), 'winners': rng.randrange(2, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["metrics_per_model"] > 5.0:
            over += 1
    return f'100 seeded sets: {over} have a metrics per model above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'models': 8, 'metrics': 40, 'tests': 160, 'winners': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

