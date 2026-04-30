# AGENTS.md

## Scope

- This file covers the repo root at `/home/user/pyw`.
- There are more specific instruction files in `local_version/AGENTS.md` and `web_version/AGENTS.md`; follow the nearest one when working inside those directories.

## Verified Entry Points

- Root scripts:
  - `python main.py`
  - `python dhdh.py`
  - `python Example1.py`
- OCR app:
  - `python OCR/digit_recognition.py`
- Quiz apps are static browser apps, not Python packages:
  - `quiz/index.html`
  - `quiz-app/index.html`

## Repo Shape

- `OCR/digit_recognition.py` is a self-contained Pygame + TensorFlow digit recognizer that trains on MNIST at startup before opening the canvas.
- `local_version/app.py` is a separate local Pygame digit recognizer entrypoint.
- `web_version/app.py` is a separate Flask entrypoint with inline HTML and a `/predict` JSON route.
- `quiz/` and `quiz-app/` are plain HTML/CSS/JS apps with `index.html` loading `data.js` and `app.js` directly.

## Environment Facts

- Python version is pinned via `.python-version` to `3.12`.
- Root `pyproject.toml` only declares a minimal project and `requires-python >=3.12`; it does not declare lint, typecheck, test, or dependency tooling.
- Do not assume `ruff`, `mypy`, `pytest`, or `uv` are repo-standard at the root unless you verify them in the specific subproject you are editing.

## Search / Edit Gotchas

- `OCR/local_version/venv/` is checked into the repo and contains many third-party files. Exclude it from searches unless you intentionally need vendored environment contents.
- `quiz/` and `quiz-app/` are separate copies with similar file names; make sure you edit the intended one.

## Verification

- No formal test suite or CI config was found at the repo root.
- Prefer focused verification by running the exact entrypoint you changed.
모든 문제 작성 시 확인사항
1. 정답이 하나 뿐인가?
-다른 해석 가능 시 조건 명시 (예: 면적 기준, 2024년 기준)

2. 최상급 표현에 기준이 있는가?
- '가장 큰' '최초의' 등 표현에 측정 기준 명시

3. 시간과 범위가 명확한가?
- 변할 수 있는 정보는 시점 명시
- 지리적 분류적 범위 한정

4. 교차 검증했는가?
- 의심스러운 정보는 2개 이상 출처 확인
- 논란 있는 내용은 주류 학설 기준
