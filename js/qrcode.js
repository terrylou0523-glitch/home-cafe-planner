// Pure offline ISO/IEC 18004 QR Code Encoder (Byte Mode, Versions 1..20, EC Level L/M)
// Zero external dependencies — works offline inside PWA & static GitHub Pages / Vercel.

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(degree) {
  let poly = [1];
  for (let i = 0; i < degree; i++) {
    const next = new Array(poly.length + 1).fill(0);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function rsComputeEC(data, ecLen) {
  const gen = rsGeneratorPoly(ecLen);
  const res = new Array(data.length + ecLen).fill(0);
  for (let i = 0; i < data.length; i++) res[i] = data[i];
  for (let i = 0; i < data.length; i++) {
    const coef = res[i];
    if (coef !== 0) {
      for (let j = 1; j < gen.length; j++) {
        res[i + j] ^= gfMul(gen[j], coef);
      }
    }
  }
  return res.slice(data.length);
}

// Version capacity & EC block specs for Error Correction Level L & M (Versions 1..20)
// Format: [totalCodewords, ecPerBlock, g1Blocks, g1DataCw, g2Blocks, g2DataCw]
const EC_SPECS = {
  L: [
    null,
    [26, 7, 1, 19, 0, 0],
    [44, 10, 1, 34, 0, 0],
    [70, 15, 1, 55, 0, 0],
    [100, 20, 1, 80, 0, 0],
    [134, 26, 1, 108, 0, 0],
    [172, 18, 2, 68, 0, 0],
    [196, 20, 2, 78, 0, 0],
    [242, 24, 2, 97, 0, 0],
    [292, 30, 2, 116, 0, 0],
    [346, 18, 2, 68, 2, 69],
    [404, 20, 4, 81, 0, 0],
    [466, 24, 2, 92, 2, 93],
    [532, 26, 4, 107, 0, 0],
    [581, 30, 3, 115, 1, 116],
    [655, 22, 5, 87, 1, 88],
    [733, 24, 5, 98, 1, 99],
    [815, 28, 1, 107, 5, 108],
    [901, 30, 5, 120, 1, 121],
    [991, 28, 3, 113, 4, 114],
    [1085, 28, 3, 107, 5, 108]
  ],
  M: [
    null,
    [26, 10, 1, 16, 0, 0],
    [44, 16, 1, 28, 0, 0],
    [70, 26, 1, 44, 0, 0],
    [100, 18, 2, 32, 0, 0],
    [134, 24, 2, 43, 0, 0],
    [172, 16, 4, 27, 0, 0],
    [196, 18, 4, 31, 0, 0],
    [242, 22, 2, 38, 2, 39],
    [292, 22, 3, 36, 2, 37],
    [346, 26, 4, 43, 1, 44],
    [404, 30, 1, 50, 4, 51],
    [466, 22, 6, 36, 2, 37],
    [532, 22, 8, 37, 1, 38],
    [581, 24, 4, 40, 5, 41],
    [655, 24, 5, 41, 5, 42],
    [733, 28, 7, 45, 3, 46],
    [815, 28, 10, 46, 1, 47],
    [901, 26, 9, 43, 4, 44],
    [991, 26, 3, 44, 11, 45],
    [1085, 26, 3, 41, 13, 42]
  ]
};

const ALIGNMENT_POSITIONS = [
  [],
  [],
  [6, 18],
  [6, 22],
  [6, 26],
  [6, 30],
  [6, 34],
  [6, 22, 38],
  [6, 24, 42],
  [6, 26, 46],
  [6, 28, 50],
  [6, 30, 54],
  [6, 32, 58],
  [6, 34, 62],
  [6, 26, 46, 66],
  [6, 26, 48, 70],
  [6, 26, 50, 74],
  [6, 30, 54, 78],
  [6, 30, 56, 82],
  [6, 30, 58, 86],
  [6, 34, 62, 90]
];

const REMAINDER_BITS = [0, 0, 7, 7, 7, 7, 7, 0, 0, 0, 0, 0, 0, 0, 3, 3, 3, 3, 3, 3, 3];

// EC Level indicator bits: L -> 01 (1), M -> 00 (0)
const EC_FORMAT_BITS = { L: 1, M: 0 };

function chooseVersion(byteLen, ecLevel) {
  const table = EC_SPECS[ecLevel] || EC_SPECS.L;
  for (let v = 1; v <= 20; v++) {
    const [, , g1b, g1d, g2b, g2d] = table[v];
    const totalDataBytes = g1b * g1d + g2b * g2d;
    const countBits = v <= 9 ? 8 : 16;
    const neededBits = 4 + countBits + byteLen * 8;
    if (neededBits <= totalDataBytes * 8) {
      return v;
    }
  }
  throw new Error('Payload too long for QR v1-v20');
}

function buildCodewords(bytes, version, ecLevel) {
  const [, ecPerBlock, g1b, g1d, g2b, g2d] = EC_SPECS[ecLevel][version];
  const totalDataCw = g1b * g1d + g2b * g2d;

  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) {
      bits.push((val >>> i) & 1);
    }
  };

  // Byte mode indicator (0100) + character count
  pushBits(0b0100, 4);
  pushBits(bytes.length, version <= 9 ? 8 : 16);
  for (const b of bytes) pushBits(b, 8);

  // Terminator (up to 4 zeros)
  const maxBits = totalDataCw * 8;
  const term = Math.min(4, maxBits - bits.length);
  for (let i = 0; i < term; i++) bits.push(0);

  // Pad to byte boundary
  while (bits.length % 8 !== 0) bits.push(0);

  const dataCw = [];
  for (let i = 0; i < bits.length; i += 8) {
    let val = 0;
    for (let j = 0; j < 8; j++) val = (val << 1) | bits[i + j];
    dataCw.push(val);
  }

  const pads = [0xec, 0x11];
  let padIdx = 0;
  while (dataCw.length < totalDataCw) {
    dataCw.push(pads[padIdx % 2]);
    padIdx++;
  }

  // Split into blocks & compute EC
  const dataBlocks = [];
  const ecBlocks = [];
  let offset = 0;

  for (let i = 0; i < g1b; i++) {
    const blk = dataCw.slice(offset, offset + g1d);
    offset += g1d;
    dataBlocks.push(blk);
    ecBlocks.push(rsComputeEC(blk, ecPerBlock));
  }
  for (let i = 0; i < g2b; i++) {
    const blk = dataCw.slice(offset, offset + g2d);
    offset += g2d;
    dataBlocks.push(blk);
    ecBlocks.push(rsComputeEC(blk, ecPerBlock));
  }

  // Interleave data codewords, then EC codewords
  const result = [];
  const maxDataLen = Math.max(g1d, g2d);
  for (let i = 0; i < maxDataLen; i++) {
    for (const blk of dataBlocks) {
      if (i < blk.length) result.push(blk[i]);
    }
  }
  for (let i = 0; i < ecPerBlock; i++) {
    for (const blk of ecBlocks) {
      result.push(blk[i]);
    }
  }

  return { codewords: result, dataBlocks, ecBlocks };
}

