import os
from pprint import pprint
from collections import defaultdict
from detect_lang import detect_lang
from constants import LANG_PYTHON, LANG_TYPESCRIPT, COUNT_INTERNAL
from count_loc import count_loc
import time 
from datetime import datetime
import json

SCRIPT_DIR = os.path.dirname(__file__)
STATS_FPATH = f"{SCRIPT_DIR}/stats.json"

stats = []

def main():

    stats = defaultdict(int)
    total_loc = 0

    for path, dirs, files in os.walk(f"{SCRIPT_DIR}/staff_to_count"):
        for file in files:
            lang = detect_lang(file)
            fpath = f"{path}/{file}"
            
            if(lang is None):
                continue

            loc = count_loc(fpath, lang)
            
            stats[lang] += loc
            total_loc += loc

    return {
        "date": datetime.now().strftime(("%Y-%m-%d %H:%m")),
        "total": total_loc,
        "stats": dict(stats)
    }


if __name__ == '__main__':
    try:
        with open(STATS_FPATH) as f:
            stats = json.load(f)
    except FileNotFoundError:
        stats =[]
            
    while True:
        resp = main()
        stats.append(resp)
        with open(STATS_FPATH, "w") as f:
            json.dump(stats, f, indent=2)
        time.sleep(COUNT_INTERNAL)
