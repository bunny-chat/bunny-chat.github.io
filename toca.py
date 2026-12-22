import re, subprocess, sys

subprocess.run(['adb', 'shell', 'uiautomator', 'dump', '/sdcard/u.xml'], capture_output=True)
r = 0
x = subprocess.run(['adb', 'exec-out', 'cat', '/sdcard/u.xml'], capture_output=True, text=True).stdout
m = [n for n in re.findall(r'<node[^>]*>', x) if 'text="' + sys.argv[1] in n]
print('achou', sys.argv[1], len(m))
if m:
    a, b, c, d = map(int, re.search(r'bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"', m[-1]).groups())
    subprocess.run(['adb', 'shell', 'input', 'tap', str((a + c) // 2), str((b + d) // 2)])
