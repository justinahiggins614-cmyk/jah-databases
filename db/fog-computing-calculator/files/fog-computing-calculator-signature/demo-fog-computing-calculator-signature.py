"""Demo program for the Fog Computing Calculator Database (fog-computing-calculator-signature).
Run: python3 demo-fog-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# fog-computing-calculator-signature record 1: What A Fog Computing Calculator Is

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
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    nodes = inp.get("fog_nodes")
    devs = inp.get("devices_per_node")
    msgs = inp.get("messages_per_device")
    size = inp.get("message_size_kb")
    lat = inp.get("latency_ms")
    if not _is_whole(nodes) or nodes < 1 or nodes > 10000:
        return {"error": "The nodes must be a whole number from one to ten thousand."}
    if not _is_whole(devs) or devs < 1 or devs > 10000:
        return {"error": "The devices each must be a whole number from one to ten thousand."}
    if not _is_whole(msgs) or msgs < 1 or msgs > 100000:
        return {"error": "The messages each must be a whole number from one to one hundred thousand."}
    if not _is_num(size) or size <= 0 or size > 10000:
        return {"error": "The kilobytes each must be a number greater than zero and no more than ten thousand."}
    if not _is_num(lat) or lat <= 0 or lat > 10000:
        return {"error": "The milliseconds must be a number greater than zero and no more than ten thousand."}
    total_devs = _r5(nodes * devs)
    total_msgs = _r5(total_devs * msgs)
    total_data = _r5(total_msgs * size / 1000)
    rate = _r5(total_msgs * 1000 / lat)
    return {"fog_nodes": int(nodes), "devices_per_node": int(devs),
            "messages_per_device": int(msgs), "message_size_kb": size, "latency_ms": lat,
            "total_devices": total_devs, "total_messages": total_msgs,
            "total_data_mb": total_data, "messages_per_second": rate}
def _inputs_phrase(inp):
    return f"a fog computing calculator of {_fmt(inp.get('fog_nodes'))} nodes, {_fmt(inp.get('devices_per_node'))} devices each, {_fmt(inp.get('messages_per_device'))} messages each, {_fmt(inp.get('message_size_kb'))} kilobytes each, and {_fmt(inp.get('latency_ms'))} milliseconds"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total devices is the nodes times the devices each, which is {_fmt(res['total_devices'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total devices is the nodes times the devices each, which is {_fmt(res['total_devices'])}.", f"The total messages is the total devices times the messages each, which is {_fmt(res['total_messages'])}.", f"The total data is the total messages times the kilobytes each over one thousand, which is {_fmt(res['total_data_mb'])}."]
def alt_line(inp, res):
    return f"Check the total data the other way: the total messages times the kilobytes each over one thousand is {_fmt(_r5(res['total_messages'] * res['message_size_kb'] / 1000))}, which is the total data in megabytes."
def alt_agrees(inp, res):
    return abs(res["total_data_mb"] - res["total_messages"] * res["message_size_kb"] / 1000) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total devices {_fmt(res['total_devices'])}", f"total messages {_fmt(res['total_messages'])}", f"total data in megabytes {_fmt(res['total_data_mb'])}", f"messages per second {_fmt(res['messages_per_second'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 10001)
        d = rng.randrange(1, 10001)
        if n * d > 100000:
            over += 1
    return f'100 seeded fogs: {over} with more than one hundred thousand devices and {100 - over} at or under it.'

inputs = {'fog_nodes': 6, 'devices_per_node': 20, 'messages_per_device': 100, 'message_size_kb': 2, 'latency_ms': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

