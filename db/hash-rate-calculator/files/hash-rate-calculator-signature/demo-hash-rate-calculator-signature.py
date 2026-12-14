"""Demo program for the Hash Rate Calculator Database (hash-rate-calculator-signature).
Run: python3 demo-hash-rate-calculator-signature.py
The calculator computes from the numbers given.
"""
# hash-rate-calculator-signature record 1: What A Hash Rate Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries.
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _snap(v):
    # Snap a value within 1e-9 relative of a whole number to that whole
    # number (one-ulp log divergence between Python and Node, e.g. an
    # entropy of exactly one bit, must not straddle a rounding boundary).
    r = round(float(v))
    if abs(float(v) - r) <= 1e-9 * max(1.0, abs(r)):
        return float(r)
    return float(v)

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs. Negative zero is normalised to
    # positive zero: JS toExponential(-0) prints no minus sign, while Python
    # %-formatting does, so the two sides must agree on "+0" here.
    if float(v) == 0:
        v = 0.0
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)

def segments(res):
    out = []
    for label, key, unit in SEGMENTS:
        s = label + " " + _fmt(res[key])
        if unit:
            s += " " + unit
        out.append(s)
    return out

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return _describe(inp) + ", gives " + ", ".join(segments(res)) + "."

def reject_line(inp, res):
    return _describe(inp) + ", is rejected: " + res["error"]

def focus_value(res, key):
    return _fmt(res.get(key))

def _seeded100(make_inputs, check, label, over_phrase, under_phrase):
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = make_inputs(rng)
        res = calc_compute(inp)
        if "error" not in res and check(inp, res):
            over += 1
    return f"100 seeded {label}: {over} {over_phrase} and {100 - over} {under_phrase}."


SEGMENTS = [("hashes per block", "hashes_per_block", ""),
            ("time per block", "time_to_block_s", "seconds"),
            ("blocks per day", "blocks_per_day", ""),
            ("hashes per day", "daily_hashes", "")]

def _describe(inp):
    return ("A miner at " + _fmt(inp.get("hash_rate_h_per_s")) +
            " hashes per second, on a chain of difficulty " +
            _fmt(inp.get("difficulty")))

def _whole_or_float(v):
    if _is_whole(v):
        return int(v)
    return v

def calc_compute(inp):
    rate = inp.get("hash_rate_h_per_s")
    diff = inp.get("difficulty")
    if not _is_num(rate) or rate < 0:
        return {"error": "The hash rate must be a number zero or larger."}
    if not _is_num(diff) or diff < 0:
        return {"error": "The difficulty must be a number zero or larger."}
    hashes = _whole_or_float(diff * 4294967296)
    time_s = hashes / rate if rate > 0 else 0.0
    per_day = 86400.0 / time_s if time_s > 0 else 0.0
    daily = _whole_or_float(rate * 86400.0)
    return {"hash_rate_h_per_s": rate, "difficulty": diff,
            "hashes_per_block": hashes, "time_to_block_s": _r5(time_s),
            "blocks_per_day": _r5(per_day), "daily_hashes": daily}

def record_equation(inp, res):
    return ("The hashes per block are the difficulty times two to the thirty-second power: " +
            _fmt(res["difficulty"]) + " times 4294967296, is " +
            _fmt(res["hashes_per_block"]) + ".")

def step_lines(inp, res):
    return ["A chain of difficulty 1000 needs 1000 times 4294967296 hashes per block, which is 4294967296000.",
            "At 1000000000 hashes per second the time per block is 4294967296000 over 1000000000, which is 4294.9673 seconds.",
            "The blocks per day are 86400 over 4294.9673, which is 20.11657.",
            "The hashes per day are 1000000000 times 86400, which is 86400000000000."]

def alt_line(inp, res):
    return ("The blocks per day times the time per block are " +
            _fmt(res["blocks_per_day"] * res["time_to_block_s"]) +
            ", close to eighty-six thousand four hundred seconds in a day.")

def alt_agrees(inp, res):
    return abs(res["blocks_per_day"] * res["time_to_block_s"] - 86400.0) <= 1.0

def seeded_hundred():
    return _seeded100(
        lambda rng: {"hash_rate_h_per_s": rng.choice([1000000, 10000000, 100000000, 1000000000, 10000000000]),
                     "difficulty": rng.choice([1, 10, 100, 1000, 10000])},
        lambda inp, res: res["time_to_block_s"] > 100,
        "miners", "with a time per block over one hundred seconds", "at or under it")

inputs = {'hash_rate_h_per_s': 1000000000, 'difficulty': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