function createMatrix(size) {
  return {
    size,
    modules: Array.from({ length: size }, () => new Uint8Array(size)),
    isFunc: Array.from({ length: size }, () => new Uint8Array(size))
  };
}

function setFunc(mat, r, c, val) {
  mat.modules[r][c] = val ? 1 : 0;
  mat.isFunc[r][c] = 1;
}

function placeFinder(mat, top, left) {
  const size = mat.size;
  for (let dr = -1; dr <= 7; dr++) {
    for (let dc = -1; dc <= 7; dc++) {
      const r = top + dr;
      const c = left + dc;
      if (r < 0 || r >= size || c < 0 || c >= size) continue;
      const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
      const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
      const inInner = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
      setFunc(mat, r, c, inOuter && (onBorder || inInner));
    }
  }
}

function placeAlignment(mat, centerR, centerC) {
  for (let dr = -2; dr <= 2; dr++) {
    for (let dc = -2; dc <= 2; dc++) {
      const val = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
      setFunc(mat, centerR + dr, centerC + dc, val);
    }
  }
}

function placeFunctionPatterns(mat, version) {
  const size = mat.size;
  placeFinder(mat, 0, 0);
  placeFinder(mat, 0, size - 7);
  placeFinder(mat, size - 7, 0);

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    const bit = i % 2 === 0;
    setFunc(mat, 6, i, bit);
    setFunc(mat, i, 6, bit);
  }

  // Alignment patterns
  const pos = ALIGNMENT_POSITIONS[version];
  for (let i = 0; i < pos.length; i++) {
    for (let j = 0; j < pos.length; j++) {
      const r = pos[i];
      const c = pos[j];
      if ((i === 0 && j === 0) || (i === 0 && j === pos.length - 1) || (i === pos.length - 1 && j === 0)) {
        continue;
      }
      placeAlignment(mat, r, c);
    }
  }

  // Reserve format info areas & dark module
  for (let i = 0; i <= 8; i++) {
    if (i !== 6) {
      setFunc(mat, 8, i, 0);
      setFunc(mat, i, 8, 0);
    }
  }
  for (let i = 0; i < 8; i++) {
    setFunc(mat, 8, size - 1 - i, 0);
  }
  for (let i = 0; i < 7; i++) {
    setFunc(mat, size - 1 - i, 8, 0);
  }
  setFunc(mat, size - 8, 8, 1); // Dark module

  // Version info (v >= 7)
  if (version >= 7) {
    let rem = version;
    for (let i = 0; i < 12; i++) {
      rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
    }
    const verBits = (version << 12) | rem;
    for (let i = 0; i < 18; i++) {
      const bit = (verBits >>> i) & 1;
      const a = Math.floor(i / 3);
      const b = size - 11 + (i % 3);
      setFunc(mat, a, b, bit);
      setFunc(mat, b, a, bit);
    }
  }
}

