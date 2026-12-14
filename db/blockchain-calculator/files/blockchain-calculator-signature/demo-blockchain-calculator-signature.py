"""Demo program for the Blockchain Calculator Database (blockchain-calculator-signature).
Run: python3 demo-blockchain-calculator-signature.py
The calculator computes from the numbers given.
"""
# blockchain-calculator-signature record 1: What A Blockchain Calculator Is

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


SEGMENTS = [("transactions per block", "tx_per_block", ""),
            ("transactions per second", "tps", ""),
            ("blocks per day", "blocks_per_day", ""),
            ("confirmation time", "confirmation_time_min", "minutes")]

def _describe(inp):
    return ("A chain with blocks of " + _fmt(inp.get("block_size_kb")) +
            " kilobytes and an average transaction of " +
            _fmt(inp.get("avg_tx_size_bytes")) + " bytes, a block time of " +
            _fmt(inp.get("block_time_s")) + " seconds, and " +
            _fmt(inp.get("confirmations")) + " confirmations")

def calc_compute(inp):
    bs = inp.get("block_size_kb")
    tx = inp.get("avg_tx_size_bytes")
    bt = inp.get("block_time_s")
    conf = inp.get("confirmations")
    if not _is_num(bs) or bs <= 0:
        return {"error": "The block size must be a number larger than zero."}
    if not _is_num(tx) or tx <= 0:
        return {"error": "The transaction size must be a number larger than zero."}
    if not _is_num(bt) or bt <= 0:
        return {"error": "The block time must be a number larger than zero."}
    if not _is_whole(conf) or conf < 0:
        return {"error": "The confirmations must be a whole number zero or larger."}
    per_block = math.floor(bs * 1024.0 / tx)
    tps = per_block / bt
    per_day = 86400.0 / bt
    conf_min = conf * bt / 60.0
    return {"block_size_kb": bs, "avg_tx_size_bytes": tx, "block_time_s": bt,
            "confirmations": conf, "tx_per_block": per_block,
            "tps": _r5(tps), "blocks_per_day": _r5(per_day),
            "confirmation_time_min": _r5(conf_min)}

def record_equation(inp, res):
    return ("The transactions per block are the block size in kilobytes times one thousand and twenty-four, over the average transaction size: " +
            _fmt(res["block_size_kb"]) + " times one thousand and twenty-four, over " +
            _fmt(res["avg_tx_size_bytes"]) + ", is " + _fmt(res["tx_per_block"]) + ".")

def step_lines(inp, res):
    return ["A block of 1024 kilobytes holds 1024 times 1024, which is 1048576 bytes.",
            "At 250 bytes per transaction the block holds 1048576 over 250, which is 4194.304, floored to 4194 transactions.",
            "The transactions per second are 4194 over 600, which is 6.99, and the blocks per day are 86400 over 600, which is 144.",
            "The confirmation time is 6 times 600, over 60, which is 60 minutes."]

def alt_line(inp, res):
    return ("The transactions per second times the block time are " +
            _fmt(res["tps"] * res["block_time_s"]) +
            ", the same transactions per block.")

def alt_agrees(inp, res):
    return abs(res["tps"] * res["block_time_s"] - res["tx_per_block"]) <= 0.01

def seeded_hundred():
    return _seeded100(
        lambda rng: {"block_size_kb": rng.choice([256, 512, 1024, 2048, 4096]),
                     "avg_tx_size_bytes": rng.choice([100, 200, 250, 500]),
                     "block_time_s": rng.choice([60, 300, 600, 900]),
                     "confirmations": rng.choice([1, 3, 6, 12])},
        lambda inp, res: res["tx_per_block"] > 100,
        "chains", "with more than one hundred transactions per block", "at or under it")

inputs = {'block_size_kb': 1024, 'avg_tx_size_bytes': 250, 'block_time_s': 600, 'confirmations': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

