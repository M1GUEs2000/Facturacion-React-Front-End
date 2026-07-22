import { API_URL } from "../config/api";

let cachedIp: string | null = null;

async function obtenerIp(): Promise<string> {

  if (cachedIp) return cachedIp;

  try {

    const res = await fetch("https://api.ipify.org?format=json");
    const data = await res.json();

    cachedIp = data.ip;

  } catch {

    cachedIp = "0.0.0.0";

  }

  return cachedIp;
}

function obtenerUsuario(): string {

  return localStorage.getItem("usuario") || "sistema";

}

function obtenerEmpresa(): string {

  return localStorage.getItem("empresa") || "";

}

function obtenerToken(): string {

  return localStorage.getItem("token") || "";

}

export async function fetchApi<T>(
  endpoint: string,
  options: RequestInit = {},
  overrideEmpresa?: string
): Promise<T> {

  const usuario = obtenerUsuario();
  const ip = await obtenerIp();
  const empresa = overrideEmpresa !== undefined ? overrideEmpresa : obtenerEmpresa();

  let url = `${API_URL}/api/v1${endpoint}`;

  // ===============================
  // HEADER X-Empresa (multi-tenant)
  // ===============================

  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string>),
  };

  if (empresa) headers["X-Empresa"] = empresa;

  const token = obtenerToken();
  if (token) headers["Authorization"] = `Bearer ${token}`;

  options.headers = headers;

  // ===============================
  // INYECTAR EN BODY (POST / PUT)
  // ===============================

  if (options.body && typeof options.body === "string") {

    const bodyData = JSON.parse(options.body);

    bodyData.Usuario = usuario;
    bodyData.Ip = ip;

    options.body = JSON.stringify(bodyData);

  }

  // ===============================
  // INYECTAR EN DELETE QUERY
  // ===============================

  if (options.method === "DELETE") {

    const separator = url.includes("?") ? "&" : "?";

    url = `${url}${separator}usuario=${encodeURIComponent(usuario)}&ip=${encodeURIComponent(ip)}`;

  }

  const response = await fetch(url, options);

  if (!response.ok) {

    if (response.status === 401) {
      window.dispatchEvent(new CustomEvent("session-expired"))
    }

    const errorData = await response.json().catch(() => ({}));

    throw new Error(
      errorData.mensaje || errorData.error || `Error ${response.status}: ${response.statusText}`
    );

  }

  return response.json();

}