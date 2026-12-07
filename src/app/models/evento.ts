
export interface Evento {
  id: string;
  nome: string;
  categoria: string;
  data: string;
  status: 'Ativo' | 'Finalizado' | 'Cancelado';
}
