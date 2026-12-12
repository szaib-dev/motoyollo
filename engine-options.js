const displacement = {
  '1NZ-FE': '1.5L', '1NZ-FXE': '1.5L', '2NZ-FE': '1.3L',
  '1ZZ-FE': '1.8L', '3ZZ-FE': '1.6L', '1ZR-FE': '1.6L', '2ZR-FE': '1.8L', '2ZR-FXE': '1.8L',
  '2NR-FE': '1.5L', '1NR-FE': '1.3L', '1KR-FE': '1.0L', 'K3-VE': '1.3L',
  '2TR-FE': '2.7L', '1GD-FTV': '2.8L', '2GD-FTV': '2.4L', '1KD-FTV': '3.0L', '2KD-FTV': '2.5L',
  '1GR-FE': '4.0L', '1UR-FE': '4.6L', '2UZ-FE': '4.7L', '3UR-FE': '5.7L',
  'V35A-FTS': '3.5L', 'F33A-FTV': '3.3L', '1VD-FTV': '4.5L',
  '2E': '1.3L', '2C': '2.0L', '4A-FE': '1.6L',
  R18A: '1.8L', R18Z: '1.8L', 'L15B Turbo': '1.5L Turbo', 'L15 Turbo': '1.5L Turbo',
  L12A: '1.2L', L12B: '1.2L', L13A: '1.3L', L13Z: '1.3L', L15A: '1.5L', L15Z: '1.5L',
  D15B: '1.5L', D15Y: '1.5L', D16W: '1.6L', D16Y: '1.6L',
  F8B: '0.8L', 'F8B EFI': '0.8L EFI', F10A: '1.0L', G10: '1.0L', G10B: '1.0L',
  G13: '1.3L', G13BB: '1.3L', K10B: '1.0L', K12M: '1.2L', K14B: '1.4L',
  K15B: '1.5L', R06A: '0.66L', M13A: '1.3L', M16A: '1.6L', 'KF-VE': '0.66L',
};

export function engineOptions(record, year) {
  // The 2020-on local Corolla Altis lineup lists the 1.6 and 1.8 engines.
  const codes = record.sourceKey === 'corollaE170' && year >= 2020 ?
    record.engines.filter((code) => code !== '2NZ-FE') : record.engines;
  return codes.map((code) => ({ code, size: displacement[code] }));
}

const precisionAliases = {
  R18A: ['R18A1', 'R18A3'],
  R18Z: ['R18Z1'],
  L15A: ['L15A1', 'L15A5'],
  'L15B Turbo': ['L15BB Turbo', 'L15B7'],
};

export function engineCodeIn(title, code) {
  const aliases = [code, ...(precisionAliases[code] ?? [])];
  return aliases.some((alias) => {
    const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(?:^|[^a-z0-9])${escaped}(?![a-z0-9])`, 'i').test(title);
  });
}
