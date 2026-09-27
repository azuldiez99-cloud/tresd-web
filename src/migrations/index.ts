import * as migration_20260927_214349_inicial from './20260927_214349_inicial';

export const migrations = [
  {
    up: migration_20260927_214349_inicial.up,
    down: migration_20260927_214349_inicial.down,
    name: '20260927_214349_inicial'
  },
];