function placeDataBits(mat, codewords, version) {
  const bits = [];
  for (const cw of codewords) {
    for (let b = 7; b >= 0; b--) bits.push((cw >>> b) & 1);
  }
  for (let i = 0; i < REMAINDER_BITS[version]; i++) bits.push(0);

  let bitIdx = 0;
  const size = mat.size;
  let upward = true;

  for (let rightCol = size - 1; rightCol >= 1; rightCol -= 2) {
    if (rightCol === 6) rightCol = 5; // Skip timing column
    for (let step = 0; step < size; step++) {
      const r = upward ? size - 1 - step : step;
      for (const dc of [0, -1]) {
        const c = rightCol + dc;
        if (!mat.isFunc[r][c]) {
          mat.modules[r][c] = bitIdx < bits.length ? bits[bitIdx++] : 0;
        }
      }
    }
    upward = !upward;
  }
}

function maskBit(mask, r, c) {
  switch (mask) {
    case 0: return (r + c) % 2 === 0;
    case 1: return r % 2 === 0;
    case 2: return c % 3 === 0;
    case 3: return (r + c) % 3 === 0;
    case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
    case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
    case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
    case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    default: return false;
  }
}

function applyMaskAndFormat(mat, ecLevel, mask) {
  const size = mat.size;
  const copy = mat.modules.map((row) => new Uint8Array(row));
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!mat.isFunc[r][c] && maskBit(mask, r, c)) {
        copy[r][c] ^= 1;
      }
    }
  }

  // BCH(15,5) format bits
  const data = (EC_FORMAT_BITS[ecLevel] << 3) | mask;
  let rem = data;
  for (let i = 0; i < 10; i++) {
    rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
  }
  const fmt = ((data << 10) | rem) ^ 0x5412;

  for (let i = 0; i <= 5; i++) copy[8][i] = (fmt >>> i) & 1;
  copy[8][7] = (fmt >>> 6) & 1;
  copy[8][8] = (fmt >>> 7) & 1;
  copy[7][8] = (fmt >>> 8) & 1;
  for (let i = 9; i < 15; i++) copy[14 - i][8] = (fmt >>> i) & 1;

  for (let i = 0; i < 8; i++) copy[8][size - 1 - i] = (fmt >>> i) & 1;
  for (let i = 8; i < 15; i++) copy[size - 15 + i][8] = (fmt >>> i) & 1;
  copy[size - 8][8] = 1;

  return copy;
}

