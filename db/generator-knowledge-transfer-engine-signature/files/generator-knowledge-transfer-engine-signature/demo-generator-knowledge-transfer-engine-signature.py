"""Demo program for the Generator Knowledge Transfer Engine Database (generator-knowledge-transfer-engine-signature).
Run: python3 demo-generator-knowledge-transfer-engine-signature.py
"""
sources = 3
lessons_per_source = 7
total_lessons = sources * lessons_per_source
facts_per_lesson = 6
total_facts = total_lessons * facts_per_lesson
targets = 3
total_transfers = total_facts * targets
print("sources:", sources)
print("lessons per source:", lessons_per_source)
print("total lessons:", total_lessons)
print("facts per lesson:", facts_per_lesson)
print("total facts:", total_facts)
print("targets:", targets)
print("total transfers:", total_transfers)
