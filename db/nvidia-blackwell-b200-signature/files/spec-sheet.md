# NVIDIA Blackwell B200 Signature Database

The main data-center Blackwell GPU: two dies acting as one, built for training and serving frontier AI models.

SPEC SHEET
Architecture: Blackwell, two reticle-limited dies, 208 billion transistors, TSMC 4NP, 10 TB/s NV-HBI die-to-die link, fifth-generation Tensor Cores, second-generation Transformer Engine with FP4/FP6/FP8. Memory: up to 192 GB HBM3e physical, 180 GB exposed in DGX/HGX systems, 8 TB/s bandwidth. Tensor FP4: about 9-10 PFLOPS dense, 18-20 PFLOPS sparse depending on power bin. NVLink fifth generation 1.8 TB/s per GPU. Power: about 1,000 W air-cooled HGX, up to 1,200 W liquid-cooled. Compute capability 10.0 (sm_100).

WHAT IT IS FOR
8-GPU HGX and DGX B200 nodes for large-model training and inference.

NOTES
Dense versus sparse and power bin explain differing headline PFLOPS; always state which. 192 GB is the chip figure, 180 GB the common system figure.

Provenance: Factual specifications from public sources, fact-checked 2026-12-15; reported/unverified figures labeled as such. Trademark names used for factual identification only; no affiliation or endorsement. Signature edition is original design by Anonymous of Peace.
Licensing: Catalog/design text CC0. Product names are trademarks of their owner, used factually.
By Anonymous of Peace. Free forever.
