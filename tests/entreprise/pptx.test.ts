/** npm run tests — le fichier PowerPoint : un zip juste, du XML propre. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import zlib from 'node:zlib';
import { crc32, fabriquerPptx, zip, type Diapo } from '../../src/entreprise/pptx.ts';

test('crc32 : valeur de référence', () => { assert.equal(crc32(new TextEncoder().encode('123456789')), 0xcbf43926); });
test('zip : signature, nombre de fichiers et position de l’index', () => {
  const z = zip([['a.txt', new Uint8Array([1, 2, 3])], ['é.txt', new Uint8Array(0)]]);
  const v = new DataView(z.buffer);
  assert.equal(v.getUint32(0, true), 0x04034b50);
  const fin = z.length - 22;
  assert.equal(v.getUint16(fin + 10, true), 2);
  assert.equal(v.getUint32(v.getUint32(fin + 16, true), true), 0x02014b50);
});
test('pptx : caractères spéciaux protégés, une image par graphique', () => {
  const d: Diapo = { fond: 'FFFFFF', formes: [
    { t: 'texte', x: 0, y: 0, l: 100, h: 20, titre: true, bouts: [{ texte: 'R&D <b> "1"\u0007', couleur: '17130C', taille: 20 }] },
    { t: 'image', x: 0, y: 0, l: 10, h: 10, dit: 'A & B', png: new Uint8Array(zlib.deflateSync(Buffer.from('x'))) },
    { t: 'tableau', x: 0, y: 0, l: 100, h: 20, colonnes: [50, 50], hauteurs: [20], taille: 12, lignes: [[{ texte: 'a', gras: true, droite: false }, { texte: '', gras: false, droite: true }]] },
  ] };
  const s = Buffer.from(fabriquerPptx([d, d], 'T & T')).toString('utf8');
  assert.match(s, /R&amp;D &lt;b&gt; &quot;1&quot;</);
  assert.ok(s.includes('ppt/media/image2.png') && !s.includes('ppt/media/image3.png'));
  assert.equal(s.match(/<p:sldId /g)!.length, 2);
});