function penaltyScore(modules) {
  const size = modules.length;
  let penalty = 0;

  // Rule 1: 5+ consecutive same color in row/col
  const scanLine = (isRow) => {
    for (let i = 0; i < size; i++) {
      let runColor = -1;
      let runLen = 0;
      for (let j = 0; j < size; j++) {
        const val = isRow ? modules[i][j] : modules[j][i];
        if (val === runColor) {
          runLen++;
        } else {
          if (runLen >= 5) penalty += 3 + (runLen - 5);
          runColor = val;
          runLen = 1;
        }
      }
      if (runLen >= 5) penalty += 3 + (runLen - 5);
    }
  };
  scanLine(true);
  scanLine(false);

  // Rule 2: 2x2 blocks
  for (let r = 0; r < size - 1; r++) {
    for (let c = 0; c < size - 1; c++) {
      const v = modules[r][c];
      if (v === modules[r][c + 1] && v === modules[r + 1][c] && v === modules[r + 1][c + 1]) {
        penalty += 3;
      }
    }
  }

  // Rule 3: finder-like pattern 1011101 with 4 light modules on either side
  const checkPattern = (line) => {
    for (let i = 0; i <= line.length - 11; i++) {
      const p1 =
        line[i] === 1 && line[i + 1] === 0 && line[i + 2] === 1 && line[i + 3] === 1 &&
        line[i + 4] === 1 && line[i + 5] === 0 && line[i + 6] === 1 &&
        line[i + 7] === 0 && line[i + 8] === 0 && line[i + 9] === 0 && line[i + 10] === 0;
      const p2 =
        line[i] === 0 && line[i + 1] === 0 && line[i + 2] === 0 && line[i + 3] === 0 &&
        line[i + 4] === 1 && line[i + 5] === 0 && line[i + 6] === 1 &&
        line[i + 7] === 1 && line[i + 8] === 1 && line[i + 9] === 0 && line[i + 10] === 1;
      if (p1 || p2) penalty += 40;
    }
  };
  for (let r = 0; r < size; r++) checkPattern(modules[r]);
  for (let c = 0; c < size; c++) {
    const col = [];
    for (let r = 0; r < size; r++) col.push(modules[r][c]);
    checkPattern(col);
  }

  // Rule 4: dark ratio balance
  let dark = 0;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) dark += modules[r][c];
  }
  const pct = (dark * 100) / (size * size);
  const k = Math.floor(Math.abs(pct - 50) / 5);
  penalty += k * 10;

  return penalty;
}

export function generateQRMatrix(text, ecLevel = 'L') {
  const bytes = new TextEncoder().encode(String(text));
  const level = EC_SPECS[ecLevel] ? ecLevel : 'L';
  const version = chooseVersion(bytes.length, level);
  const size = version * 4 + 17;
  const { codewords, dataBlocks, ecBlocks } = buildCodewords(bytes, version, level);

  const mat = createMatrix(size);
  placeFunctionPatterns(mat, version);
  placeDataBits(mat, codewords, version);

  let bestMask = 0;
  let bestScore = Infinity;
  let bestModules = null;

  for (let m = 0; m < 8; m++) {
    const candidate = applyMaskAndFormat(mat, level, m);
    const score = penaltyScore(candidate);
    if (score < bestScore) {
      bestScore = score;
      bestMask = m;
      bestModules = candidate;
    }
  }

  return { size, version, ecLevel: level, mask: bestMask, modules: bestModules, dataBlocks, ecBlocks };
}

// Helper for mathematical unit verification: evaluate polynomial syndrome at alpha^0..alpha^(ecLen-1)
export function verifyQRBlocks(qrResult) {
  const { dataBlocks, ecBlocks } = qrResult;
  for (let b = 0; b < dataBlocks.length; b++) {
    const fullBlock = [...dataBlocks[b], ...ecBlocks[b]];
    const ecLen = ecBlocks[b].length;
    for (let root = 0; root < ecLen; root++) {
      let val = 0;
      const alphaRoot = GF_EXP[root];
      for (let i = 0; i < fullBlock.length; i++) {
        val = gfMul(val, alphaRoot) ^ fullBlock[i];
      }
      if (val !== 0) return false;
    }
  }
  return true;
}

export function renderQRSvg(text, { size = 160, fg = '#2A1A14', bg = '#FFFFFF', ecLevel = 'L' } = {}) {
  const qr = generateQRMatrix(text, ecLevel);
  const quiet = 4;
  const dim = qr.size + quiet * 2;
  let paths = '';

  for (let r = 0; r < qr.size; r++) {
    for (let c = 0; c < qr.size; c++) {
      if (qr.modules[r][c]) {
        paths += `M${c + quiet},${r + quiet}h1v1h-1z`;
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" width="${size}" height="${size}" shape-rendering="crispEdges" role="img" aria-label="雙人同步 QR Code"><rect width="${dim}" height="${dim}" fill="${bg}"/><path d="${paths}" fill="${fg}"/></svg>`;
}
