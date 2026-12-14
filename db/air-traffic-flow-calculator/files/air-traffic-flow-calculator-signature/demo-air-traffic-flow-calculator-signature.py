"""Demo program for the Air Traffic Flow Calculator Database (air-traffic-flow-calculator-signature).
Run: python3 demo-air-traffic-flow-calculator-signature.py
The calculator computes from the numbers given.
"""
# air-traffic-flow-calculator-signature record 1: What An Air Traffic Flow Calculator Is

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
    rt = inp.get("rate")
    dl = inp.get("delay")
    sc = inp.get("sectors")
    rw = inp.get("runways")
    if not _is_num(rt) or rt < 0 or rt > 500:
        return {"error": "The aircraft per hour must be a number from zero to five hundred."}
    if not _is_num(dl) or dl < 0 or dl > 300:
        return {"error": "The average delay must be a number from zero to three hundred."}
    if not _is_num(sc) or sc < 0 or sc > 50:
        return {"error": "The sectors must be a number from zero to fifty."}
    if not _is_num(rw) or rw < 0 or rw > 10:
        return {"error": "The runways must be a number from zero to ten."}
    if sc == 0 or rw == 0:
        return {"rate": rt, "delay": dl, "sectors": sc, "runways": rw,
                "per_sector": 0, "delay_hours": 0, "utilization": 0}
    per_sector = _r5(rt / sc)
    delay_hours = _r5(rt * dl / 60)
    utilization = _r5(rt / (rw * 40) * 100)
    return {"rate": rt, "delay": dl, "sectors": sc, "runways": rw,
            "per_sector": per_sector, "delay_hours": delay_hours, "utilization": utilization}
def _inputs_phrase(inp):
    return f"a rate of {_fmt(inp.get('rate'))} aircraft per hour, an average delay of {_fmt(inp.get('delay'))}, {_fmt(inp.get('sectors'))} sectors, and {_fmt(inp.get('runways'))} runways" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The flow per sector is the aircraft per hour over the sectors, which is {_fmt(res['per_sector'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The flow per sector is the aircraft per hour over the sectors, which is {_fmt(res['per_sector'])}." , f"The delay hours are the aircraft per hour times the average delay over sixty, which is {_fmt(res['delay_hours'])}." , f"The utilization is the aircraft per hour over the runways times forty times one hundred, which is {_fmt(res['utilization'])}." ]
def alt_line(inp, res):
    return f"Check the flow per sector the other way: the aircraft per hour over the sectors is {_fmt(_r5(inp.get('rate') / inp.get('sectors')))}, which is the flow per sector." 
def alt_agrees(inp, res):
    return inp["sectors"] == 0 or abs(res["per_sector"] - _r5(inp["rate"] / inp["sectors"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"flow per sector {_fmt(res['per_sector'])}", f"delay hours {_fmt(res['delay_hours'])}", f"utilization {_fmt(res['utilization'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'rate': 100, 'delay': 10, 'sectors': 6, 'runways': 2}
    ref = calc_compute(tb)['per_sector']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'rate': rng.randrange(0, 501), 'delay': round(rng.uniform(0, 300), 2), 'sectors': rng.randrange(0, 51), 'runways': rng.randrange(0, 11)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['per_sector'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a flow per sector above the textbook set and {100 - over} give one at or below it.'

inputs = {'rate': 100, 'delay': 10, 'sectors': 6, 'runways': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

