// L054-types: is_array, is_boolean, is_null, is_number, is_object, is_set, is_string, type_name. Its row is in
// DESIGN.md "Leaves".
//
// OPA's type builtins (topdown/builtins.go: builtinIsArray and its siblings, builtinTypeName) answer for every
// value and refuse none: the catalogue declares the one operand `any`, so no call throws, strict or not, and an
// is_* call is false exactly when the value is of another of the seven types. core/value.js's typeName() is OPA's
// ast.ValueName, so each builtin here is one reading of it: type_name returns it, and each is_* compares it with
// its own name. A set is not an object and an object is not a set, as typeName already tells them apart.

import { defineBuiltin } from '../core/registry.js';
import {
  isArray,
  isBoolean,
  isNumber,
  isObject,
  isSet,
  isString,
  typeName,
} from '../core/value.js';

defineBuiltin('is_array', { fn: ([v]) => isArray(v) });
defineBuiltin('is_boolean', { fn: ([v]) => isBoolean(v) });
defineBuiltin('is_null', { fn: ([v]) => v === null });
defineBuiltin('is_number', { fn: ([v]) => isNumber(v) });
defineBuiltin('is_object', { fn: ([v]) => isObject(v) });
defineBuiltin('is_set', { fn: ([v]) => isSet(v) });
defineBuiltin('is_string', { fn: ([v]) => isString(v) });
defineBuiltin('type_name', { fn: ([v]) => typeName(v) });
