// L049-sets: `&`, `|`, intersection, union.
import { setOf } from '../core/value.js';
import { defineBuiltin } from '../core/registry.js';
import { operandOf } from '../core/operands.js';

const LEAF = 'L049-sets';

function and([a, b]) {
  const s1 = operandOf(LEAF, 1, a, 'set');
  const s2 = operandOf(LEAF, 2, b, 'set');
  const res = [];
  for (const v of s1.values()) {
    if (s2.has(v)) res.push(v);
  }
  return setOf(res);
}

function or([a, b]) {
  const s1 = operandOf(LEAF, 1, a, 'set');
  const s2 = operandOf(LEAF, 2, b, 'set');
  const res = [...s1.values()];
  for (const v of s2.values()) {
    if (!s1.has(v)) res.push(v);
  }
  return setOf(res);
}

function intersection([collection]) {
  const sets = operandOf(LEAF, 1, collection, 'set');
  const values = sets.values();
  if (values.length === 0) return setOf();
  
  let res = [...operandOf(LEAF, 1, values[0], 'set').values()];
  for (let i = 1; i < values.length; i++) {
    const s = operandOf(LEAF, 1, values[i], 'set');
    res = res.filter(v => s.has(v));
  }
  return setOf(res);
}

function union([collection]) {
  const sets = operandOf(LEAF, 1, collection, 'set');
  const res = [];
  for (const s of sets.values()) {
    const currentSet = operandOf(LEAF, 1, s, 'set');
    for (const v of currentSet.values()) {
      res.push(v);
    }
  }
  return setOf(res);
}

defineBuiltin('and', { fn: and });
defineBuiltin('or', { fn: or });
defineBuiltin('intersection', { fn: intersection });
defineBuiltin('union', { fn: union });
