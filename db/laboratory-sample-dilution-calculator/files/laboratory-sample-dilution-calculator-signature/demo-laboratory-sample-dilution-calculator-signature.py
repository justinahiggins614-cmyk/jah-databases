"""Demo program for the Laboratory Sample Dilution Calculator Database (laboratory-sample-dilution-calculator-signature).
Run: python3 demo-laboratory-sample-dilution-calculator-signature.py
The calculator computes from the numbers given.
"""
# laboratory-sample-dilution-calculator-signature record 1: What A Laboratory Sample Dilution Calculator Is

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
    c1 = inp.get("stock_conc")
    c2 = inp.get("target_conc")
    v2 = inp.get("final_volume")
    aliq = inp.get("aliquots")
    if not _is_num(c1) or c1 <= 0 or c1 > 1000000:
        return {"error": "The stock concentration must be a number greater than zero and no more than one million."}
    if not _is_num(c2) or c2 <= 0 or c2 > 1000000:
        return {"error": "The target concentration must be a number greater than zero and no more than one million."}
    if c2 > c1:
        return {"error": "The target concentration must not exceed the stock concentration."}
    if not _is_num(v2) or v2 <= 0 or v2 > 1000000:
        return {"error": "The final volume must be a number greater than zero and no more than one million."}
    if not _is_whole(aliq) or aliq < 1 or aliq > 100000:
        return {"error": "The aliquots must be a whole number from one to one hundred thousand."}
    df = _r5(c1 / c2)
    stock = _r5(v2 * c2 / c1)
    dil = _r5(v2 - stock)
    vpa = _r5(v2 / aliq)
    return {"stock_conc": c1, "target_conc": c2,
            "final_volume": v2, "aliquots": int(aliq),
            "dilution_factor": df, "stock_volume": stock,
            "diluent_volume": dil, "volume_per_aliquot": vpa}
def _inputs_phrase(inp):
    return f"a laboratory dilution of stock {_fmt(inp.get('stock_conc'))} to target {_fmt(inp.get('target_conc'))} in final volume {_fmt(inp.get('final_volume'))} over {_fmt(inp.get('aliquots'))} aliquots" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The dilution factor is {_fmt(inp.get('stock_conc'))} over {_fmt(inp.get('target_conc'))}, which is {_fmt(res['dilution_factor'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The dilution factor is {_fmt(inp.get('stock_conc'))} over {_fmt(inp.get('target_conc'))}, which is {_fmt(res['dilution_factor'])}." , f"The stock volume is {_fmt(inp.get('final_volume'))} times {_fmt(inp.get('target_conc'))} over {_fmt(inp.get('stock_conc'))}, which is {_fmt(res['stock_volume'])}." , f"The diluent volume is {_fmt(inp.get('final_volume'))} minus {_fmt(res['stock_volume'])}, which is {_fmt(res['diluent_volume'])}." ]
def alt_line(inp, res):
    return f"Check the volumes the other way: the stock volume plus the diluent volume is {_fmt(_r5(res['stock_volume'] + res['diluent_volume']))}, which is the final volume." 
def alt_agrees(inp, res):
    return abs(_r5(res["stock_volume"] + res["diluent_volume"]) - res["final_volume"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"dilution factor {_fmt(res['dilution_factor'])}", f"stock volume {_fmt(res['stock_volume'])}", f"diluent volume {_fmt(res['diluent_volume'])}", f"volume per aliquot {_fmt(res['volume_per_aliquot'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c1 = rng.randrange(1, 100000001) / 100
        c2 = rng.randrange(1, 100000001) / 100
        if c2 <= c1 and c1 / c2 > 10:
            over += 1
    return f'100 seeded dilutions: {over} with a dilution factor over ten and {100 - over} at or under it.'

inputs = {'stock_conc': 100, 'target_conc': 10, 'final_volume': 1000, 'aliquots': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

