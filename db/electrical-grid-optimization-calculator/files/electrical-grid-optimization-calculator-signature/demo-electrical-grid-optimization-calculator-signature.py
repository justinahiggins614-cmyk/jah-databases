"""Demo program for the Electrical Grid Optimization Calculator Database (electrical-grid-optimization-calculator-signature).
Run: python3 demo-electrical-grid-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# electrical-grid-optimization-calculator-signature record 1: What An Electrical Grid Optimization Calculator Is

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
    gen1_mw = inp.get("gen1_mw")
    cost1_per_mwh = inp.get("cost1_per_mwh")
    gen2_mw = inp.get("gen2_mw")
    cost2_per_mwh = inp.get("cost2_per_mwh")
    loss_mw = inp.get("loss_mw")
    if not _is_num(gen1_mw) or gen1_mw < 0 or gen1_mw > 10000:
        return {"error": "The generator one output must be a number from zero to ten thousand."}
    if not _is_num(cost1_per_mwh) or cost1_per_mwh <= 0 or cost1_per_mwh > 1000:
        return {"error": "The generator one cost must be a number greater than zero and no more than one thousand."}
    if not _is_num(gen2_mw) or gen2_mw < 0 or gen2_mw > 10000:
        return {"error": "The generator two output must be a number from zero to ten thousand."}
    if not _is_num(cost2_per_mwh) or cost2_per_mwh <= 0 or cost2_per_mwh > 1000:
        return {"error": "The generator two cost must be a number greater than zero and no more than one thousand."}
    if not _is_num(loss_mw) or loss_mw < 0 or loss_mw > 1000:
        return {"error": "The line loss must be a number from zero to one thousand."}
    total_gen_mw = _r5(gen1_mw + gen2_mw)
    total_cost = _r5(gen1_mw * cost1_per_mwh + gen2_mw * cost2_per_mwh)
    avg_cost_per_mwh = _r5(total_cost / total_gen_mw) if total_gen_mw > 0 else 0.0
    efficiency_pct = _r5((total_gen_mw - loss_mw) / total_gen_mw * 100) if total_gen_mw > 0 else 0.0
    return {"gen1_mw": gen1_mw, "cost1_per_mwh": cost1_per_mwh, "gen2_mw": gen2_mw, "cost2_per_mwh": cost2_per_mwh, "loss_mw": loss_mw, "total_gen_mw": total_gen_mw, "total_cost": total_cost, "avg_cost_per_mwh": avg_cost_per_mwh, "efficiency_pct": efficiency_pct}
def _inputs_phrase(inp):
    return f"a electrical grid optimization with {_fmt(inp.get('gen1_mw'))} megawatts, {_fmt(inp.get('cost1_per_mwh'))} per megawatt-hour, {_fmt(inp.get('gen2_mw'))} megawatts, {_fmt(inp.get('cost2_per_mwh'))} per megawatt-hour and {_fmt(inp.get('loss_mw'))} megawatts" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total generation is the generator one output plus the generator two output, which is {_fmt(res['total_gen_mw'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total generation is the generator one output plus the generator two output, which is {_fmt(res['total_gen_mw'])}" , f"The total cost is the generator one output times its cost plus the generator two output times its cost, which is {_fmt(res['total_cost'])}" , f"The average cost is the total cost over the total generation, or zero at zero generation, which is {_fmt(res['avg_cost_per_mwh'])}" ]
def alt_line(inp, res):
    return f"Check the efficiency the other way: the total generation minus the loss over the total generation times a hundred is {_fmt(_r5((res['total_gen_mw'] - res['loss_mw']) / res['total_gen_mw'] * 100)) if res['total_gen_mw'] > 0 else '0'}, which is the efficiency." 
def alt_agrees(inp, res):
    return (res["total_gen_mw"] == 0) or (abs(res["efficiency_pct"] - (res["total_gen_mw"] - res["loss_mw"]) / res["total_gen_mw"] * 100) <= 0.00001)
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total generation {_fmt(res['total_gen_mw'])}", f"total cost {_fmt(res['total_cost'])}", f"average cost {_fmt(res['avg_cost_per_mwh'])}", f"efficiency {_fmt(res['efficiency_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['gen1_mw'] = rng.randrange(int(0 * 100), int(10000 * 100) + 1) / 100.0
        d['cost1_per_mwh'] = rng.randrange(int(0.1 * 100), int(1000 * 100) + 1) / 100.0
        d['gen2_mw'] = rng.randrange(int(0 * 100), int(10000 * 100) + 1) / 100.0
        d['cost2_per_mwh'] = rng.randrange(int(0.1 * 100), int(1000 * 100) + 1) / 100.0
        d['loss_mw'] = rng.randrange(int(0 * 100), int(1000 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['total_gen_mw'] > 300.0:
            over += 1
    return f'100 seeded electrical grid optimization: {over} with total generation over {_fmt(300.0)} and {100 - over} at or under it.'

inputs = {'gen1_mw': 100, 'cost1_per_mwh': 50, 'gen2_mw': 200, 'cost2_per_mwh': 30, 'loss_mw': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

