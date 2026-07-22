export interface ProductoAPI {
  nombre: string
  valor: string
  estatus: string | null
  orden: string | null
  codigo: string
  iva: string
  // ICE
  aplicaIce?: string
  iceCodigo?: string
  iceTipo?: string
  icePorcentaje?: string
  iceValor?: string
  iceUnidad?: string
  azucarGramos?: string
  volumen?: string
  pvp?: string
  tipoVehiculo?: string
}

export interface Product {
  code: string
  name: string
  price: number
  iva: string
  status: string
  orden: string
  // ICE
  aplicaIce: string
  iceCodigo: string
  iceTipo: string
  icePorcentaje: string
  iceValor: string
  iceUnidad: string
  azucarGramos: string
  volumen: string
  pvp: string
  tipoVehiculo: string
}

export type CartItem = {
  id: string;
  name: string;
  code: string;
  price: number;
  quantity: number;
  formaPago: string;
  // IVA / ICE (propagados desde Product para cálculo de impuestos)
  iva: string;
  aplicaIce: string;
  iceTipo: string;
  icePorcentaje: string;
  iceValor: string;
  iceUnidad: string;
  azucarGramos: string;
  volumen: string;
};