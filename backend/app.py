from __future__ import annotations

from dataclasses import dataclass, asdict
from datetime import datetime
from typing import List

from flask import Flask, jsonify, request
from flask_cors import CORS


app = Flask(__name__)
CORS(app)


@dataclass
class Item:
  id: int
  title: str
  description: str
  status: str
  createdAt: str


items: List[Item] = [
  Item(
    id=1,
    title="Prepare daily parking report",
    description="Compile the list of parked vehicles and generate the daily summary report.",
    status="open",
    createdAt=datetime.utcnow().isoformat() + "Z",
  ),
  Item(
    id=2,
    title="Call customer about reservation",
    description="Confirm arrival time and vehicle details with the customer.",
    status="in progress",
    createdAt=datetime.utcnow().isoformat() + "Z",
  ),
  Item(
    id=3,
    title="Audit valet tickets",
    description="Cross‑check physical tickets with digital records for the evening shift.",
    status="open",
    createdAt=datetime.utcnow().isoformat() + "Z",
  ),
]

next_id = 4


def serialize_item(item: Item):
  return asdict(item)


@app.get("/items")
def get_items():
  """Return all items."""
  return jsonify([serialize_item(item) for item in items])


@app.get("/items/<int:item_id>")
def get_item(item_id: int):
  """Return a single item by id."""
  for item in items:
    if item.id == item_id:
      return jsonify(serialize_item(item))
  return jsonify({"message": "Item not found"}), 404


@app.post("/items")
def create_item():
  """Create a new item."""
  global next_id

  data = request.get_json(silent=True) or {}
  title = (data.get("title") or "").strip()
  description = (data.get("description") or "").strip()

  if not title or not description:
    return (
      jsonify(
        {"message": "Both 'title' and 'description' are required and cannot be empty."}
      ),
      400,
    )

  item = Item(
    id=next_id,
    title=title,
    description=description,
    status="open",
    createdAt=datetime.utcnow().isoformat() + "Z",
  )
  items.append(item)
  next_id += 1

  return jsonify(serialize_item(item)), 201


@app.get("/")
def health():
  return jsonify({"status": "ok"}), 200


if __name__ == "__main__":
  app.run(host="0.0.0.0", port=5000, debug=True)

