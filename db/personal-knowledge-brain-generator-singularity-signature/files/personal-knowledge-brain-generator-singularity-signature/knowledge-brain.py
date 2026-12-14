"""Personal Knowledge Brain — full working tool (priority extra file).
Builds a searchable index from the notes you supply and answers searches.
Run: python3 knowledge-brain.py [query word]
"""
import sys

NOTES = [
    ("Garden notes", "tomatoes basil watering compost sun soil harvest"),
    ("Recipe cards", "tomato soup basil bread oven supper family"),
    ("Travel diary", "train coast sun market walking harbour supper"),
    ("Book quotes", "garden patience reading light morning pages"),
]

def build_index(notes):
    index = {}
    for title, text in notes:
        for word in (title + " " + text).lower().split():
            index.setdefault(word, []).append(title)
    return index

def search(index, query):
    query = query.lower()
    hits = []
    for word, titles in index.items():
        if query in word:
            hits.extend(titles)
    return sorted(set(hits))

if __name__ == "__main__":
    index = build_index(NOTES)
    print("Indexed " + str(len(NOTES)) + " notes, " + str(len(index)) + " distinct words.")
    query = sys.argv[1] if len(sys.argv) > 1 else "garden"
    hits = search(index, query)
    print("Search '" + query + "' finds " + str(len(hits)) + " notes: " + ", ".join(hits) + ".")
