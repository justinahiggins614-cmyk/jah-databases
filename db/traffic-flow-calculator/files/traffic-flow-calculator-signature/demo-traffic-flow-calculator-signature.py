"""Demo program for the Traffic Flow Calculator Database (traffic-flow-calculator-signature).
Run: python3 demo-traffic-flow-calculator-signature.py
The calculator computes from the numbers given.
"""
# traffic-flow-calculator-signature record 1: What A Traffic Flow Calculator Is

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
    # NOTE: floor(x*100000+0.5) is NOT Math.round once x*100000 reaches
    # 2**52: the scaled value is then an exact integer, and adding 0.5
    # rounds it up by ties-to-even, so Python would overshoot JS by one
    # unit in the last place (caught by the wave-106 probe on a difficulty
    # of 2**55 hashes). Compare the fraction instead.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    m = float(v) * 100000
    fl = math.floor(m)
    r = (fl if (m - fl) < 0.5 else math.ceil(m)) / 100000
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
    d = inp.get("density")
    s = inp.get("speed")
    if not _is_num(d) or d < 0.01 or d > 1000:
        return {"error": "The density must be a number from one hundredth to one thousand vehicles a kilometre."}
    if not _is_num(s) or s < 0.01 or s > 300:
        return {"error": "The speed must be a number from one hundredth to three hundred kilometres an hour."}
    flow = _r5(d * s)
    return {"density": d, "speed": s,
            "flow": flow,
            "spacing": _r5(1000 / d),
            "headway": _r5(3600 / flow)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('density'))} vehicles a kilometre at {_fmt(inp.get('speed'))} kilometres an hour")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The flow is {_fmt(inp.get('density'))} vehicles a kilometre times "
            f"{_fmt(inp.get('speed'))} kilometres an hour, which is {_fmt(res['flow'])} vehicles an hour.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The flow is {_fmt(inp.get('density'))} vehicles a kilometre times {_fmt(inp.get('speed'))} kilometres an hour, which is {_fmt(res['flow'])} vehicles an hour.",
            f"The spacing is one thousand divided by {_fmt(inp.get('density'))}, which is {_fmt(res['spacing'])} metres.",
            f"The headway is thirty-six hundred divided by {_fmt(res['flow'])}, which is {_fmt(res['headway'])} seconds."]

def alt_line(inp, res):
    return ("Work the flow the other way, by taking thirty-six hundred over the headway, "
            "and the flow agrees.")

def alt_agrees(inp, res):
    return abs(3600 / res["headway"] - res["flow"]) <= 0.001 * max(1, res["flow"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"flow {_fmt(res['flow'])}",
            f"spacing {_fmt(res['spacing'])}",
            f"headway {_fmt(res['headway'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = (1 + rng.randrange(100000)) / 100
        s = (1 + rng.randrange(30000)) / 100
        res = calc_compute({"density": d, "speed": s})
        if "error" not in res and res["flow"] > 2000:
            over += 1
    return f"100 seeded streams: {over} with a flow over two thousand vehicles an hour and {100 - over} at or under it."

inputs = {'density': 25, 'speed': 60}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

