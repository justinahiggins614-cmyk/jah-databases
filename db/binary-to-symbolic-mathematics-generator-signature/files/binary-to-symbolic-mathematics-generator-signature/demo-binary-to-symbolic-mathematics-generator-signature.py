"""Demo program for the Binary-to-Symbolic Mathematics Generator Database (binary-to-symbolic-mathematics-generator-signature).
Run: python3 demo-binary-to-symbolic-mathematics-generator-signature.py
"""
binary_string = "111111010"
polynomial = "x^8 + x^7 + x^6 + x^5 + x^4 + x^3 + x"
print("binary:", binary_string)
print("polynomial:", polynomial)
print("at x = 2:", 506)
print("at x = 3:", 9831)
print("at x = 5:", 488255)
print("decimal value:", int(binary_string, 2))
