"""Demo program for the Generator Provenance and Attribution Engine Database (generator-provenance-and-attribution-engine-signature).
Run: python3 demo-generator-provenance-and-attribution-engine-signature.py
"""
records = 6
sources_per_record = 6
total_sources = records * sources_per_record
attributions_per_source = 2
total_attributions = total_sources * attributions_per_source
copies_per_attribution = 2
total_copies = total_attributions * copies_per_attribution
print("records:", records)
print("sources per record:", sources_per_record)
print("total sources:", total_sources)
print("attributions per source:", attributions_per_source)
print("total attributions:", total_attributions)
print("copies per attribution:", copies_per_attribution)
print("total copies:", total_copies)
