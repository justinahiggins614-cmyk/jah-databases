"""Demo program for the Process Capability Calculator Database (process-capability-calculator-signature).
Run: python3 demo-process-capability-calculator-signature.py
The calculator computes from the numbers given.
"""
# process-capability-calculator-signature record 1: What A Process Capability Calculator Is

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
    usl = inp.get("usl")
    lsl = inp.get("lsl")
    mean = inp.get("mean")
    sd = inp.get("stddev")
    if not _is_num(usl):
        return {"error": "The upper limit must be a number."}
    if not _is_num(lsl):
        return {"error": "The lower limit must be a number."}
    if not _is_num(mean):
        return {"error": "The mean must be a number."}
    if not _is_num(sd) or sd < 0.01 or sd > 10000:
        return {"error": "The standard deviation must be a number from one hundredth to ten thousand."}
    if usl <= lsl:
        return {"error": "The upper limit must sit above the lower limit."}
    cpu = _r5((usl - mean) / (3 * sd))
    cpl = _r5((mean - lsl) / (3 * sd))
    return {"usl": usl, "lsl": lsl, "mean": mean, "stddev": sd,
            "cp": _r5((usl - lsl) / (6 * sd)),
            "cpu": cpu, "cpl": cpl,
            "cpk": _r5(min(cpu, cpl))}

def _inputs_phrase(inp):
    return (f"limits {_fmt(inp.get('lsl'))} to {_fmt(inp.get('usl'))} with a mean of "
            f"{_fmt(inp.get('mean'))} and a deviation of {_fmt(inp.get('stddev'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The capability is {_fmt(inp.get('usl'))} minus {_fmt(inp.get('lsl'))}, divided by six "
            f"times {_fmt(inp.get('stddev'))}, which is {_fmt(res['cp'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The capability is {_fmt(inp.get('usl'))} minus {_fmt(inp.get('lsl'))}, divided by six times {_fmt(inp.get('stddev'))}, which is {_fmt(res['cp'])}.",
            f"The upper capability is {_fmt(inp.get('usl'))} minus {_fmt(inp.get('mean'))}, divided by three times {_fmt(inp.get('stddev'))}, which is {_fmt(res['cpu'])}.",
            f"The lower capability is {_fmt(inp.get('mean'))} minus {_fmt(inp.get('lsl'))}, divided by three times {_fmt(inp.get('stddev'))}, which is {_fmt(res['cpl'])}, and the index is the smaller side, which is {_fmt(res['cpk'])}."]

def alt_line(inp, res):
    return ("Work the index the other way, by taking the smaller of the upper and lower "
            "capabilities, and the index agrees.")

def alt_agrees(inp, res):
    return res["cpk"] == min(res["cpu"], res["cpl"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"capability {_fmt(res['cp'])}",
            f"upper capability {_fmt(res['cpu'])}",
            f"lower capability {_fmt(res['cpl'])}",
            f"capability index {_fmt(res['cpk'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        lsl = (rng.randrange(2000001) - 1000000) / 100
        width = (1 + rng.randrange(2000000)) / 100
        usl = lsl + width
        mean = lsl + width * rng.randrange(0, 10001) / 10000
        sd = (1 + rng.randrange(1000000)) / 100
        res = calc_compute({"usl": usl, "lsl": lsl, "mean": mean, "stddev": sd})
        if "error" not in res and res["cpk"] > 1:
            over += 1
    return f"100 seeded processes: {over} with a capability index over one and {100 - over} at or under it."

inputs = {'usl': 110, 'lsl': 90, 'mean': 100, 'stddev': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

