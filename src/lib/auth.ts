import { API_URL } from "./constants";

interface UserProfile {
  id: number;
  login: string;
  city: string;
  street: string;
  houseNumber: number;
  paymentMethod: "cash" | "card";
}

export async function getUserProfile(
  token: string
): Promise<UserProfile | null> {
  try {
    const response = await fetch(`${API_URL}/auth/profile`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      console.error("Failed to fetch user profile");
      return null;
    }

    const data = (await response.json()) as UserProfile;
    return data;
  } catch (error) {
    console.error("Error fetching user profile:", error);
    return null;
  }
}

export function saveToken(token: string): void {
  localStorage.setItem("authToken", token);
}

export function getToken(): string | null {
  return localStorage.getItem("authToken");
}

export function removeToken(): void {
  localStorage.removeItem("authToken");
}

export function isAuthenticated(): boolean {
  return getToken() !== null;
}
