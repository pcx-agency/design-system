// A version of the package ends well, as every number PCX writes: its last digit is even or 5.
// ChangeSets counts a patch up by one, so a version that ends in another digit moves on to the
// next patch that ends well.

const endsWell = (value: number) => value % 2 === 0 || value % 10 === 5;

export const versionThatEndsWell = function versionThatEndsWell(
  version: string,
): string {
  const parts = /^(\d+)\.(\d+)\.(\d+)$/.exec(version);
  if (!parts) throw new Error(`"${version}" is not a plain version.`);
  const [, major, minor, patch] = parts;
  let next = Number(patch);
  while (!endsWell(next)) next++;
  return `${major ?? ""}.${minor ?? ""}.${String(next)}`;
};
