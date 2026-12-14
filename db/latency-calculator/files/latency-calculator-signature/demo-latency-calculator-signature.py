"""Demo program for the Latency Calculator Database (latency-calculator-signature).
Run: python3 demo-latency-calculator-signature.py
The calculator computes from the numbers given.
"""
# latency-calculator-signature record 1: What A Latency Calculator Is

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
    dist = inp.get("distance_km")
    speed = inp.get("propagation_speed_km_per_s")
    per_hop = inp.get("processing_ms_per_hop")
    hops = inp.get("hops")
    if not _is_num(dist) or dist < 0:
        return {"error": "The distance must be a number zero or larger."}
    if not _is_num(speed) or speed <= 0:
        return {"error": "The propagation speed must be a number larger than zero."}
    if not _is_num(per_hop) or per_hop < 0:
        return {"error": "The per-hop time must be a number zero or larger."}
    if not _is_whole(hops) or hops < 0:
        return {"error": "The hop count must be a whole number zero or larger."}
    one = dist / speed * 1000.0
    rtt = 2.0 * one
    proc = per_hop * hops
    return {"distance_km": dist, "propagation_speed_km_per_s": speed,
            "processing_ms_per_hop": per_hop, "hops": hops,
            "one_way_ms": _r5(one),
            "round_trip_ms": _r5(rtt),
            "processing_ms": _r5(proc),
            "total_ms": _r5(rtt + proc)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A signal over " + _fmt(res["distance_km"]) + " kilometres at " +
            _fmt(res["propagation_speed_km_per_s"]) + " kilometres a second, with " +
            _fmt(res["processing_ms_per_hop"]) + " milliseconds of work at each of " +
            _fmt(res["hops"]) + " hops, gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The one-way time is the distance over the speed, times one thousand: " +
            _fmt(res["distance_km"]) + " over " + _fmt(res["propagation_speed_km_per_s"]) +
            ", times one thousand, is " + _fmt(res["one_way_ms"]) + " milliseconds.")

def reject_line(inp, res):
    return (f"A signal over {_fmt(inp.get('distance_km'))} kilometres at "
            f"{_fmt(inp.get('propagation_speed_km_per_s'))} kilometres a second, with "
            f"{_fmt(inp.get('processing_ms_per_hop'))} milliseconds of work at each of "
            f"{_fmt(inp.get('hops'))} hops, is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A signal over " + _fmt(inp["distance_km"]) + " kilometres at " +
            _fmt(inp["propagation_speed_km_per_s"]) + " kilometres a second takes " +
            _fmt(res["one_way_ms"]) + " milliseconds one way.",
            "The round trip is twice that: " + _fmt(res["round_trip_ms"]) + " milliseconds.",
            _fmt(inp["hops"]) + " hops at " + _fmt(inp["processing_ms_per_hop"]) +
            " milliseconds each add " + _fmt(res["processing_ms"]) +
            " milliseconds, for a total of " + _fmt(res["total_ms"]) + " milliseconds."]

def alt_line(inp, res):
    return ("The round trip halved is " + _fmt(res["round_trip_ms"] / 2.0) +
            " milliseconds, the same one-way time.")

def alt_agrees(inp, res):
    return abs(res["round_trip_ms"] / 2.0 - res["one_way_ms"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"one-way {_fmt(res['one_way_ms'])} ms",
            f"round-trip {_fmt(res['round_trip_ms'])} ms",
            f"processing {_fmt(res['processing_ms'])} ms",
            f"total {_fmt(res['total_ms'])} ms"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        dist = rng.uniform(100.0, 20000.0)
        speed = rng.choice([200000.0, 200000.0, 150000.0])
        per_hop = rng.uniform(0.5, 5.0)
        hops = rng.choice([1, 2, 4, 8, 12])
        if 2.0 * dist / speed * 1000.0 + per_hop * hops > 100.0:
            over += 1
    return f"100 seeded signals: {over} with a total over 100 and {100 - over} at or under it."

inputs = {'distance_km': 5000, 'propagation_speed_km_per_s': 200000, 'processing_ms_per_hop': 2, 'hops': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

