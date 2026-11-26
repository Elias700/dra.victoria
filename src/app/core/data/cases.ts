/**
 * Casos de antes e depois (AGENTS.md, seção 6).
 *
 * Um caso só aparece se:
 *  - for da própria Drª. Victoria;
 *  - houver autorização por escrito do paciente para publicidade;
 *  - as fotos não tiverem edição, filtro, retoque nem IA, com mesma luz, ângulo, distância e expressão.
 *
 * Arquivos em public/procedimentos/<slug>-antes.webp e <slug>-depois.webp, com as MESMAS dimensões.
 */

export interface ProcedureCase {
  slug: string;
  procedure: string;
  area: 'estetica-facial' | 'odontologia';
  before: string;
  after: string;
  width: number;
  height: number;
  altBefore: string;
  altAfter: string;
  caption: string;
  consentConfirmed: boolean;
  enabled: boolean;
}

/** Chave geral da seção. TODO: ligar só após confirmação da Drª. */
export const casesEnabled = false;

/**
 * TODO: nenhum par confirmado ainda. As imagens recebidas do Instagram não atendem às regras
 * (texto gravado, luz/maquiagem/ângulo diferentes) e não foram publicadas.
 */
export const cases: readonly ProcedureCase[] = [];

export function visibleCases(area?: ProcedureCase['area']): ProcedureCase[] {
  if (!casesEnabled) return [];
  return cases.filter((c) => c.enabled && c.consentConfirmed && (!area || c.area === area));
}
