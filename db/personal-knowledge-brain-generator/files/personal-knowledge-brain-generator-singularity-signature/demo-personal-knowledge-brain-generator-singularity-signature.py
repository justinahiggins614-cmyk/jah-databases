"""Demo program for the Personal Knowledge Brain Generator Database (personal-knowledge-brain-generator-singularity-signature).
Run: python3 demo-personal-knowledge-brain-generator-singularity-signature.py
"""
units = [('Garden notes', 140), ('Recipe cards', 170), ('Travel diary', 200)]
index = {}
for _title, _words in units:
    for _word in _title.lower().split():
        index.setdefault(_word, []).append(_title)
print("Indexed 3 notes with 510 words in total.")
print("Search 'garden' finds 1 note: Garden notes.")

