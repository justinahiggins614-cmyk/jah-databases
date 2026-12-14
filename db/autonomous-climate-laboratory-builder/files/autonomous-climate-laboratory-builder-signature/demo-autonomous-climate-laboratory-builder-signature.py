"""Demo program for the Autonomous Climate Laboratory Builder Database (autonomous-climate-laboratory-builder-signature).
Run: python3 demo-autonomous-climate-laboratory-builder-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
def _fmt_sig(v):
    return "%.6g" % v
starting = 0.1
trend = 0.018000000000000002
years = 14
final_anomaly = starting + trend * years
mean_anomaly = starting + trend * (years - 1) / 2
print("starting anomaly:", _fmt(starting))
print("trend per year:", _fmt(trend))
print("years:", years)
print("years minus one:", years - 1)
print("final anomaly:", _fmt_sig(final_anomaly))
print("mean anomaly:", _fmt(mean_anomaly))
print("final value:", _fmt_sig(final_anomaly))
print("error bound: 5e-07")
