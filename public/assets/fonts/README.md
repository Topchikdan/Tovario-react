# Шрифты Tovario

Чтобы сайт переключился с резервных Google Fonts (Manrope / Inter) на
настоящие фирменные шрифты — положите файлы строго по этим путям
(имена и регистр важны, без зипов и подпапок):

```
public/assets/fonts/
├── Yiggivoo UC/
│   ├── Yiggivoo UC.ttf
│   └── Yiggivoo UC_I.ttf            (курсив, опционально)
├── neris/
│   └── Neris-SemiBold.ttf
├── GT Eesti Pro Display/
│   ├── gteestiprodisplay_thin.otf
│   ├── gteestiprodisplay_light.otf
│   ├── gteestiprodisplay_regular.otf
│   ├── gteestiprodisplay_medium.otf
│   ├── gteestiprodisplay_bold.otf
│   └── gteestiprodisplay_ultrabold.otf
└── Aquawax Fx Trial/
    ├── Aquawax-Fx-Medium-trial.ttf
    └── Aquawax-Fx-Bold-Italic-trial.ttf
```

Больше ничего менять не нужно — пути уже прописаны в `src/UI/fonts.scss`.
Если какого-то файла не будет, браузер просто проигнорирует этот
`@font-face` и тихо использует резервный шрифт — сайт не сломается.

Где какой шрифт используется (см. `src/UI/_variables.scss`):
- **Yiggivoo UC** (`--font-brand`) — только слово «Tovario» в шапке.
- **Neris SemiBold** (`--font-body`) — шапка, подвал, поиск, мелкий служебный текст.
- **GT Eesti Pro Display** (`--font-display`) — все заголовки, цены, названия товаров, основной текст.
- **Aquawax Fx Trial** (`--font-button`) — текст на всех кнопках-действиях.
