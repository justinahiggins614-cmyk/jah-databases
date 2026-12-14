"""Demo program for the Database Scaling Calculator Database (database-scaling-calculator-signature).
Run: python3 demo-database-scaling-calculator-signature.py
The calculator computes from the numbers given.
"""
# database-scaling-calculator-signature record 1: What A Database Scaling Calculator Is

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


def calc_compute(inp):
    cur = inp.get("current_rows")
    growth = inp.get("growth_rows_per_day")
    days = inp.get("days")
    shards = inp.get("shard_count")
    if not _is_whole(cur) or cur <= 0:
        return {"error": "The current row count must be a whole number larger than zero."}
    if not _is_whole(growth) or growth < 0:
        return {"error": "The daily growth must be a whole number zero or larger."}
    if not _is_whole(days) or days < 0:
        return {"error": "The day count must be a whole number zero or larger."}
    if not _is_whole(shards) or shards <= 0:
        return {"error": "The shard count must be a whole number larger than zero."}
    g = growth * days
    proj = cur + g
    return {"current_rows": cur, "growth_rows_per_day": growth,
            "days": days, "shard_count": shards,
            "growth_rows": g,
            "projected_rows": proj,
            "growth_factor": _r5(proj / cur),
            "rows_per_shard": _r5(proj / shards),
            "days_to_double": _r5(cur / growth) if growth > 0 else 0}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A database of " + _fmt(res["current_rows"]) + " rows growing by " +
            _fmt(res["growth_rows_per_day"]) + " rows a day for " +
            _fmt(res["days"]) + " days over " + _fmt(res["shard_count"]) +
            " shards gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The projected rows are the current rows plus the growth: " +
            _fmt(res["current_rows"]) + " plus " + _fmt(res["growth_rows"]) +
            ", is " + _fmt(res["projected_rows"]) + " rows.")

def reject_line(inp, res):
    return (f"A database of {_fmt(inp.get('current_rows'))} rows growing by "
            f"{_fmt(inp.get('growth_rows_per_day'))} rows a day for {_fmt(inp.get('days'))} "
            f"days over {_fmt(inp.get('shard_count'))} shards is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A database of " + _fmt(inp["current_rows"]) + " rows growing by " +
            _fmt(inp["growth_rows_per_day"]) + " rows a day grows by " +
            _fmt(res["growth_rows"]) + " rows in " + _fmt(inp["days"]) + " days.",
            "The projected rows are " + _fmt(res["projected_rows"]) +
            ", a growth factor of " + _fmt(res["growth_factor"]) + ".",
            "Over " + _fmt(inp["shard_count"]) + " shards, each shard holds " +
            _fmt(res["rows_per_shard"]) + " rows."]

def alt_line(inp, res):
    return ("The projected rows minus the growth rows is " +
            _fmt(res["projected_rows"] - res["growth_rows"]) +
            " rows, the same current count.")

def alt_agrees(inp, res):
    return res["projected_rows"] - res["growth_rows"] == res["current_rows"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"growth {_fmt(res['growth_rows'])} rows",
            f"projected {_fmt(res['projected_rows'])} rows",
            f"growth factor {_fmt(res['growth_factor'])}",
            f"rows per shard {_fmt(res['rows_per_shard'])}",
            f"days to double {_fmt(res['days_to_double'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        cur = rng.choice([100000, 1000000, 10000000])
        growth = rng.choice([1000, 10000, 50000, 100000])
        days = rng.choice([30, 90, 365])
        if (cur + growth * days) / cur > 2.0:
            over += 1
    return f"100 seeded databases: {over} more than doubling and {100 - over} at or under it."

inputs = {'current_rows': 1000000, 'growth_rows_per_day': 50000, 'days': 30, 'shard_count': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

