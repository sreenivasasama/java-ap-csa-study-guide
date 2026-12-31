"""Compile and run small Java snippets so every answer in the guide is checked by the JDK.
Snippet convention (same as the exam): members first, then '// in main:', then statements.
Without that marker the whole snippet is the body of main."""
import os, re, subprocess, tempfile
from concurrent.futures import ThreadPoolExecutor

def program(code):
    members, body = ('', code)
    if '// in main:' in code:
        members, body = code.split('// in main:', 1)
    imports = re.findall(r'^import .*;$', members + '\n' + body, re.M)
    members = re.sub(r'^import .*;$', '', members, flags=re.M)
    body = re.sub(r'^import .*;$', '', body, flags=re.M)
    # classes declared by the snippet must be static to be used from main
    members = re.sub(r'^(public\s+)?((abstract\s+)?class\s)', r'static \2', members, flags=re.M)
    return ('import java.util.*;\nimport java.io.*;\n' + '\n'.join(imports) +
            '\npublic class Main {\n' + members +
            '\npublic static void main(String[] args) throws Exception {\n' + body + '\n}\n}\n')

def run(code, files=None, stdin=''):
    """returns (kind, text): kind is ok, throw or compile"""
    with tempfile.TemporaryDirectory() as d:
        for n, t in (files or {}).items():
            open(os.path.join(d, n), 'w').write(t)
        open(os.path.join(d, 'Main.java'), 'w', encoding='utf-8').write(program(code))
        c = subprocess.run(['javac', '-encoding', 'utf-8', 'Main.java'], cwd=d, capture_output=True, text=True)
        if c.returncode:
            return 'compile', c.stderr
        try:
            r = subprocess.run(['java', '-Xss512k', '-cp', '.', 'Main'], cwd=d, input=stdin,
                               capture_output=True, text=True, timeout=30)
        except subprocess.TimeoutExpired:
            return 'timeout', ''
        out = r.stdout.rstrip('\n')
        if r.returncode:
            m = re.search(r'(?:java\.[\w.]*\.)?(\w+(?:Exception|Error))', r.stderr)
            name = m.group(1) if m else 'Error'
            return 'throw', (out + '\n' if out else '') + name
        return 'ok', out

def run_all(codes):
    with ThreadPoolExecutor(8) as ex:
        return list(ex.map(run, codes))

norm = lambda s: ' '.join(str(s).split())

def check_answer(code, correct):
    """None when the stated answer matches what Java really does, else a message"""
    kind, text = run(code)
    low = correct.lower()
    if low.startswith('compile'):
        return None if kind == 'compile' else f'expected compile error, got {kind}: {text}'
    if 'Exception' in correct or 'Error' in correct:
        name = re.search(r'\w+(?:Exception|Error)', correct).group(0)
        return None if kind == 'throw' and name in text else f'expected {name}, got {kind}: {text}'
    if kind == 'ok' and norm(text) == norm(correct):
        return None
    return f'stated {correct!r}, Java says {kind}: {text[:600]!r}'
