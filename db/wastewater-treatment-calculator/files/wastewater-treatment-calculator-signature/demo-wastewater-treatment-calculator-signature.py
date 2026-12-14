"""Demo program for the Wastewater Treatment Calculator Database (wastewater-treatment-calculator-signature).
Run: python3 demo-wastewater-treatment-calculator-signature.py
The calculator computes from the numbers given.
"""
# wastewater-treatment-calculator-signature record 1: What A Wastewater Treatment Calculator Is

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
    flow = inp.get("flow_mgd")
    inf = inp.get("influent_bod_mg_l")
    eff = inp.get("effluent_bod_mg_l")
    vol = inp.get("volume_mg")
    if not _is_num(flow) or flow < 0.1 or flow > 100:
        return {"error": "The flow must be a number from one tenth to one hundred."}
    if not _is_num(inf) or inf < 10 or inf > 1000:
        return {"error": "The influent must be a number from ten to one thousand."}
    if not _is_num(eff) or eff < 1 or eff > 100:
        return {"error": "The effluent must be a number from one to one hundred."}
    if not _is_num(vol) or vol < 0.1 or vol > 50:
        return {"error": "The volume must be a number from one tenth to fifty."}
    if eff >= inf:
        return {"error": "The effluent must be below the influent."}
    removal = _r5((inf - eff) / inf * 100)
    load = _r5(inf * flow * 8.34)
    detention = _r5(vol / flow)
    ratio = _r5(eff / inf)
    return {"flow_mgd": flow, "influent_bod_mg_l": inf, "effluent_bod_mg_l": eff,
            "volume_mg": vol, "removal_pct": removal, "bod_load_lbs_per_day": load,
            "detention_days": detention, "effluent_ratio": ratio}
def _inputs_phrase(inp):
    return f"a flow of {_fmt(inp.get('flow_mgd'))} million gallons per day, an influent of {_fmt(inp.get('influent_bod_mg_l'))} milligrams per liter, an effluent of {_fmt(inp.get('effluent_bod_mg_l'))} milligrams per liter, and a volume of {_fmt(inp.get('volume_mg'))} million gallons" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The removal is {_fmt(res['removal_pct'])} percent." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The removal is the influent minus the effluent over the influent times one hundred, which is {_fmt(res['removal_pct'])} percent." , f"The load is the influent times the flow times eight point three four, which is {_fmt(res['bod_load_lbs_per_day'])} pounds per day." , f"The detention is the volume over the flow, which is {_fmt(res['detention_days'])} days, and the effluent ratio is {_fmt(res['effluent_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the removal the other way: one hundred minus the effluent over the influent times one hundred is {_fmt(_r5(100 - inp.get('effluent_bod_mg_l') / inp.get('influent_bod_mg_l') * 100))}, which is the removal." 
def alt_agrees(inp, res):
    return abs(res["removal_pct"] - (100 - inp.get("effluent_bod_mg_l") / inp.get("influent_bod_mg_l") * 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"removal {_fmt(res['removal_pct'])}", f"load {_fmt(res['bod_load_lbs_per_day'])}", f"detention {_fmt(res['detention_days'])}", f"effluent ratio {_fmt(res['effluent_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        flow = rng.randrange(1, 1001) / 10
        inf = rng.randrange(100, 1001)
        eff = rng.randrange(1, 100)
        vol = rng.randrange(1, 501) / 10
        removal = (inf - eff) / inf * 100
        if removal > 90:
            over += 1
    return f'100 seeded plants: {over} remove more than ninety percent and {100 - over} remove less.'

inputs = {'flow_mgd': 5, 'influent_bod_mg_l': 250, 'effluent_bod_mg_l': 25, 'volume_mg': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

