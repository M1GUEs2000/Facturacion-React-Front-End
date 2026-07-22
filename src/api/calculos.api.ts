import { fetchApi } from "./http"

// ==========================================
// DETECTAR ICE POR NOMBRE
// GET /api/calculos/ice?nombre=gaseosa
// ==========================================
export const detectarICEApi = (nombre: string) =>
  fetchApi(`/calculos/ice?nombre=${encodeURIComponent(nombre)}`)

// ==========================================
// RECALCULAR ICE VEHÍCULO POR PVP
// GET /api/calculos/ice-vehiculo?pvp=45000&tipoVehiculo=CONVENCIONAL
// ==========================================
export const iceVehiculoPorPrecioApi = (pvp: number, tipoVehiculo: string) =>
  fetchApi(`/calculos/ice-vehiculo?pvp=${pvp}&tipoVehiculo=${encodeURIComponent(tipoVehiculo)}`)
