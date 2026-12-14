"""Demo program for the Universal Education Architecture Generator Database (universal-education-architecture-generator-signature).
Run: python3 demo-universal-education-architecture-generator-signature.py
"""
schools = 7
classes_per_school = 6
students_per_class = 25
students_per_school = classes_per_school * students_per_class
total_students = schools * students_per_school
total_classes = schools * classes_per_school
teachers = total_classes
print("schools:", schools)
print("classes per school:", classes_per_school)
print("students per class:", students_per_class)
print("students per school:", students_per_school)
print("total students:", total_students)
print("total classes:", total_classes)
print("teachers:", teachers)
