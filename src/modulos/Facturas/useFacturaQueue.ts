import React from "react"

type QueueTask<T> = {
  id: string
  payload: T
}

export function useFacturaQueue<T>(
  worker: (payload: T) => Promise<{ exito: boolean } | void>,
  onError?: (payload: T) => void
) {
  const queueRef = React.useRef<QueueTask<T>[]>([])
  const processingRef = React.useRef(false)
  const onErrorRef = React.useRef(onError)
  onErrorRef.current = onError

  const [pendientes, setPendientes] = React.useState(0)

  const procesarCola = React.useCallback(async () => {
    if (processingRef.current) return

    processingRef.current = true

    try {
      while (queueRef.current.length > 0) {
        const actual = queueRef.current[0]

        try {
          const resultado = await worker(actual.payload)

          if (resultado && !resultado.exito) {
            onErrorRef.current?.(actual.payload)
          }
        } catch (error) {
          console.error("Error procesando factura en cola", actual.id, error)
          onErrorRef.current?.(actual.payload)
        } finally {
          queueRef.current.shift()
          setPendientes(queueRef.current.length)
        }
      }
    } finally {
      processingRef.current = false
    }
  }, [worker])

  const enqueue = React.useCallback((payload: T) => {
    const task: QueueTask<T> = {
      id: crypto.randomUUID(),
      payload
    }

    queueRef.current.push(task)
    setPendientes(queueRef.current.length)

    void procesarCola()
  }, [procesarCola])

  return {
    enqueue,
    pendientes,
    procesando: processingRef.current
  }
}