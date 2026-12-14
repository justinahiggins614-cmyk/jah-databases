"""Demo program for the Generator Output Comparison Engine Database (generator-output-comparison-engine-signature).
Run: python3 demo-generator-output-comparison-engine-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
outputs = 7
output_pairs = outputs * (outputs - 1) // 2
divisor = 2
fields_per_output = 7
rounds = 2
total_cells = output_pairs * fields_per_output * rounds
differences = 4
matching_cells = total_cells - differences
import math
match_numerator = matching_cells // math.gcd(matching_cells, total_cells)
match_denominator = total_cells // math.gcd(matching_cells, total_cells)
match_decimal = match_numerator / match_denominator
print("outputs:", outputs)
print("outputs minus one:", outputs - 1)
print("output pairs:", output_pairs)
print("divisor:", divisor)
print("fields per output:", fields_per_output)
print("rounds:", rounds)
print("total cells:", total_cells)
print("differences:", differences)
print("matching cells:", matching_cells)
print("match numerator:", match_numerator)
print("match denominator:", match_denominator)
print("match decimal:", _fmt(match_decimal))
