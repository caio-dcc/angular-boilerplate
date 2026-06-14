/**
 * @ComponentPurpose Interfaces TypeScript para o domínio de Processos/Leads.
 * @DataFlow Define contratos de dados entre o frontend Angular e a FastAPI.
 *           Utilizado por LeadsService, LeadsListComponent e LeadsTableComponent.
 * @Security Tipagem forte previne manipulação incorreta de dados sensíveis de processos.
 */

/** Representa um processo judicial retornado pela API */
export interface Processo {
  id: string;
  numeroProcesso: string;
  tipoProcesso: TipoProcesso;
  partes: string;
  tribunal: string;
  dataDistribuicao: string;
  status: StatusProcesso;
  telefone?: string;
  valorCausa?: number;
  comarca?: string;
}

/** Tipos de processo suportados pelo sistema de captação de leads */
export type TipoProcesso =
  | 'Cível'
  | 'Tributário'
  | 'Busca e Apreensão'
  | 'Juros Abusivos';

/** Status possíveis de um processo */
export type StatusProcesso =
  | 'Ativo'
  | 'Arquivado'
  | 'Suspenso'
  | 'Em andamento';

/** Resposta paginada da API de processos */
export interface ProcessoResponse {
  items: Processo[];
  total: number;
  page: number;
  pageSize: number;
}

/** Filtros enviados como query params para a API */
export interface ProcessoFilter {
  tipoProcesso?: TipoProcesso | '';
  page: number;
  pageSize: number;
}

/** Opções de tipo de processo para o select de filtros */
export const TIPOS_PROCESSO: { value: TipoProcesso | ''; label: string }[] = [
  { value: '', label: 'Todos os Tipos' },
  { value: 'Cível', label: 'Cível' },
  { value: 'Tributário', label: 'Tributário' },
  { value: 'Busca e Apreensão', label: 'Busca e Apreensão' },
  { value: 'Juros Abusivos', label: 'Juros Abusivos' }
];
