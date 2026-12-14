"""Demo program for the Unexplored Mathematics Mapping Engine Database (unexplored-mathematics-mapping-engine-signature).
Run: python3 demo-unexplored-mathematics-mapping-engine-signature.py
The calculator computes from the numbers given.
"""
# unexplored-mathematics-mapping-engine-signature record 1: What An Unexplored Mathematics Mapping Engine Is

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
    fld = inp.get("fields")
    con = inp.get("conjectures")
    prf = inp.get("proofs")
    if not _is_whole(fld) or fld < 5 or fld > 100:
        return {"error": "The fields must be a whole number from five to one hundred."}
    if not _is_whole(con) or con < 10 or con > 1000:
        return {"error": "The conjectures must be a whole number from ten to one thousand."}
    if not _is_whole(prf) or prf < 0 or prf > 500:
        return {"error": "The proofs must be a whole number from zero to five hundred."}
    per_field = _r5(con / fld)
    rate = _r5(prf / con * 100)
    unproven = con - prf
    density = _r5(con / fld * prf / con)
    return {"fields": fld, "conjectures": con, "proofs": prf,
            "conjectures_per_field": per_field, "proof_rate_pct": rate,
            "unproven": unproven, "map_density": density}
def _inputs_phrase(inp):
    return f"a map of {_fmt(inp.get('fields'))} fields with {_fmt(inp.get('conjectures'))} conjectures and {_fmt(inp.get('proofs'))} proofs" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The conjectures per field are {_fmt(inp.get('conjectures'))} over {_fmt(inp.get('fields'))}, which is {_fmt(res['conjectures_per_field'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The conjectures per field are {_fmt(inp.get('conjectures'))} over {_fmt(inp.get('fields'))}, which is {_fmt(res['conjectures_per_field'])}." , f"The proof rate is {_fmt(inp.get('proofs'))} over {_fmt(inp.get('conjectures'))} times one hundred, which is {_fmt(res['proof_rate_pct'])}." , f"The unproven are {_fmt(inp.get('conjectures'))} minus {_fmt(inp.get('proofs'))}, which is {_fmt(res['unproven'])}." ]
def alt_line(inp, res):
    return f"Check the conjectures the other way: the conjectures per field times the fields are {_fmt(_r5(res['conjectures_per_field'] * res['fields']))}, which is the conjectures." 
def alt_agrees(inp, res):
    return abs(res["conjectures"] - res["conjectures_per_field"] * res["fields"]) <= 2.5
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"conjectures per field {_fmt(res['conjectures_per_field'])}", f"proof rate {_fmt(res['proof_rate_pct'])}", f"unproven {_fmt(res['unproven'])}", f"map density {_fmt(res['map_density'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"fields": rng.randrange(5, 101), "conjectures": rng.randrange(10, 1001), "proofs": rng.randrange(0, 501)}
        res = calc_compute(inp)
        if res["unproven"] > 100:
            over += 1
    return f'100 seeded unexplored mathematics mapping engines: {over} over one hundred unproven conjectures in total and {100 - over} at or under one hundred unproven conjectures in total.'

inputs = {'fields': 10, 'conjectures': 100, 'proofs': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

