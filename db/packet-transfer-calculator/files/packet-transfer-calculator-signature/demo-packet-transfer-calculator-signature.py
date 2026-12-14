"""Demo program for the Packet Transfer Calculator Database (packet-transfer-calculator-signature).
Run: python3 demo-packet-transfer-calculator-signature.py
The calculator computes from the numbers given.
"""
# packet-transfer-calculator-signature record 1: What A Packet Transfer Calculator Is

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
    size = inp.get("packet_size_bytes")
    count = inp.get("packet_count")
    bw = inp.get("bandwidth_mbps")
    ov = inp.get("overhead_bytes_per_packet")
    if not _is_whole(size) or size <= 0:
        return {"error": "The packet size must be a whole number larger than zero."}
    if not _is_whole(count) or count < 0:
        return {"error": "The packet count must be a whole number zero or larger."}
    if not _is_num(bw) or bw <= 0:
        return {"error": "The bandwidth must be a number larger than zero."}
    if not _is_whole(ov) or ov < 0:
        return {"error": "The overhead must be a whole number zero or larger."}
    bits = (size + ov) * 8
    per_ms = bits / (bw * 1000000.0) * 1000.0
    total_bytes = (size + ov) * count
    return {"packet_size_bytes": size, "packet_count": count,
            "bandwidth_mbps": bw, "overhead_bytes_per_packet": ov,
            "bits_per_packet": bits,
            "time_per_packet_ms": _r5(per_ms),
            "total_time_s": _r5(per_ms * count / 1000.0),
            "total_bytes": total_bytes,
            "total_megabits": _r5(total_bytes * 8.0 / 1000000.0)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("Packets of " + _fmt(res["packet_size_bytes"]) + " bytes, " +
            _fmt(res["packet_count"]) + " of them, over a link of " +
            _fmt(res["bandwidth_mbps"]) + " megabits a second with " +
            _fmt(res["overhead_bytes_per_packet"]) + " overhead bytes each, give " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The time per packet is the bits per packet over the bandwidth in "
            "bits a second, times one thousand: " + _fmt(res["bits_per_packet"]) +
            " over " + _fmt(res["bandwidth_mbps"]) + " million, times one thousand, is " +
            _fmt(res["time_per_packet_ms"]) + " milliseconds.")

def reject_line(inp, res):
    return (f"Packets of {_fmt(inp.get('packet_size_bytes'))} bytes, "
            f"{_fmt(inp.get('packet_count'))} of them, over a link of "
            f"{_fmt(inp.get('bandwidth_mbps'))} megabits a second with "
            f"{_fmt(inp.get('overhead_bytes_per_packet'))} overhead bytes each, is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A packet of " + _fmt(inp["packet_size_bytes"]) + " bytes with " +
            _fmt(inp["overhead_bytes_per_packet"]) + " overhead bytes holds " +
            _fmt(res["bits_per_packet"]) + " bits.",
            "At " + _fmt(inp["bandwidth_mbps"]) + " megabits a second, one packet takes " +
            _fmt(res["time_per_packet_ms"]) + " milliseconds.",
            _fmt(inp["packet_count"]) + " packets take " + _fmt(res["total_time_s"]) +
            " seconds, moving " + _fmt(res["total_bytes"]) + " bytes."]

def alt_line(inp, res):
    if res["packet_count"] == 0:
        return "The packet count is zero, so the total time is zero."
    return ("The total time times one thousand over the packet count is " +
            _fmt(res["total_time_s"] * 1000.0 / res["packet_count"]) +
            " milliseconds per packet, the same per-packet time.")

def alt_agrees(inp, res):
    if res["packet_count"] == 0:
        return res["total_time_s"] == 0
    return abs(res["total_time_s"] * 1000.0 / res["packet_count"] - res["time_per_packet_ms"]) <= 0.01

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"bits per packet {_fmt(res['bits_per_packet'])}",
            f"time per packet {_fmt(res['time_per_packet_ms'])} ms",
            f"total time {_fmt(res['total_time_s'])} s",
            f"total bytes {_fmt(res['total_bytes'])}",
            f"total megabits {_fmt(res['total_megabits'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        size = rng.choice([64, 512, 1500, 9000])
        count = rng.choice([100, 1000, 10000])
        bw = rng.choice([10, 100, 1000])
        if size * 8 / (bw * 1000000.0) * 1000.0 * count / 1000.0 > 1.0:
            over += 1
    return f"100 seeded transfers: {over} over a second and {100 - over} at or under it."

inputs = {'packet_size_bytes': 1500, 'packet_count': 1000, 'bandwidth_mbps': 100, 'overhead_bytes_per_packet': 0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

