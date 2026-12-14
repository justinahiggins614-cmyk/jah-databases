"""Demo program for the Boundless Digital Institution Generator Database (boundless-digital-institution-generator-signature).
Run: python3 demo-boundless-digital-institution-generator-signature.py
"""
departments = 3
courses_per_department = 8
learners_per_course = 20
total_courses = departments * courses_per_department
total_learners = total_courses * learners_per_course
print("departments:", departments)
print("courses per department:", courses_per_department)
print("total courses:", total_courses)
print("learners per course:", learners_per_course)
print("total learners:", total_learners)
