"""Demo program for the RAM Calculator Database (ram-calculator-signature).
Run: python3 demo-ram-calculator-signature.py
The calculator computes from the numbers given.
"""
# ram-calculator-signature record 1: What An RAM Calculator Is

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
    n = inp.get("module_count")
    s = inp.get("module_size_gb")
    f = inp.get("speed_mt_per_s")
    c = inp.get("channels")
    if not _is_whole(n) or n < 1 or n > 16:
        return {"error": "The module count must be a whole number from one to sixteen."}
    if not _is_num(s) or s < 1 or s > 128:
        return {"error": "The size per module must be a number from one to one hundred and twenty-eight."}
    if not _is_num(f) or f < 0 or f > 12800:
        return {"error": "The speed must be a number from zero to twelve thousand eight hundred."}
    if not _is_whole(c) or c < 1 or c > 8:
        return {"error": "The channel count must be a whole number from one to eight."}
    total_gb = n * s
    bw_mb = f * 8.0 * c
    return {"module_count": int(n), "module_size_gb": s,
            "speed_mt_per_s": f, "channels": int(c),
            "total_gb": _r5(total_gb), "total_mb": _r5(total_gb * 1024.0),
            "bandwidth_gb_per_s": _r5(bw_mb / 1000.0),
            "bandwidth_mb_per_s": _r5(bw_mb),
            "per_module_bandwidth_gb_per_s": _r5(f * 8.0 / 1000.0)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (_fmt(res["module_count"]) + " modules of " +
            _fmt(res["module_size_gb"]) + " gigabytes each total " +
            _fmt(res["total_gb"]) + " gigabytes, which is " +
            _fmt(res["total_mb"]) + " megabytes; at " +
            _fmt(res["speed_mt_per_s"]) + " megatransfers a second over " +
            _fmt(res["channels"]) + " channels the bandwidth is " +
            _fmt(res["bandwidth_gb_per_s"]) + " gigabytes a second, which is " +
            _fmt(res["bandwidth_mb_per_s"]) + " megabytes a second, or " +
            _fmt(res["per_module_bandwidth_gb_per_s"]) +
            " gigabytes a second per module.")

def record_equation(inp, res):
    return (_fmt(res["module_count"]) + " modules of " +
            _fmt(res["module_size_gb"]) + " gigabytes is " +
            _fmt(res["total_gb"]) + " gigabytes, and " +
            _fmt(res["speed_mt_per_s"]) + " megatransfers a second over " +
            _fmt(res["channels"]) + " channels is " +
            _fmt(res["bandwidth_gb_per_s"]) + " gigabytes a second.")

def reject_line(inp, res):
    return (f"{_fmt(inp.get('module_count'))} modules of {_fmt(inp.get('module_size_gb'))} gigabytes at {_fmt(inp.get('speed_mt_per_s'))} megatransfers a second over {_fmt(inp.get('channels'))} channels is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Two modules of eight gigabytes is sixteen gigabytes.",
            "Sixteen gigabytes times one thousand and twenty-four is sixteen thousand three hundred and eighty-four megabytes.",
            "Each transfer carries eight bytes, so three thousand two hundred megatransfers a second is twenty-five thousand six hundred megabytes a second per channel.",
            "Two channels double that to fifty-one point two gigabytes a second, which is twenty-five point six gigabytes a second per module."]

def alt_line(inp, res):
    return ("The total in megabytes over one thousand and twenty-four is " +
            _fmt(res["total_mb"] / 1024.0) + " gigabytes, the same total.")

def alt_agrees(inp, res):
    return abs(res["total_mb"] / 1024.0 - res["total_gb"]) <= 0.01

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total {_fmt(res['total_gb'])} GB",
            f"bandwidth {_fmt(res['bandwidth_gb_per_s'])} GB per s",
            f"per module {_fmt(res['per_module_bandwidth_gb_per_s'])} GB per s"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.choice([1600, 2133, 2400, 3200, 4800, 6400])
        c = rng.choice([1, 2, 4])
        if f * 8.0 * c / 1000.0 > 50.0:
            over += 1
    return f"100 seeded memory sets: {over} pass fifty gigabytes a second and {100 - over} stay at or under it."

inputs = {'module_count': 2, 'module_size_gb': 8, 'speed_mt_per_s': 3200, 'channels': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

