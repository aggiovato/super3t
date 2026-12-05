import { matchesSearch } from './text-search';

describe('searching words', () => {
  it('finds every word typed, in any order, ignoring case and accents', () => {
    expect(
      matchesSearch('trén', 'Stop Spell', 'Deletrea el destino antes de que salga el tren.'),
    ).toBe(true);
    expect(matchesSearch('  CAJAS ', 'Cajas', 'Une puntos y cierra cajas.')).toBe(true);
    expect(matchesSearch('codigo tren', 'Code Crack', 'Descifra el código del tren rival.')).toBe(
      true,
    );
    expect(matchesSearch('tren barco', 'Code Crack', 'Descifra el código del tren rival.')).toBe(
      false,
    );
  });

  it('keeps everything for an empty search', () => {
    expect(matchesSearch('', 'Super 3T')).toBe(true);
    expect(matchesSearch('   ', 'Super 3T')).toBe(true);
  });
});
