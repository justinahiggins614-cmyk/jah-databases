"""Demo program for the Universal Information Object Generator Database (universal-information-object-generator-signature).
Run: python3 demo-universal-information-object-generator-signature.py
"""
objects = 4
fields_per_object = 6
total_fields = objects * fields_per_object
bytes_per_field = 8
total_bytes = total_fields * bytes_per_field
object_pairs = objects * (objects - 1) // 2
divisor = 2
print("objects:", objects)
print("objects minus one:", objects - 1)
print("fields per object:", fields_per_object)
print("divisor:", divisor)
print("total fields:", total_fields)
print("bytes per field:", bytes_per_field)
print("total bytes:", total_bytes)
print("object pairs:", object_pairs)
