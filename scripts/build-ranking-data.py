#!/usr/bin/env python3
"""
Пересборка data/ranking-data.js из Excel.

Источник по умолчанию:
  data/tournament-autumn-2026.xlsx

Запуск из корня проекта:
  python scripts/build-ranking-data.py

Ожидаемые листы Excel:
  «Рейтинг ФБИ» — сводная таблица мест и очков
  «Группы и Плей-офф» — протоколы матчей

Фото кладите в assets/img/players/{id}.jpg
  id: alekseev, koshelev, lozovoy, appel, toshpulatov,
      dzhamdari, fedorenko, kolyuzhny, leonov, sivakov, kolobov, zaytsev
"""

from __future__ import annotations

import json
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
DEFAULT_XLSX = DATA / "tournament-autumn-2026.xlsx"
SOURCE_FALLBACK = Path(
    r"D:\Мультимедия\1й стол\Турнир ОСЕННИЙ МАРАФОН\ТУРНИРНАЯ ТАБЛИЦА.xlsx"
)

PHOTO = {
    "Алексеев Андрей Олегович": "assets/img/players/alekseev.jpg",
    "Кошелев Дмитрий Владимирович": "assets/img/players/koshelev.jpg",
    "Лозовой Алексей Олегович": "assets/img/players/lozovoy.jpg",
    "Аппель Александр Александрович": "assets/img/players/appel.jpg",
    "Тошпулатов Жахонгир Тохирович": "assets/img/players/toshpulatov.jpg",
    "Джамдари Нур Мохаммад": "assets/img/players/dzhamdari.jpg",
    "Федоренко Сергей Анатольевич": "assets/img/players/fedorenko.jpg",
    "Колюжный Сергей Александрович": "assets/img/players/kolyuzhny.jpg",
    "Леонов Кирилл Дмитриевич": "assets/img/players/leonov.jpg",
    "Сиваков Вадим Анатольевич": "assets/img/players/sivakov.jpg",
    "Колобов Антон Николаевич": "assets/img/players/kolobov.jpg",
    "Зайцев Олег Владимирович": "",  # положите zaytsev.jpg при появлении фото
}

SLUG = {
    "Алексеев Андрей Олегович": "alekseev",
    "Кошелев Дмитрий Владимирович": "koshelev",
    "Лозовой Алексей Олегович": "lozovoy",
    "Аппель Александр Александрович": "appel",
    "Тошпулатов Жахонгир Тохирович": "toshpulatov",
    "Джамдари Нур Мохаммад": "dzhamdari",
    "Федоренко Сергей Анатольевич": "fedorenko",
    "Колюжный Сергей Александрович": "kolyuzhny",
    "Леонов Кирилл Дмитриевич": "leonov",
    "Сиваков Вадим Анатольевич": "sivakov",
    "Колобов Антон Николаевич": "kolobov",
    "Зайцев Олег Владимирович": "zaytsev",
}


def short_name(full: str) -> str:
    parts = full.split()
    if len(parts) >= 2:
        return f"{parts[1][0]}. {parts[0]}"
    return full


def slugify(full: str) -> str:
    return SLUG.get(full, re.sub(r"[^a-z0-9]+", "-", full.lower()))


def main() -> None:
    import openpyxl

    DATA.mkdir(exist_ok=True)
    xlsx = DEFAULT_XLSX
    if not xlsx.exists() and SOURCE_FALLBACK.exists():
        shutil.copy2(SOURCE_FALLBACK, xlsx)

    if not xlsx.exists():
        raise SystemExit(f"Excel not found: {xlsx}")

    wb = openpyxl.load_workbook(xlsx, data_only=True)
    ws = wb["Рейтинг ФБИ"]
    players: dict = {}
    order: list[str] = []

    for row in ws.iter_rows(min_row=9, max_row=20, values_only=True):
        place, full, group, stage, wins, frames, balls, ball_diff, base, bonus, points, disc = row[:12]
        if not full or not isinstance(place, (int, float)):
            continue
        place = int(place)
        pid = slugify(full)
        photo = PHOTO.get(full, "")
        expected = f"assets/img/players/{pid}.jpg"
        if not photo and (ROOT / expected).exists():
            photo = expected
        players[pid] = {
            "id": pid,
            "place": place,
            "name": short_name(full),
            "fullName": full,
            "photo": photo,
            "group": group,
            "stage": stage,
            "wins": int(wins or 0),
            "framesWon": int(frames or 0),
            "balls": int(balls or 0),
            "ballDiff": int(ball_diff or 0),
            "basePoints": int(base or 0),
            "bonusPoints": int(bonus or 0),
            "points": int(points or 0),
            "discipline": disc,
            "club": "Клуб «ВАДА»",
            "role": "champion" if place == 1 else "contender",
            "contenderRank": None if place == 1 else place - 1,
            "matches": [],
            "losses": 0,
            "matchesPlayed": 0,
        }
        order.append(pid)

    ws2 = wb["Группы и Плей-офф"]
    for row in ws2.iter_rows(min_row=6, max_row=34, values_only=True):
        stage, code, p1, p2 = row[0], row[1], row[2], row[3]
        if not p1 or not p2:
            continue
        if stage in (
            None,
            "СТАДИЯ ПЛЕЙ-ОФФ (1/4 ФИНАЛА, 1/2 ФИНАЛА, МАТЧ ЗА 3-Е МЕСТО, ФИНАЛ)",
            "Стадия",
        ):
            continue
        winner = row[12]
        score = row[13]
        frames = []
        for a, b in ((4, 5), (6, 7), (8, 9)):
            if row[a] is not None and row[b] is not None:
                frames.append(f"{row[a]}:{row[b]}")
        note = score if isinstance(score, str) else ""
        for full in (p1, p2):
            pid = slugify(full)
            if pid not in players:
                continue
            opp = p2 if full == p1 else p1
            won = winner == full
            players[pid]["matches"].append(
                {
                    "stage": stage,
                    "code": code,
                    "opponent": short_name(opp),
                    "opponentFull": opp,
                    "result": "W" if won else "L",
                    "score": note,
                    "frames": frames,
                }
            )

    for p in players.values():
        w = sum(1 for m in p["matches"] if m["result"] == "W")
        l = sum(1 for m in p["matches"] if m["result"] == "L")
        p["wins"] = w
        p["losses"] = l
        p["matchesPlayed"] = w + l

    data = {
        "tournament": {
            "id": "autumn-2026",
            "title": "Осенний марафон 2026",
            "venue": "Клуб «ВАДА», Коммунарка, Москва",
            "discipline": "Московская пирамида",
            "sourceFile": "data/tournament-autumn-2026.xlsx",
        },
        "players": players,
        "ranking": {
            "championId": order[0],
            "contenderIds": order[1:11],
            "compactContenders": 6,
        },
        "photoGuide": {
            "folder": "assets/img/players/",
            "expected": {
                pid: players[pid]["photo"] or f"assets/img/players/{pid}.jpg"
                for pid in order
            },
            "missing": [pid for pid in order if not players[pid]["photo"]],
        },
    }

    out = DATA / "ranking-data.js"
    out.write_text(
        "/** Auto-built from data/tournament-autumn-2026.xlsx — regenerate: python scripts/build-ranking-data.py */\n"
        "window.FBI_RANKING = "
        + json.dumps(data, ensure_ascii=False, indent=2)
        + ";\n",
        encoding="utf-8",
    )
    print(f"Wrote {out}")
    print("Missing photos:", data["photoGuide"]["missing"])


if __name__ == "__main__":
    main()
