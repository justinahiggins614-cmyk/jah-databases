"""Demo program for the Apex Intelligence Architecture Generator Database (apex-intelligence-architecture-generator-signature).
Run: python3 demo-apex-intelligence-architecture-generator-signature.py
"""
blocks = 7
cores_per_block = 7
total_cores = blocks * cores_per_block
divisor = 2
channels_per_block = cores_per_block * (cores_per_block - 1) // divisor
total_channels = blocks * channels_per_block
print("blocks:", blocks)
print("cores per block:", cores_per_block)
print("cores per block minus one:", cores_per_block - 1)
print("total cores:", total_cores)
print("divisor:", divisor)
print("channels per block:", channels_per_block)
print("total channels:", total_channels)
