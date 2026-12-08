# Данные рейтинга ФБИ

## Файлы

| Файл | Назначение |
|------|------------|
| `tournament-autumn-2026.xlsx` | Исходная турнирная таблица (копия Excel) |
| `ranking-data.js` | JS-модуль для сайта (`window.FBI_RANKING`) |

Пересборка после правки Excel:

```bash
python scripts/build-ranking-data.py
```

## Структура листа «Рейтинг ФБИ»

| Колонка | Поле в JS | Описание |
|---------|-----------|----------|
| Место | `place` | Итоговое место 1…12 |
| Участник (ФИО) | `fullName` / `name` | Полное и короткое имя |
| Группа | `group` | А / В / С |
| Итоговый этап / место | `stage` | 1 место, 1/4, группа… |
| Побед в матчах | `wins` | (уточняется по протоколам) |
| Выиграно партий | `framesWon` | |
| Забито шаров | `balls` | |
| Разница шаров | `ballDiff` | |
| База за этап | `basePoints` | |
| Бонус за победы | `bonusPoints` | |
| Итого рейтинг | `points` | Баллы рейтинга ФБИ |
| Дисциплина | `discipline` | |

## Структура листа «Группы и Плей-офф»

Матчи → массив `matches[]` у игрока:

- `stage`, `code`, `opponent`, `opponentFull`
- `result` (`W` / `L`), `score`, `frames[]`

## Фото

Папка: `assets/img/players/`

Ожидаемые имена файлов:

```
alekseev.jpg, koshelev.jpg, lozovoy.jpg, appel.jpg,
toshpulatov.jpg, dzhamdari.jpg, fedorenko.jpg, kolyuzhny.jpg,
leonov.jpg, sivakov.jpg, kolobov.jpg, zaytsev.jpg
```

Если файла нет — на сайте показываются инициалы.
