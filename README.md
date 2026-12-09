# Hello World CRUD — Spring Boot + H2 (disk)

> ⏱ **Podsumowanie działań** — od pierwszej komendy do opublikowanego produktu: **~14 minut** (2026-12-09, 22:58–23:12):
> - ✍️ wygenerowanie kodu (backend + frontend + konfiguracja): **~3 min** (16 plików) — 22:59–23:02
> - 🔨 zbudowanie (Maven), naprawa seedowania danych i testy na żywo (CRUD, walidacja 400, 404, trwałość danych po restarcie): **~6 min** — 23:02–23:05 (do tego ~2 min rozmowy/konfiguracji przed startem)
> - 🚀 konfigurowalne API + CORS, repo GitHub, publikacja na GitHub Pages: **~7 min** — 23:05–23:12

Projekt zgodny z zasadami czystego kodu i **architekturą 3-warstwową**:

```
Controller (REST API)  →  Service (logika biznesowa)  →  Repository (dostęp do danych)
        ↑ DTO (MessageRequest / MessageResponse)                ↑ Encja JPA (Message)
```

## Wymagania
- Java 17+
- Maven (lub użyj wbudowanego wrappera po dodaniu)

## Uruchomienie

```bash
mvn spring-boot:run
```

Aplikacja działa pod: **http://localhost:8080**

Przy pierwszym uruchomieniu baza H2 (plik `./data/hellodb.mv.db`) zostaje utworzona
i wypełniona wpisem **„Hello World"**, który wyświetla się na liście w frontendzie.

## Funkcje
- ✅ Napis „Hello World" pobierany z bazy H2 (tryb plikowy — dane na dysku)
- ✅ Frontend: responsywna lista CRUD (dodawanie, edycja inline, usuwanie)
- ✅ Walidacja (Bean Validation) + spójna obsługa błędów (`GlobalExceptionHandler`)
- ✅ DTO oddzielone od encji JPA
- ✅ Konsola H2: http://localhost:8080/h2-console (JDBC URL: `jdbc:h2:file:./data/hellodb`, user: `sa`)

## API

| Metoda | Ścieżka              | Opis                    |
|--------|----------------------|-------------------------|
| GET    | `/api/messages`      | Lista wszystkich wpisów |
| GET    | `/api/messages/{id}` | Wpis po id              |
| POST   | `/api/messages`      | Dodanie wpisu           |
| PUT    | `/api/messages/{id}` | Aktualizacja wpisu      |
| DELETE | `/api/messages/{id}` | Usunięcie wpisu         |

Przykładowe body (POST/PUT):
```json
{ "content": "Hello World" }
```

## Struktura projektu

```
src/main/java/com/example/helloworld/
├── HelloWorldApplication.java      # klasa startowa
├── controller/
│   └── MessageController.java      # warstwa PREZENTACJI (REST)
├── service/
│   └── MessageService.java         # warstwa LOGIKI BIZNESOWEJ
├── repository/
│   └── MessageRepository.java      # warstwa PERSYSTENCJI
├── model/
│   └── Message.java                # encja JPA
├── dto/
│   ├── MessageRequest.java         # wejście API (walidacja)
│   └── MessageResponse.java        # wyjście API
└── exception/
    ├── MessageNotFoundException.java
    └── GlobalExceptionHandler.java

src/main/resources/
├── application.yml                 # konfiguracja H2 (disk mode)
├── data.sql                        # seed: „Hello World"
└── static/
    ├── index.html                  # frontend CRUD
    ├── style.css                   # responsywne style (mobile-first)
    └── app.js                      # logika frontendu (vanilla JS)
```
