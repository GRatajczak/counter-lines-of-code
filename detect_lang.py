import os
from constants import KNOWN_EXT

def detect_lang(file_path):
    _, ext = os.path.splitext(file_path)
    ext = ext.lower()
    # nie wali errorem jak nie znajdzie rozszerzenia => [ext] juz strzeli errorem a tego nie chcemy
    lang = KNOWN_EXT.get(ext)
    if lang is not None:
        return lang