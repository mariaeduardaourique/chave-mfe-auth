const API: string =
  import.meta.env.VITE_MS_AUTH_URL || "http://localhost:3001";

interface LoginResponse {
  token: string;
  refreshToken?: string;
  user?: {
    id: string;
    email: string;
    name?: string;
  };
}

interface LoginRequest {
  email: string;
  password: string;
}

export async function login(
  email: LoginRequest["email"],
  password: LoginRequest["password"]
): Promise<LoginResponse> {
  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  });

  if (!res.ok) {
    const data = await res.json().catch(() => null);

    throw new Error(
      data?.error || "Erro ao fazer login"
    );
  }

  return res.json();
}