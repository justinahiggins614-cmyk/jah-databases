# NVIDIA Blackwell Ultra B300 Signature Database

The Blackwell Ultra refresh GPU: more memory and faster dense FP4 than B200, aimed at reasoning-model inference.

SPEC SHEET
Architecture: Blackwell Ultra, dual-die, 208 billion transistors, TSMC 4NP, 160 streaming multiprocessors, 640 fifth-generation Tensor Cores, about 20,480 CUDA cores. Memory: up to 288 GB HBM3e (12-high stacks), 8 TB/s bandwidth; shipping systems expose less (about 262-270 GB per GPU in HGX/DGX, reported). Tensor NVFP4: up to 15 PFLOPS dense in GB300 form, about 13.5 PFLOPS dense derived from DGX B300; 20 PFLOPS sparse. Attention throughput about 2x B200 (vendor claim). NVLink 1.8 TB/s. Power: about 1,100 W air-cooled bin to 1,400 W liquid. Compute capability 10.3 (sm_103). Announced GTC March 2025.

WHAT IT IS FOR
HGX/DGX B300 nodes and GB300 racks for memory-heavy reasoning inference.

NOTES
FP64 is deprioritized versus Hopper; traditional double-precision HPC gains less. Per-GPU figures vary by system; dense/sparse must be stated.

Provenance: Factual specifications from public sources, fact-checked 2026-12-15; reported/unverified figures labeled as such. Trademark names used for factual identification only; no affiliation or endorsement. Signature edition is original design by Anonymous of Peace.
Licensing: Catalog/design text CC0. Product names are trademarks of their owner, used factually.
By Anonymous of Peace. Free forever.
