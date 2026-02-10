import { Platform } from "react-native";

const ANDROID_EMULATOR_HOST = "10.0.2.2";
const DEFAULT_PORT = 5000;

const baseHost =
  Platform.OS === "android" ? ANDROID_EMULATOR_HOST : "localhost";

export const API_BASE_URL = `http://${baseHost}:${DEFAULT_PORT}`;

export interface Item {
  id: number;
  title: string;
  description: string;
  status: string;
  createdAt: string;
}

async function handleResponse<T>(response: Response): Promise<T> {
  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    const message = (data && (data.message as string)) || "Something went wrong";
    throw new Error(message);
  }

  return data as T;
}

export async function fetchItems(): Promise<Item[]> {
  const response = await fetch(`${API_BASE_URL}/items`);
  return handleResponse<Item[]>(response);
}

export async function fetchItem(id: number): Promise<Item> {
  const response = await fetch(`${API_BASE_URL}/items/${id}`);
  return handleResponse<Item>(response);
}

export interface CreateItemPayload {
  title: string;
  description: string;
}

export async function createItem(payload: CreateItemPayload): Promise<Item> {
  const response = await fetch(`${API_BASE_URL}/items`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return handleResponse<Item>(response);
}

