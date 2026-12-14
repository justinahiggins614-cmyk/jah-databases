"""Demo program for the Aquaculture Production Calculator Database (aquaculture-production-calculator-signature).
Run: python3 demo-aquaculture-production-calculator-signature.py
The calculator computes from the numbers given.
"""
# aquaculture-production-calculator-signature record 1: What An Aquaculture Production Calculator Is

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
    stocked = inp.get("stocked")
    surv = inp.get("survival_pct")
    hwt = inp.get("harvest_weight_kg")
    feed = inp.get("feed_kg")
    iwt = inp.get("initial_weight_kg")
    if not _is_whole(stocked) or stocked < 100 or stocked > 10000000:
        return {"error": "The stocked fish must be a whole number from one hundred to ten million."}
    if not _is_num(surv) or surv < 0.1 or surv > 100:
        return {"error": "The survival must be a number from one tenth to one hundred."}
    if not _is_num(hwt) or hwt < 0.01 or hwt > 100:
        return {"error": "The harvest weight must be a number from one hundredth to one hundred."}
    if not _is_num(feed) or feed < 0 or feed > 10000000:
        return {"error": "The feed must be a number from zero to ten million."}
    if not _is_num(iwt) or iwt < 0.001 or iwt > 100:
        return {"error": "The initial weight must be a number from one thousandth to one hundred."}
    harvested = _r5(stocked * surv / 100)
    production = _r5(harvested * hwt)
    initial = _r5(stocked * iwt)
    gain = _r5(production - initial)
    fcr = _r5(feed / production)
    return {"stocked": int(stocked), "survival_pct": surv,
            "harvest_weight_kg": hwt, "feed_kg": feed,
            "initial_weight_kg": iwt, "harvested": harvested,
            "production_kg": production, "initial_biomass_kg": initial,
            "gain_kg": gain, "fcr": fcr}
def _inputs_phrase(inp):
    return f"a pond stocked with {_fmt(inp.get('stocked'))} fish at {_fmt(inp.get('survival_pct'))} percent survival, fed {_fmt(inp.get('feed_kg'))} kilograms" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The harvested fish is {_fmt(inp.get('stocked'))} times {_fmt(inp.get('survival_pct'))} over one hundred, which is {_fmt(res['harvested'])} fish." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The harvested fish is {_fmt(inp.get('stocked'))} times {_fmt(inp.get('survival_pct'))} over one hundred, which is {_fmt(res['harvested'])} fish." , f"The production is {_fmt(res['harvested'])} times {_fmt(inp.get('harvest_weight_kg'))}, which is {_fmt(res['production_kg'])} kilograms." , f"The feed conversion ratio is {_fmt(inp.get('feed_kg'))} over {_fmt(res['production_kg'])}, which is {_fmt(res['fcr'])}." ]
def alt_line(inp, res):
    return f"Check the harvested fish the other way: the harvested fish over the stocked fish times one hundred is {_fmt(_r5(res['harvested'] / res['stocked'] * 100))}, which is the survival percent." 
def alt_agrees(inp, res):
    return abs(res["harvested"] / res["stocked"] * 100 - res["survival_pct"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"harvested fish {_fmt(res['harvested'])}", f"production {_fmt(res['production_kg'])}", f"initial biomass {_fmt(res['initial_biomass_kg'])}", f"gain {_fmt(res['gain_kg'])}", f"feed conversion ratio {_fmt(res['fcr'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(100, 10000001)
        if s > 10000:
            over += 1
    return f'100 seeded ponds: {over} stocked with over ten thousand fish and {100 - over} at or under it.'

inputs = {'stocked': 10000, 'survival_pct': 40, 'harvest_weight_kg': 2, 'feed_kg': 30000, 'initial_weight_kg': 0.1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

