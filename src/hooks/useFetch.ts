import { useState, useEffect, useCallback } from "react"

type RespuestaAPI<T> = {
  exito: boolean
  mensaje: string | null
  data: T[]
}

export function useFetch<T>(url: string) {

  const [data, setData] = useState<T[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const cargar = useCallback(async () => {

    try {

      setLoading(true)
      setError(null)

      const empresa = localStorage.getItem("empresa") || ""
      const token = localStorage.getItem("token") || ""

      const headers: Record<string, string> = {}
      if (empresa) headers["X-Empresa"] = empresa
      if (token) headers["Authorization"] = `Bearer ${token}`

      const res = await fetch(url, {
        headers
      })

      if (!res.ok) {
        throw new Error(`Error HTTP ${res.status}`)
      }

      const json: RespuestaAPI<T> = await res.json()

      if (!json.exito) {
        throw new Error(json.mensaje ?? "Error en la API")
      }

      setData(json.data ?? [])

    } catch (err: any) {

      console.error("useFetch error:", err)
      setError(err.message ?? "Error desconocido")
      setData([])

    } finally {

      setLoading(false)

    }

  }, [url])

  useEffect(() => {

    cargar()

  }, [cargar])

  return {
    data,
    loading,
    error,
    refetch: cargar
  }

}