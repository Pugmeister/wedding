#!/usr/bin/env python3
"""Сборщик модульного свадебного приглашения и генератор именных страниц.

Запуск:
    python generate.py
    python generate.py guests.csv

Исходники лежат в src/: HTML-блоки, CSS и JS.
На выходе создаются полностью самостоятельные HTML-файлы.
"""
import csv
import html
import pathlib
import re
import shutil
import sys

ROOT = pathlib.Path(__file__).resolve().parent
SRC = ROOT / "src"

BLOCKS = [
    "hero", "ticker", "countdown", "story", "program",
    "place", "wishes", "cake", "contacts",
]
STYLES = [
    "base.css", "sections.css", "effects.css", "cat.css",
    "gallery.css", "theme.css", "responsive.css",
]
SCRIPTS = [
    "progress.js", "reveal.js", "interactions.js", "countdown.js", "cat.js",
]

TR = dict(zip(
    "абвгдеёжзийклмнопрстуфхцчшщъыьэюя",
    ["a", "b", "v", "g", "d", "e", "e", "zh", "z", "i", "y", "k",
     "l", "m", "n", "o", "p", "r", "s", "t", "u", "f", "kh", "ts",
     "ch", "sh", "sch", "", "y", "", "e", "yu", "ya"]
))


def slug(text):
    text = "".join(TR.get(char, char) for char in text.lower())
    return re.sub(r"[^a-z0-9]+", "-", text).strip("-") or "guest"


def read_parts(folder, names):
    return "\n\n".join((folder / name).read_text(encoding="utf-8").strip() for name in names)


def build_template():
    """Собирает один standalone HTML из отдельных исходных блоков."""
    shell = (SRC / "template.html").read_text(encoding="utf-8")
    styles = "<style>\n" + read_parts(SRC / "styles", STYLES) + "\n</style>"
    scripts = "<script>\n" + read_parts(SRC / "scripts", SCRIPTS) + "\n</script>"
    blocks = "\n\n".join(
        (SRC / "blocks" / f"{name}.html").read_text(encoding="utf-8").strip()
        for name in BLOCKS
    )
    return (
        shell.replace("{{STYLES}}", styles)
             .replace("{{BLOCKS}}", blocks)
             .replace("{{SCRIPTS}}", scripts)
    )


def personalize(template, greeting, name):
    return (template
            .replace("{{GREETING}}", html.escape(greeting))
            .replace("{{NAME}}", html.escape(name)))


def main():
    source_csv = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "guests.csv"
    template = build_template()

    # Общая демонстрационная страница — приглашение для друзей.
    preview = personalize(template, "Дорогие", "друзья")
    (ROOT / "index.html").write_text(preview, encoding="utf-8")

    # Сохраняем собранный шаблон с плейсхолдерами для быстрой проверки.
    (ROOT / "template.html").write_text(template, encoding="utf-8")

    if not source_csv.is_absolute():
        source_csv = (ROOT / source_csv).resolve()
    if not source_csv.exists():
        raise FileNotFoundError(f"Не найден CSV-файл: {source_csv}")

    lines = source_csv.read_text(encoding="utf-8-sig").splitlines()
    if not lines:
        print("CSV-файл пустой — index.html обновлён, именные страницы не созданы.")
        return

    delimiter = ";" if lines[0].count(";") >= lines[0].count(",") else ","
    output = ROOT / "out"
    output.mkdir(exist_ok=True)

    # Удаляем только ранее сгенерированные HTML, не трогая другие файлы.
    for old_html in output.glob("*.html"):
        old_html.unlink()

    photos = ROOT / "photos"
    if photos.is_dir():
        shutil.copytree(photos, output / "photos", dirs_exist_ok=True)

    used = set()
    count = 0
    for row in csv.DictReader(lines, delimiter=delimiter):
        name = (row.get("name") or "").strip()
        if not name:
            continue

        greeting = (row.get("greeting") or "").strip() or "Дорогие"
        base = slug((row.get("file") or "").strip() or name)
        filename, suffix = base, 2
        while filename in used:
            filename, suffix = f"{base}-{suffix}", suffix + 1
        used.add(filename)

        page = personalize(template, greeting, name)
        (output / f"{filename}.html").write_text(page, encoding="utf-8")
        print(f"out/{filename}.html  <-  {greeting} {name}")
        count += 1

    print(f"Готово: создано {count} именных приглашений в папке out/.")


if __name__ == "__main__":
    main()
