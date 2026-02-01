"use server";

import { cookies } from "next/headers";
import api from "../../services/api";
import { LoginRequest, LoginResponse } from "../../types/admin.types";

export async function loginAction(data: LoginRequest) {
  const response = await api.post<LoginResponse>("/admin/admin-login", data);

  const token = response.data.token;

  (await cookies()).set("access_token", token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return response.data;
}

export async function logoutAction() {
  const cookieStore = cookies();

  (await cookieStore).delete("access_token");
}
