"""Demo program for the Fiber Attenuation Calculator Database (fiber-attenuation-calculator-signature).
Run: python3 demo-fiber-attenuation-calculator-signature.py
The calculator computes from the numbers given.
"""
# fiber-attenuation-calculator-signature record 1: What A Fiber Attenuation Calculator Is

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
    L = inp.get("length_km")
    att = inp.get("attenuation_db_km")
    ind = inp.get("input_dbm")
    conn = inp.get("connectors")
    if not _is_num(L) or L < 0 or L > 10000:
        return {"error": "The length must be a number from zero to ten thousand."}
    if not _is_num(att) or att < 0 or att > 10:
        return {"error": "The attenuation must be a number from zero to ten."}
    if not _is_num(ind) or ind < -100 or ind > 100:
        return {"error": "The input must be a number from minus one hundred to one hundred."}
    if not _is_whole(conn) or conn < 0 or conn > 100:
        return {"error": "The connectors must be a whole number from zero to one hundred."}
    fiber = _r5(att * L)
    conn_loss = _r5(conn * 0.5)
    total = _r5(fiber + conn_loss)
    out = _r5(ind - total)
    return {"length_km": L, "attenuation_db_km": att, "input_dbm": ind, "connectors": int(conn),
            "fiber_loss_db": fiber, "connector_loss_db": conn_loss, "total_loss_db": total,
            "output_dbm": out}
def _inputs_phrase(inp):
    return f"a fibre {_fmt(inp.get('length_km'))} long with attenuation {_fmt(inp.get('attenuation_db_km'))}, an input of {_fmt(inp.get('input_dbm'))}, and {_fmt(inp.get('connectors'))} connectors" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The fibre loss is the attenuation times the length, which is {_fmt(res['fiber_loss_db'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The fibre loss is {_fmt(inp.get('attenuation_db_km'))} times {_fmt(inp.get('length_km'))}, which is {_fmt(res['fiber_loss_db'])}." , f"The connector loss is {_fmt(inp.get('connectors'))} times one half, which is {_fmt(res['connector_loss_db'])}." , f"The output is {_fmt(inp.get('input_dbm'))} minus {_fmt(res['total_loss_db'])}, which is {_fmt(res['output_dbm'])}." ]
def alt_line(inp, res):
    return f"Check the total the other way: the fibre loss plus the connector loss is {_fmt(_r5(res['fiber_loss_db'] + res['connector_loss_db']))}, which is the total loss." 
def alt_agrees(inp, res):
    return abs(res["total_loss_db"] - (res["fiber_loss_db"] + res["connector_loss_db"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"fibre loss {_fmt(res['fiber_loss_db'])}", f"connector loss {_fmt(res['connector_loss_db'])}", f"total loss {_fmt(res['total_loss_db'])}", f"output {_fmt(res['output_dbm'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        L = rng.randrange(0, 100001) / 10
        a = rng.randrange(0, 101) / 10
        if a * L > 100:
            over += 1
    return f'100 seeded fibres: {over} with a fibre loss over one hundred and {100 - over} at or under it.'

inputs = {'length_km': 20, 'attenuation_db_km': 0.2, 'input_dbm': 0, 'connectors': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

