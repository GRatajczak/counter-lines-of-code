from constants import LANG_PYTHON, LANG_TYPESCRIPT

def count_loc(fpaty, lang):
    with open(fpaty) as file:
        data = file.read()
        loc = 0
        # lines = [line for line in data.splitlines() if line.strip() !  = ""]
        for line in data.splitlines():
            line = line.strip()
            if line == '':
                continue
            if lang == LANG_PYTHON and line.startswith('#'):
                continue
            if lang == LANG_TYPESCRIPT and (line.startswith('//') or line.startswith('{')):
                continue
            loc += 1
        return  loc