import * as migration_20260927_214349_inicial from './20260927_214349_inicial';
import * as migration_20260927_235913_catalogo_faplac from './20260927_235913_catalogo_faplac';
import * as migration_20260928_004946_combina_con from './20260928_004946_combina_con';
import * as migration_20260928_010841_lineas_de_placas from './20260928_010841_lineas_de_placas';
import * as migration_20260928_025534_muestrario_animado from './20260928_025534_muestrario_animado';
import * as migration_20261001_034237_servicio_de_taller from './20261001_034237_servicio_de_taller';

export const migrations = [
  {
    up: migration_20260927_214349_inicial.up,
    down: migration_20260927_214349_inicial.down,
    name: '20260927_214349_inicial',
  },
  {
    up: migration_20260927_235913_catalogo_faplac.up,
    down: migration_20260927_235913_catalogo_faplac.down,
    name: '20260927_235913_catalogo_faplac',
  },
  {
    up: migration_20260928_004946_combina_con.up,
    down: migration_20260928_004946_combina_con.down,
    name: '20260928_004946_combina_con',
  },
  {
    up: migration_20260928_010841_lineas_de_placas.up,
    down: migration_20260928_010841_lineas_de_placas.down,
    name: '20260928_010841_lineas_de_placas',
  },
  {
    up: migration_20260928_025534_muestrario_animado.up,
    down: migration_20260928_025534_muestrario_animado.down,
    name: '20260928_025534_muestrario_animado',
  },
  {
    up: migration_20261001_034237_servicio_de_taller.up,
    down: migration_20261001_034237_servicio_de_taller.down,
    name: '20261001_034237_servicio_de_taller'
  },
];
