"""Demo program for the Multi-Scale Forecasting Engine Database (multi-scale-forecasting-engine-signature).
Run: python3 demo-multi-scale-forecasting-engine-signature.py
The calculator computes from the numbers given.
"""
# multi-scale-forecasting-engine-signature record 1: What A Multi-Scale Forecasting Engine Is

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
    scales = inp.get("scales")
    horizons = inp.get("horizons")
    models = inp.get("models")
    signals = inp.get("signals")
    if not _is_whole(scales) or scales < 2 or scales > 100:
        return {"error": "The scale count must be a whole number from two to one hundred."}
    if not _is_whole(horizons) or horizons < 2 or horizons > 10000:
        return {"error": "The horizon count must be a whole number from two to ten thousand."}
    if not _is_whole(models) or models < 2 or models > 10000:
        return {"error": "The model count must be a whole number from two to ten thousand."}
    if not _is_whole(signals) or signals < 2 or signals > 100000:
        return {"error": "The signal count must be a whole number from two to one hundred thousand."}
    horizons_per_scale = _r5(inp.get("horizons") / inp.get("scales") if inp.get("scales") > 0 else 0)
    models_per_scale = _r5(inp.get("models") / inp.get("scales") if inp.get("scales") > 0 else 0)
    signals_per_model = _r5(inp.get("signals") / inp.get("models") if inp.get("models") > 0 else 0)
    total_items = _r5(inp.get("models") + inp.get("signals"))
    return {"scales": scales, "horizons": horizons, "models": models, "signals": signals, "horizons_per_scale": horizons_per_scale, "models_per_scale": models_per_scale, "signals_per_model": signals_per_model, "total_items": total_items}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('scales'))}, {_fmt(inp.get('horizons'))}, {_fmt(inp.get('models'))}, and {_fmt(inp.get('signals'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The horizons per scale is {_fmt(res['horizons_per_scale'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The horizons per scale are the horizons over the scales, which is {_fmt(res['horizons_per_scale'])}." , f"The models per scale are the models over the scales, which is {_fmt(res['models_per_scale'])}." , f"The signals per model are the signals over the models, which is {_fmt(res['signals_per_model'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the horizons per scale times the scales gives {_fmt(_r5(res['horizons_per_scale'] * (inp.get('scales'))))} which is the horizon count." 
def alt_agrees(inp, res):
    return abs(_r5(res['horizons_per_scale'] * (inp.get('scales'))) - (inp.get('horizons'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"horizons per scale {_fmt(res['horizons_per_scale'])}", f"models per scale {_fmt(res['models_per_scale'])}", f"signals per model {_fmt(res['signals_per_model'])}", f"total items {_fmt(res['total_items'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'scales': rng.randrange(2, 101), 'horizons': rng.randrange(2, 10001), 'models': rng.randrange(2, 10001), 'signals': rng.randrange(2, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["horizons_per_scale"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a horizons per scale above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'scales': 6, 'horizons': 60, 'models': 120, 'signals': 600}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

