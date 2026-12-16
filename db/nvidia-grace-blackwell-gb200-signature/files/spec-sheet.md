# NVIDIA Grace Blackwell GB200 Superchip Signature Database

One Grace CPU fused with two Blackwell B200 GPUs on a single module, linked coherently so CPU and GPUs share memory.

SPEC SHEET
Components: 1 Grace CPU (72 Arm Neoverse V2 cores) plus 2 Blackwell B200 GPUs. GPU memory: 384 GB HBM3e total physical, about 372 GB in NVL72 systems, 16 TB/s combined bandwidth. CPU memory: 480 GB LPDDR5X per superchip in rack systems (reported per configuration). NVLink-C2C CPU-GPU link 900 GB/s coherent. Tensor FP4: up to 40 PFLOPS sparse per superchip. Power: about 2,700 W per superchip including Grace (reported). Compute capability 10.0.

WHAT IT IS FOR
Building block of GB200 NVL72 racks and Grace Blackwell servers.

NOTES
The superchip is a module, not a single die; Grace handles orchestration and data preparation while the GPUs compute.

Provenance: Factual specifications from public sources, fact-checked 2026-12-15; reported/unverified figures labeled as such. Trademark names used for factual identification only; no affiliation or endorsement. Signature edition is original design by Anonymous of Peace.
Licensing: Catalog/design text CC0. Product names are trademarks of their owner, used factually.
By Anonymous of Peace. Free forever.
