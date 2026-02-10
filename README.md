## ValetDesk Mobile Assignment – React Native + Flask

This repository contains a small end‑to‑end feature built as a **technical screening assignment**:

- **Mobile app**: React Native (Expo, TypeScript)
- **Backend**: Flask API with in‑memory storage

The example domain is **Tasks** (could easily be adapted to tickets/orders/etc.).

### Project Structure

- `mobile/` – React Native app (Expo + TypeScript)
- `backend/` – Flask API (`/items` REST endpoints, in memory)

### 1. Backend – Flask API

#### Endpoints

- **GET** `/items`  
  Returns a list of all tasks.

- **GET** `/items/<id>`  
  Returns a single task by id.

- **POST** `/items`  
  Creates a new task.  
  Expected JSON body:
  - `title` (string, required)
  - `description` (string, required)

#### Running the backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate  # on Windows PowerShell: .venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

By default the API runs on `http://localhost:5000`.

### 2. Mobile App – React Native (Expo + TS)

The mobile app has **three screens**:

- **List screen** – fetches tasks from `GET /items` and displays them in a scrollable list
- **Detail screen** – shows a single task from `GET /items/:id` with loading and error states
- **Create screen** – simple form that POSTs to `/items` and shows success/error feedback

Under the hood it uses:

- **Expo SDK 54 (React Native 0.81)** – modern RN toolchain
- **React Navigation (stack)** – for moving between List / Detail / Create
- **TypeScript** – for basic types on items and navigation params

#### Running the mobile app

```bash
cd mobile
npm install
npm start   # or: npx expo start
```

Then:

- Press `a` to launch the Android emulator, or
- Press `w` for the web preview, or
- Scan the QR code with Expo Go on a physical device.

#### API base URL in the app

The app uses a small helper to pick a sensible default:

- **Android emulator**: `http://10.0.2.2:5000`
- **iOS simulator / web**: `http://localhost:5000`

If you run the backend on a different host/port, you can adjust the base URL in `mobile/src/api/client.ts`.

### Assumptions

- In‑memory storage in Flask is acceptable for this assignment.
- Authentication, pagination, and persistence are **out of scope**.
- Basic optimistic UX is enough (simple loading spinners and inline error messages).

### If I Had More Time

- Add **unit tests** for API client and React components.
- Add **stronger validation** and nicer form UX (e.g. disabled button, field‑level errors).
- Persist items using a **real database** (SQLite/Postgres) and add an update/delete API.
- Add **themeing and design polish** for a more production‑ready UI.

## ValetDesk Mobile Assignment – React Native + Flask

This repository contains a small end‑to‑end feature built as a **technical screening assignment**:

- **Mobile app**: React Native (Expo, TypeScript)
- **Backend**: Flask API with in‑memory storage

The example domain is **Tasks** (could easily be adapted to tickets/orders/etc.).

### Project Structure

- `mobile/` – React Native app (Expo + TypeScript)
- `backend/` – Flask API (`/items` CRUD‑like endpoints, in memory)

### 1. Backend – Flask API

#### Endpoints

- **GET** `/items`  
  Returns a list of all tasks.

- **GET** `/items/<id>`  
  Returns a single task by id.

- **POST** `/items`  
  Creates a new task.  
  Expected JSON body:
  - `title` (string, required)
  - `description` (string, required)

#### Running the backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate  # on Windows PowerShell: .venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

By default the API runs on `http://localhost:5000`.

### 2. Mobile App – React Native (Expo + TS)

The mobile app has **three screens**:

- **List screen** – fetches tasks from `GET /items` and displays them in a scrollable list
- **Detail screen** – shows a single task from `GET /items/:id` with loading and error states
- **Create screen** – simple form that POSTs to `/items` and shows success/error feedback

Under the hood it uses:

- **Expo SDK 54 (React Native 0.81)** – modern RN toolchain
- **React Navigation (stack)** – for moving between List / Detail / Create
- **TypeScript** – for basic types on items and navigation params

#### Running the mobile app

```bash
cd mobile
npm install
npm start   # or: npx expo start
```

Then:

- Press `a` to launch the Android emulator, or
- Press `w` for the web preview, or
- Scan the QR code with Expo Go on a physical device.

#### API base URL in the app

The app uses a small helper to pick a sensible default:

- **Android emulator**: `http://10.0.2.2:5000`
- **iOS simulator / web**: `http://localhost:5000`

If you run the backend on a different host/port, you can adjust the base URL in `mobile/src/api/client.ts`.

### Assumptions

- In‑memory storage in Flask is acceptable for this assignment.
- Authentication, pagination, and persistence are **out of scope**.
- Basic optimistic UX is enough (simple loading spinners and inline error messages).

### If I Had More Time

- Add **unit tests** for API client and React components.
- Add **stronger validation** and nicer form UX (e.g. disabled button, field‑level errors).
- Persist items using a **real database** (SQLite/Postgres) and add an update/delete API.
- Add **themeing and design polish** for a more production‑ready UI.

