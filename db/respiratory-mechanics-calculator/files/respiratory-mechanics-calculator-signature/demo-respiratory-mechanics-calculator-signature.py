"""Demo program for the Respiratory Mechanics Calculator Database (respiratory-mechanics-calculator-signature).
Run: python3 demo-respiratory-mechanics-calculator-signature.py
The calculator computes from the numbers given.
"""
# respiratory-mechanics-calculator-signature record 1: What A Respiratory Mechanics Calculator Is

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
    tv = inp.get("tidal_volume")
    rr = inp.get("resp_rate")
    pl = inp.get("plateau")
    pe = inp.get("peep")
    for k, val, lo, hi in (("tidal volume", tv, 50, 2000), ("breathing rate", rr, 4, 60), ("plateau pressure", pl, 5, 60), ("PEEP", pe, 0, 30)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    if pl <= pe:
        return {"error": "The plateau pressure must be above the PEEP."}
    minute = _r5(tv * rr / 1000)
    driving = _r5(pl - pe)
    if driving == 0:
        return {"error": "The plateau pressure must be above the PEEP."}
    compliance = _r5(tv / driving)
    alveolar = _r5((tv - 150) * rr / 1000) if tv > 150 else 0
    return {"tidal_volume": tv, "resp_rate": rr, "plateau": pl, "peep": pe,
            "minute_ventilation": minute, "driving_pressure": driving, "compliance": compliance, "alveolar_ventilation": alveolar}
def _inputs_phrase(inp):
    return f"scoop {_fmt(inp.get('tidal_volume'))}, rate {_fmt(inp.get('resp_rate'))}, plateau {_fmt(inp.get('plateau'))}, and PEEP {_fmt(inp.get('peep'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The minute flow is the scoop times the rate over one thousand, which is {_fmt(res['minute_ventilation'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The minute flow is the scoop times the rate over one thousand, which is {_fmt(res['minute_ventilation'])}." , f"The driving push is the plateau less the PEEP, which is {_fmt(res['driving_pressure'])}." , f"The stretch is the scoop over the driving push, which is {_fmt(res['compliance'])}." ]
def alt_line(inp, res):
    return f"Check the reaching flow the other way: the scoop less the dead air times the rate over one thousand is {_fmt(res['alveolar_ventilation'])}." 
def alt_agrees(inp, res):
    return abs((_r5((res["tidal_volume"] - 150) * res["resp_rate"] / 1000) if res["tidal_volume"] > 150 else 0) - res["alveolar_ventilation"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"minute flow {_fmt(res['minute_ventilation'])}", f"driving push {_fmt(res['driving_pressure'])}", f"stretch {_fmt(res['compliance'])}", f"reaching flow {_fmt(res['alveolar_ventilation'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        tv = rng.randrange(5000, 200001) / 100
        rr = rng.randrange(400, 6001) / 100
        minute = tv * rr / 1000
        if minute > 10:
            over += 1
    return f'100 seeded breaths: {over} move more than ten litres a minute and {100 - over} move ten or less.'

inputs = {'tidal_volume': 500, 'resp_rate': 12, 'plateau': 20, 'peep': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

