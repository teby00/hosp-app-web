export type Cirugia = {
  id: string;
  paciente: {
    id: string;
    nombre: string;
    impresionDiagnostica: string;
  };
  fechaCirugia: string;
  turno: number | null;
  tipo: string | null;
  notas: string | null;
};
