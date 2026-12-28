---
id: overview
slug: /
sidebar_label: Обзор
---

# Outfitly

Учебное приложение для личного гардероба: вещи по категориям, их характеристики,
образы, публикация и доступ по ссылке.

**[Открыть демо Outfitly](https://outfitlyapp.ru/)**

## Что можно сделать

1. Добавьте вещь в гардероб. Укажите категорию и характеристики, загрузите фото.
2. Соберите образ из сохранённых вещей.
3. Опубликуйте образ или отправьте ссылку на него.

## Реализация

- API на ASP.NET Core (.NET 10), хранение данных в PostgreSQL через EF Core.
- Интерфейс на HTML, CSS и JavaScript без фреймворка.
- Автотесты бэкенда и фронтенда в GitHub Actions. После успешных проверок основной ветки запускается автоматический деплой.

## Навигация

- [Документация](docs/README.md) — выбор документа по вопросу.
- [Архитектура](docs/architecture.md) — слои, модель данных и границы ответственности.
- [Разработка и запуск](docs/development.md) — требования, конфигурация и проверки.
- [HTTP API](src/backend/Outfitly.Api/README.md) — маршруты и контракты.

Для знакомства с проектом начните с архитектуры. Контракты и инструкции запуска
описаны в соответствующих документах.

## Структура

```text
src/backend/    # Domain, Application, Infrastructure, Api
src/frontend/   # HTML/CSS/JavaScript и скрипты разработки
tests/backend/  # xUnit: домен, use cases, хранение, HTTP
tests/frontend/ # HTTP-проверки dev server
docs/           # Архитектура и навигация
.github/workflows/ # CI: backend с PostgreSQL и frontend
```

