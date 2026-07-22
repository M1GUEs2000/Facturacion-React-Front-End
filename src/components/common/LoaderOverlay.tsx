import React from "react"
import { AnimatePresence, motion } from "motion/react"

interface LoaderOverlayProps {
  isOpen: boolean
  mensaje?: string
  variant?: "page" | "process"
}

const Spinner = () => (
  <div
    style={{
      width: 48,
      height: 48,
      borderRadius: "50%",
      position: "relative",
      animation: "loader-rotate 1s linear infinite",
    }}
  >
    <div
      style={{
        boxSizing: "border-box",
        position: "absolute",
        inset: 0,
        borderRadius: "50%",
        border: "5px solid #137fec",
        animation: "loader-clip 2s linear infinite",
      }}
    />
  </div>
)

export const LoaderOverlay = ({ isOpen, mensaje = "Cargando...", variant = "page" }: LoaderOverlayProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className={
            variant === "process"
              ? "absolute inset-0 z-9999 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm"
              : "absolute inset-0 z-9999 flex flex-col items-center justify-center bg-[#F8FAFC]"
          }
        >
          {variant === "process" ? (
            <div className="flex flex-col items-center gap-5 rounded-2xl bg-white px-10 py-8 shadow-xl">
              <Spinner />
              {mensaje && (
                <p className="text-slate-600 font-medium text-sm tracking-wide">
                  {mensaje}
                </p>
              )}
            </div>
          ) : (
            <>
              <Spinner />
              {mensaje && (
                <p className="mt-5 text-slate-600 font-medium text-sm tracking-wide">
                  {mensaje}
                </p>
              )}
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
