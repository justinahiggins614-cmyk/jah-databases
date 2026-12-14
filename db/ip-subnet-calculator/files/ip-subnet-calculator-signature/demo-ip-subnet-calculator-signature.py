"""Demo program for the IP Subnet Calculator Database (ip-subnet-calculator-signature).
Run: python3 demo-ip-subnet-calculator-signature.py
The calculator computes from the numbers given.
"""
# ip-subnet-calculator-signature record 1: What An IP Subnet Calculator Is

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


def _parse_ip(s):
    if not isinstance(s, str):
        return None
    parts = s.split(".")
    if len(parts) != 4:
        return None
    val = 0
    for p in parts:
        if not re.fullmatch(r"[0-9]+", p):
            return None
        n = int(p)
        if n < 0 or n > 255:
            return None
        val = val * 256 + n
    return val

def _ip_str(v):
    return ".".join(str((v >> (24 - 8 * i)) & 255) for i in range(4))

def _subnet(ip_int, prefix):
    host_bits = 32 - prefix
    mask = ((0xFFFFFFFF << host_bits) & 0xFFFFFFFF) if host_bits < 32 else 0
    network = ip_int & mask
    broadcast = network | ((1 << host_bits) - 1) if host_bits > 0 else network
    total = 1 << host_bits
    if prefix == 32:
        hosts = 1
        first = network
        last = network
    elif prefix == 31:
        hosts = 2
        first = network
        last = broadcast
    else:
        hosts = total - 2
        first = network + 1
        last = broadcast - 1
    return network, broadcast, first, last, total, hosts, mask

def calc_compute(inp):
    ip = inp.get("ip_address")
    prefix = inp.get("prefix_length")
    ip_int = _parse_ip(ip)
    if ip_int is None:
        return {"error": "The IP address must be four numbers from zero to 255 separated by dots."}
    if not _is_whole(prefix) or prefix < 0 or prefix > 32:
        return {"error": "The prefix length must be a whole number from zero to thirty-two."}
    network, broadcast, first, last, total, hosts, mask = _subnet(ip_int, prefix)
    return {"ip_address": ip, "prefix_length": prefix,
            "network_address": _ip_str(network),
            "broadcast_address": _ip_str(broadcast),
            "first_host": _ip_str(first),
            "last_host": _ip_str(last),
            "total_addresses": total,
            "host_count": hosts,
            "subnet_mask": _ip_str(mask),
            "wildcard_mask": _ip_str(mask ^ 0xFFFFFFFF)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("An address of " + _fmt(res["ip_address"]) + " with a prefix of " +
            _fmt(res["prefix_length"]) + " gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The host count is the total addresses minus two: " +
            _fmt(res["total_addresses"]) + " minus two, is " +
            _fmt(res["host_count"]) + " hosts.")

def reject_line(inp, res):
    return (f"An address of {_fmt(inp.get('ip_address'))} with a prefix of "
            f"{_fmt(inp.get('prefix_length'))} is rejected: {res['error']}")

def step_lines(inp, res):
    return ["An address of " + _fmt(inp["ip_address"]) + " with a prefix of " +
            _fmt(inp["prefix_length"]) + " has a mask of " + _fmt(res["subnet_mask"]) + ".",
            "The network address is " + _fmt(res["network_address"]) + " and the broadcast address is " +
            _fmt(res["broadcast_address"]) + ".",
            "The total addresses are " + _fmt(res["total_addresses"]) + ", so the host count is " +
            _fmt(res["host_count"]) + "."]

def alt_line(inp, res):
    return ("The broadcast minus the network plus one is " +
            _fmt(_parse_ip(res["broadcast_address"]) - _parse_ip(res["network_address"]) + 1) +
            " addresses, the same total.")

def alt_agrees(inp, res):
    return _parse_ip(res["broadcast_address"]) - _parse_ip(res["network_address"]) + 1 == res["total_addresses"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"network {_fmt(res['network_address'])}",
            f"broadcast {_fmt(res['broadcast_address'])}",
            f"first host {_fmt(res['first_host'])}",
            f"last host {_fmt(res['last_host'])}",
            f"total addresses {_fmt(res['total_addresses'])}",
            f"host count {_fmt(res['host_count'])}",
            f"mask {_fmt(res['subnet_mask'])}",
            f"wildcard {_fmt(res['wildcard_mask'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        ip_int = rng.randrange(0, 1 << 32)
        prefix = rng.choice([16, 20, 24, 24, 28, 30])
        _n, _b, _f, _l, _t, hosts, _m = _subnet(ip_int, prefix)
        if hosts > 1000:
            over += 1
    return f"100 seeded subnets: {over} with a host count over 1000 and {100 - over} at or under it."

inputs = {'ip_address': '192.168.1.10', 'prefix_length': 24}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

