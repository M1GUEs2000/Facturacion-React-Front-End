export type EmpresaGeneral = {
  nombreEmpresa: string;
  codigoEmpresa: string;
  provider: string;
  serverName: string;
  databaseName: string;
  dbUser: string;
  dbPassword: string;
  trustServerCertificate: boolean;
  activa: boolean;
};

export type EmpresaUI = {
  nombreEmpresa: string;
  codigoEmpresa: string;
  provider: string;
  serverName: string;
  databaseName: string;
  dbUser: string;
  dbPassword: string;
  trustServerCertificate: string;
  activa: string;
  generarScript?: never;
};
