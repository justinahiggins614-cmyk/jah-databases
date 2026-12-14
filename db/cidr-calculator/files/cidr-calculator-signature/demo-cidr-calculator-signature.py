"""Demo program for the CIDR Calculator Database (cidr-calculator-signature).
Run: python3 demo-cidr-calculator-signature.py
The calculator computes from the numbers given.
"""
# cidr-calculator-signature record 1: What A CIDR Calculator Is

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
    elif prefix == 31:
        hosts = 2
    else:
        hosts = total - 2
    return network, broadcast, total, hosts, mask

def calc_compute(inp):
    ip = inp.get("ip_address")
    prefix = inp.get("prefix_length")
    ip_int = _parse_ip(ip)
    if ip_int is None:
        return {"error": "The IP address must be four numbers from zero to 255 separated by dots."}
    if not _is_whole(prefix) or prefix < 0 or prefix > 32:
        return {"error": "The prefix length must be a whole number from zero to thirty-two."}
    network, broadcast, total, hosts, mask = _subnet(ip_int, prefix)
    return {"ip_address": ip, "prefix_length": prefix,
            "cidr_notation": _ip_str(network) + "/" + str(prefix),
            "network_address": _ip_str(network),
            "broadcast_address": _ip_str(broadcast),
            "subnet_mask": _ip_str(mask),
            "wildcard_mask": _ip_str(mask ^ 0xFFFFFFFF),
            "total_addresses": total,
            "host_count": hosts,
            "address_range": _ip_str(network) + " to " + _ip_str(broadcast)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("An address of " + _fmt(res["ip_address"]) + " with a prefix of " +
            _fmt(res["prefix_length"]) + " gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The total addresses are two to the power of thirty-two minus the "
            "prefix: the total here is " + _fmt(res["total_addresses"]) +
            " addresses, with " + _fmt(res["host_count"]) + " hosts.")

def reject_line(inp, res):
    return (f"An address of {_fmt(inp.get('ip_address'))} with a prefix of "
            f"{_fmt(inp.get('prefix_length'))} is rejected: {res['error']}")

def step_lines(inp, res):
    return ["An address of " + _fmt(inp["ip_address"]) + " with a prefix of " +
            _fmt(inp["prefix_length"]) + " has the notation " + _fmt(res["cidr_notation"]) + ".",
            "The mask is " + _fmt(res["subnet_mask"]) + " and the wildcard is " +
            _fmt(res["wildcard_mask"]) + ".",
            "The range is " + _fmt(res["address_range"]) + ", holding " +
            _fmt(res["total_addresses"]) + " addresses."]

def alt_line(inp, res):
    m = [int(x) for x in res["subnet_mask"].split(".")]
    w = [int(x) for x in res["wildcard_mask"].split(".")]
    sums = [a + b for a, b in zip(m, w)]
    return ("The mask plus the wildcard, octet by octet, is " +
            ".".join(str(x) for x in sums) + ", the full mask.")

def alt_agrees(inp, res):
    m = [int(x) for x in res["subnet_mask"].split(".")]
    w = [int(x) for x in res["wildcard_mask"].split(".")]
    return all(a + b == 255 for a, b in zip(m, w))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"notation {_fmt(res['cidr_notation'])}",
            f"network {_fmt(res['network_address'])}",
            f"broadcast {_fmt(res['broadcast_address'])}",
            f"mask {_fmt(res['subnet_mask'])}",
            f"wildcard {_fmt(res['wildcard_mask'])}",
            f"total addresses {_fmt(res['total_addresses'])}",
            f"host count {_fmt(res['host_count'])}",
            f"range {_fmt(res['address_range'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        ip_int = rng.randrange(0, 1 << 32)
        prefix = rng.choice([8, 12, 16, 20, 24, 28])
        _n, _b, total, _h, _m = _subnet(ip_int, prefix)
        if total > 65536:
            over += 1
    return f"100 seeded CIDR blocks: {over} with a total over 65536 and {100 - over} at or under it."

inputs = {'ip_address': '10.0.0.0', 'prefix_length': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

