(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports) :
  typeof define === 'function' && define.amd ? define(['exports'], factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global.raw = {}));
})(this, (function (exports) { 'use strict';

  function _construct(t, e, r) {
    if (_isNativeReflectConstruct()) return Reflect.construct.apply(null, arguments);
    var o = [null];
    o.push.apply(o, e);
    var p = new (t.bind.apply(t, o))();
    return r && _setPrototypeOf(p, r.prototype), p;
  }
  function _extends() {
    return _extends = Object.assign ? Object.assign.bind() : function (n) {
      for (var e = 1; e < arguments.length; e++) {
        var t = arguments[e];
        for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
      }
      return n;
    }, _extends.apply(null, arguments);
  }
  function _getPrototypeOf(t) {
    return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) {
      return t.__proto__ || Object.getPrototypeOf(t);
    }, _getPrototypeOf(t);
  }
  function _inheritsLoose(t, o) {
    t.prototype = Object.create(o.prototype), t.prototype.constructor = t, _setPrototypeOf(t, o);
  }
  function _isNativeFunction(t) {
    try {
      return -1 !== Function.toString.call(t).indexOf("[native code]");
    } catch (n) {
      return "function" == typeof t;
    }
  }
  function _isNativeReflectConstruct() {
    try {
      var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
    } catch (t) {}
    return (_isNativeReflectConstruct = function () {
      return !!t;
    })();
  }
  function _setPrototypeOf(t, e) {
    return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) {
      return t.__proto__ = e, t;
    }, _setPrototypeOf(t, e);
  }
  function _wrapNativeSuper(t) {
    var r = "function" == typeof Map ? new Map() : void 0;
    return _wrapNativeSuper = function (t) {
      if (null === t || !_isNativeFunction(t)) return t;
      if ("function" != typeof t) throw new TypeError("Super expression must either be null or a function");
      if (void 0 !== r) {
        if (r.has(t)) return r.get(t);
        r.set(t, Wrapper);
      }
      function Wrapper() {
        return _construct(t, arguments, _getPrototypeOf(this).constructor);
      }
      return Wrapper.prototype = Object.create(t.prototype, {
        constructor: {
          value: Wrapper,
          enumerable: false,
          writable: true,
          configurable: true
        }
      }), _setPrototypeOf(Wrapper, t);
    }, _wrapNativeSuper(t);
  }

  var commonjsGlobal = typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : typeof global !== 'undefined' ? global : typeof self !== 'undefined' ? self : {};

  function getDefaultExportFromCjs (x) {
  	return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, 'default') ? x['default'] : x;
  }

  /** Detect free variable `global` from Node.js. */

  var _freeGlobal;
  var hasRequired_freeGlobal;

  function require_freeGlobal () {
  	if (hasRequired_freeGlobal) return _freeGlobal;
  	hasRequired_freeGlobal = 1;
  	var freeGlobal = typeof commonjsGlobal == 'object' && commonjsGlobal && commonjsGlobal.Object === Object && commonjsGlobal;

  	_freeGlobal = freeGlobal;
  	return _freeGlobal;
  }

  var _root;
  var hasRequired_root;

  function require_root () {
  	if (hasRequired_root) return _root;
  	hasRequired_root = 1;
  	var freeGlobal = require_freeGlobal();

  	/** Detect free variable `self`. */
  	var freeSelf = typeof self == 'object' && self && self.Object === Object && self;

  	/** Used as a reference to the global object. */
  	var root = freeGlobal || freeSelf || Function('return this')();

  	_root = root;
  	return _root;
  }

  var _Symbol;
  var hasRequired_Symbol;

  function require_Symbol () {
  	if (hasRequired_Symbol) return _Symbol;
  	hasRequired_Symbol = 1;
  	var root = require_root();

  	/** Built-in value references. */
  	var Symbol = root.Symbol;

  	_Symbol = Symbol;
  	return _Symbol;
  }

  var _getRawTag;
  var hasRequired_getRawTag;

  function require_getRawTag () {
  	if (hasRequired_getRawTag) return _getRawTag;
  	hasRequired_getRawTag = 1;
  	var Symbol = require_Symbol();

  	/** Used for built-in method references. */
  	var objectProto = Object.prototype;

  	/** Used to check objects for own properties. */
  	var hasOwnProperty = objectProto.hasOwnProperty;

  	/**
  	 * Used to resolve the
  	 * [`toStringTag`](http://ecma-international.org/ecma-262/7.0/#sec-object.prototype.tostring)
  	 * of values.
  	 */
  	var nativeObjectToString = objectProto.toString;

  	/** Built-in value references. */
  	var symToStringTag = Symbol ? Symbol.toStringTag : undefined;

  	/**
  	 * A specialized version of `baseGetTag` which ignores `Symbol.toStringTag` values.
  	 *
  	 * @private
  	 * @param {*} value The value to query.
  	 * @returns {string} Returns the raw `toStringTag`.
  	 */
  	function getRawTag(value) {
  	  var isOwn = hasOwnProperty.call(value, symToStringTag),
  	      tag = value[symToStringTag];

  	  try {
  	    value[symToStringTag] = undefined;
  	    var unmasked = true;
  	  } catch (e) {}

  	  var result = nativeObjectToString.call(value);
  	  if (unmasked) {
  	    if (isOwn) {
  	      value[symToStringTag] = tag;
  	    } else {
  	      delete value[symToStringTag];
  	    }
  	  }
  	  return result;
  	}

  	_getRawTag = getRawTag;
  	return _getRawTag;
  }

  /** Used for built-in method references. */

  var _objectToString;
  var hasRequired_objectToString;

  function require_objectToString () {
  	if (hasRequired_objectToString) return _objectToString;
  	hasRequired_objectToString = 1;
  	var objectProto = Object.prototype;

  	/**
  	 * Used to resolve the
  	 * [`toStringTag`](http://ecma-international.org/ecma-262/7.0/#sec-object.prototype.tostring)
  	 * of values.
  	 */
  	var nativeObjectToString = objectProto.toString;

  	/**
  	 * Converts `value` to a string using `Object.prototype.toString`.
  	 *
  	 * @private
  	 * @param {*} value The value to convert.
  	 * @returns {string} Returns the converted string.
  	 */
  	function objectToString(value) {
  	  return nativeObjectToString.call(value);
  	}

  	_objectToString = objectToString;
  	return _objectToString;
  }

  var _baseGetTag;
  var hasRequired_baseGetTag;

  function require_baseGetTag () {
  	if (hasRequired_baseGetTag) return _baseGetTag;
  	hasRequired_baseGetTag = 1;
  	var Symbol = require_Symbol(),
  	    getRawTag = require_getRawTag(),
  	    objectToString = require_objectToString();

  	/** `Object#toString` result references. */
  	var nullTag = '[object Null]',
  	    undefinedTag = '[object Undefined]';

  	/** Built-in value references. */
  	var symToStringTag = Symbol ? Symbol.toStringTag : undefined;

  	/**
  	 * The base implementation of `getTag` without fallbacks for buggy environments.
  	 *
  	 * @private
  	 * @param {*} value The value to query.
  	 * @returns {string} Returns the `toStringTag`.
  	 */
  	function baseGetTag(value) {
  	  if (value == null) {
  	    return value === undefined ? undefinedTag : nullTag;
  	  }
  	  return (symToStringTag && symToStringTag in Object(value))
  	    ? getRawTag(value)
  	    : objectToString(value);
  	}

  	_baseGetTag = baseGetTag;
  	return _baseGetTag;
  }

  /**
   * Creates a unary function that invokes `func` with its argument transformed.
   *
   * @private
   * @param {Function} func The function to wrap.
   * @param {Function} transform The argument transform.
   * @returns {Function} Returns the new function.
   */

  var _overArg;
  var hasRequired_overArg;

  function require_overArg () {
  	if (hasRequired_overArg) return _overArg;
  	hasRequired_overArg = 1;
  	function overArg(func, transform) {
  	  return function(arg) {
  	    return func(transform(arg));
  	  };
  	}

  	_overArg = overArg;
  	return _overArg;
  }

  var _getPrototype;
  var hasRequired_getPrototype;

  function require_getPrototype () {
  	if (hasRequired_getPrototype) return _getPrototype;
  	hasRequired_getPrototype = 1;
  	var overArg = require_overArg();

  	/** Built-in value references. */
  	var getPrototype = overArg(Object.getPrototypeOf, Object);

  	_getPrototype = getPrototype;
  	return _getPrototype;
  }

  /**
   * Checks if `value` is object-like. A value is object-like if it's not `null`
   * and has a `typeof` result of "object".
   *
   * @static
   * @memberOf _
   * @since 4.0.0
   * @category Lang
   * @param {*} value The value to check.
   * @returns {boolean} Returns `true` if `value` is object-like, else `false`.
   * @example
   *
   * _.isObjectLike({});
   * // => true
   *
   * _.isObjectLike([1, 2, 3]);
   * // => true
   *
   * _.isObjectLike(_.noop);
   * // => false
   *
   * _.isObjectLike(null);
   * // => false
   */

  var isObjectLike_1;
  var hasRequiredIsObjectLike;

  function requireIsObjectLike () {
  	if (hasRequiredIsObjectLike) return isObjectLike_1;
  	hasRequiredIsObjectLike = 1;
  	function isObjectLike(value) {
  	  return value != null && typeof value == 'object';
  	}

  	isObjectLike_1 = isObjectLike;
  	return isObjectLike_1;
  }

  var isPlainObject_1;
  var hasRequiredIsPlainObject;

  function requireIsPlainObject () {
  	if (hasRequiredIsPlainObject) return isPlainObject_1;
  	hasRequiredIsPlainObject = 1;
  	var baseGetTag = require_baseGetTag(),
  	    getPrototype = require_getPrototype(),
  	    isObjectLike = requireIsObjectLike();

  	/** `Object#toString` result references. */
  	var objectTag = '[object Object]';

  	/** Used for built-in method references. */
  	var funcProto = Function.prototype,
  	    objectProto = Object.prototype;

  	/** Used to resolve the decompiled source of functions. */
  	var funcToString = funcProto.toString;

  	/** Used to check objects for own properties. */
  	var hasOwnProperty = objectProto.hasOwnProperty;

  	/** Used to infer the `Object` constructor. */
  	var objectCtorString = funcToString.call(Object);

  	/**
  	 * Checks if `value` is a plain object, that is, an object created by the
  	 * `Object` constructor or one with a `[[Prototype]]` of `null`.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 0.8.0
  	 * @category Lang
  	 * @param {*} value The value to check.
  	 * @returns {boolean} Returns `true` if `value` is a plain object, else `false`.
  	 * @example
  	 *
  	 * function Foo() {
  	 *   this.a = 1;
  	 * }
  	 *
  	 * _.isPlainObject(new Foo);
  	 * // => false
  	 *
  	 * _.isPlainObject([1, 2, 3]);
  	 * // => false
  	 *
  	 * _.isPlainObject({ 'x': 0, 'y': 0 });
  	 * // => true
  	 *
  	 * _.isPlainObject(Object.create(null));
  	 * // => true
  	 */
  	function isPlainObject(value) {
  	  if (!isObjectLike(value) || baseGetTag(value) != objectTag) {
  	    return false;
  	  }
  	  var proto = getPrototype(value);
  	  if (proto === null) {
  	    return true;
  	  }
  	  var Ctor = hasOwnProperty.call(proto, 'constructor') && proto.constructor;
  	  return typeof Ctor == 'function' && Ctor instanceof Ctor &&
  	    funcToString.call(Ctor) == objectCtorString;
  	}

  	isPlainObject_1 = isPlainObject;
  	return isPlainObject_1;
  }

  var isPlainObjectExports = requireIsPlainObject();
  var isPlainObject = /*@__PURE__*/getDefaultExportFromCjs(isPlainObjectExports);

  /**
   * Checks if `value` is classified as an `Array` object.
   *
   * @static
   * @memberOf _
   * @since 0.1.0
   * @category Lang
   * @param {*} value The value to check.
   * @returns {boolean} Returns `true` if `value` is an array, else `false`.
   * @example
   *
   * _.isArray([1, 2, 3]);
   * // => true
   *
   * _.isArray(document.body.children);
   * // => false
   *
   * _.isArray('abc');
   * // => false
   *
   * _.isArray(_.noop);
   * // => false
   */

  var isArray_1;
  var hasRequiredIsArray;

  function requireIsArray () {
  	if (hasRequiredIsArray) return isArray_1;
  	hasRequiredIsArray = 1;
  	var isArray = Array.isArray;

  	isArray_1 = isArray;
  	return isArray_1;
  }

  var isString_1;
  var hasRequiredIsString;

  function requireIsString () {
  	if (hasRequiredIsString) return isString_1;
  	hasRequiredIsString = 1;
  	var baseGetTag = require_baseGetTag(),
  	    isArray = requireIsArray(),
  	    isObjectLike = requireIsObjectLike();

  	/** `Object#toString` result references. */
  	var stringTag = '[object String]';

  	/**
  	 * Checks if `value` is classified as a `String` primitive or object.
  	 *
  	 * @static
  	 * @since 0.1.0
  	 * @memberOf _
  	 * @category Lang
  	 * @param {*} value The value to check.
  	 * @returns {boolean} Returns `true` if `value` is a string, else `false`.
  	 * @example
  	 *
  	 * _.isString('abc');
  	 * // => true
  	 *
  	 * _.isString(1);
  	 * // => false
  	 */
  	function isString(value) {
  	  return typeof value == 'string' ||
  	    (!isArray(value) && isObjectLike(value) && baseGetTag(value) == stringTag);
  	}

  	isString_1 = isString;
  	return isString_1;
  }

  var isStringExports = requireIsString();
  var isString = /*@__PURE__*/getDefaultExportFromCjs(isStringExports);

  var isNumber_1;
  var hasRequiredIsNumber;

  function requireIsNumber () {
  	if (hasRequiredIsNumber) return isNumber_1;
  	hasRequiredIsNumber = 1;
  	var baseGetTag = require_baseGetTag(),
  	    isObjectLike = requireIsObjectLike();

  	/** `Object#toString` result references. */
  	var numberTag = '[object Number]';

  	/**
  	 * Checks if `value` is classified as a `Number` primitive or object.
  	 *
  	 * **Note:** To exclude `Infinity`, `-Infinity`, and `NaN`, which are
  	 * classified as numbers, use the `_.isFinite` method.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 0.1.0
  	 * @category Lang
  	 * @param {*} value The value to check.
  	 * @returns {boolean} Returns `true` if `value` is a number, else `false`.
  	 * @example
  	 *
  	 * _.isNumber(3);
  	 * // => true
  	 *
  	 * _.isNumber(Number.MIN_VALUE);
  	 * // => true
  	 *
  	 * _.isNumber(Infinity);
  	 * // => true
  	 *
  	 * _.isNumber('3');
  	 * // => false
  	 */
  	function isNumber(value) {
  	  return typeof value == 'number' ||
  	    (isObjectLike(value) && baseGetTag(value) == numberTag);
  	}

  	isNumber_1 = isNumber;
  	return isNumber_1;
  }

  var isNumberExports = requireIsNumber();
  var isNumber = /*@__PURE__*/getDefaultExportFromCjs(isNumberExports);

  var isSymbol_1;
  var hasRequiredIsSymbol;

  function requireIsSymbol () {
  	if (hasRequiredIsSymbol) return isSymbol_1;
  	hasRequiredIsSymbol = 1;
  	var baseGetTag = require_baseGetTag(),
  	    isObjectLike = requireIsObjectLike();

  	/** `Object#toString` result references. */
  	var symbolTag = '[object Symbol]';

  	/**
  	 * Checks if `value` is classified as a `Symbol` primitive or object.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 4.0.0
  	 * @category Lang
  	 * @param {*} value The value to check.
  	 * @returns {boolean} Returns `true` if `value` is a symbol, else `false`.
  	 * @example
  	 *
  	 * _.isSymbol(Symbol.iterator);
  	 * // => true
  	 *
  	 * _.isSymbol('abc');
  	 * // => false
  	 */
  	function isSymbol(value) {
  	  return typeof value == 'symbol' ||
  	    (isObjectLike(value) && baseGetTag(value) == symbolTag);
  	}

  	isSymbol_1 = isSymbol;
  	return isSymbol_1;
  }

  var _isKey;
  var hasRequired_isKey;

  function require_isKey () {
  	if (hasRequired_isKey) return _isKey;
  	hasRequired_isKey = 1;
  	var isArray = requireIsArray(),
  	    isSymbol = requireIsSymbol();

  	/** Used to match property names within property paths. */
  	var reIsDeepProp = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
  	    reIsPlainProp = /^\w*$/;

  	/**
  	 * Checks if `value` is a property name and not a property path.
  	 *
  	 * @private
  	 * @param {*} value The value to check.
  	 * @param {Object} [object] The object to query keys on.
  	 * @returns {boolean} Returns `true` if `value` is a property name, else `false`.
  	 */
  	function isKey(value, object) {
  	  if (isArray(value)) {
  	    return false;
  	  }
  	  var type = typeof value;
  	  if (type == 'number' || type == 'symbol' || type == 'boolean' ||
  	      value == null || isSymbol(value)) {
  	    return true;
  	  }
  	  return reIsPlainProp.test(value) || !reIsDeepProp.test(value) ||
  	    (object != null && value in Object(object));
  	}

  	_isKey = isKey;
  	return _isKey;
  }

  /**
   * Checks if `value` is the
   * [language type](http://www.ecma-international.org/ecma-262/7.0/#sec-ecmascript-language-types)
   * of `Object`. (e.g. arrays, functions, objects, regexes, `new Number(0)`, and `new String('')`)
   *
   * @static
   * @memberOf _
   * @since 0.1.0
   * @category Lang
   * @param {*} value The value to check.
   * @returns {boolean} Returns `true` if `value` is an object, else `false`.
   * @example
   *
   * _.isObject({});
   * // => true
   *
   * _.isObject([1, 2, 3]);
   * // => true
   *
   * _.isObject(_.noop);
   * // => true
   *
   * _.isObject(null);
   * // => false
   */

  var isObject_1;
  var hasRequiredIsObject;

  function requireIsObject () {
  	if (hasRequiredIsObject) return isObject_1;
  	hasRequiredIsObject = 1;
  	function isObject(value) {
  	  var type = typeof value;
  	  return value != null && (type == 'object' || type == 'function');
  	}

  	isObject_1 = isObject;
  	return isObject_1;
  }

  var isFunction_1;
  var hasRequiredIsFunction;

  function requireIsFunction () {
  	if (hasRequiredIsFunction) return isFunction_1;
  	hasRequiredIsFunction = 1;
  	var baseGetTag = require_baseGetTag(),
  	    isObject = requireIsObject();

  	/** `Object#toString` result references. */
  	var asyncTag = '[object AsyncFunction]',
  	    funcTag = '[object Function]',
  	    genTag = '[object GeneratorFunction]',
  	    proxyTag = '[object Proxy]';

  	/**
  	 * Checks if `value` is classified as a `Function` object.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 0.1.0
  	 * @category Lang
  	 * @param {*} value The value to check.
  	 * @returns {boolean} Returns `true` if `value` is a function, else `false`.
  	 * @example
  	 *
  	 * _.isFunction(_);
  	 * // => true
  	 *
  	 * _.isFunction(/abc/);
  	 * // => false
  	 */
  	function isFunction(value) {
  	  if (!isObject(value)) {
  	    return false;
  	  }
  	  // The use of `Object#toString` avoids issues with the `typeof` operator
  	  // in Safari 9 which returns 'object' for typed arrays and other constructors.
  	  var tag = baseGetTag(value);
  	  return tag == funcTag || tag == genTag || tag == asyncTag || tag == proxyTag;
  	}

  	isFunction_1 = isFunction;
  	return isFunction_1;
  }

  var _coreJsData;
  var hasRequired_coreJsData;

  function require_coreJsData () {
  	if (hasRequired_coreJsData) return _coreJsData;
  	hasRequired_coreJsData = 1;
  	var root = require_root();

  	/** Used to detect overreaching core-js shims. */
  	var coreJsData = root['__core-js_shared__'];

  	_coreJsData = coreJsData;
  	return _coreJsData;
  }

  var _isMasked;
  var hasRequired_isMasked;

  function require_isMasked () {
  	if (hasRequired_isMasked) return _isMasked;
  	hasRequired_isMasked = 1;
  	var coreJsData = require_coreJsData();

  	/** Used to detect methods masquerading as native. */
  	var maskSrcKey = (function() {
  	  var uid = /[^.]+$/.exec(coreJsData && coreJsData.keys && coreJsData.keys.IE_PROTO || '');
  	  return uid ? ('Symbol(src)_1.' + uid) : '';
  	}());

  	/**
  	 * Checks if `func` has its source masked.
  	 *
  	 * @private
  	 * @param {Function} func The function to check.
  	 * @returns {boolean} Returns `true` if `func` is masked, else `false`.
  	 */
  	function isMasked(func) {
  	  return !!maskSrcKey && (maskSrcKey in func);
  	}

  	_isMasked = isMasked;
  	return _isMasked;
  }

  /** Used for built-in method references. */

  var _toSource;
  var hasRequired_toSource;

  function require_toSource () {
  	if (hasRequired_toSource) return _toSource;
  	hasRequired_toSource = 1;
  	var funcProto = Function.prototype;

  	/** Used to resolve the decompiled source of functions. */
  	var funcToString = funcProto.toString;

  	/**
  	 * Converts `func` to its source code.
  	 *
  	 * @private
  	 * @param {Function} func The function to convert.
  	 * @returns {string} Returns the source code.
  	 */
  	function toSource(func) {
  	  if (func != null) {
  	    try {
  	      return funcToString.call(func);
  	    } catch (e) {}
  	    try {
  	      return (func + '');
  	    } catch (e) {}
  	  }
  	  return '';
  	}

  	_toSource = toSource;
  	return _toSource;
  }

  var _baseIsNative;
  var hasRequired_baseIsNative;

  function require_baseIsNative () {
  	if (hasRequired_baseIsNative) return _baseIsNative;
  	hasRequired_baseIsNative = 1;
  	var isFunction = requireIsFunction(),
  	    isMasked = require_isMasked(),
  	    isObject = requireIsObject(),
  	    toSource = require_toSource();

  	/**
  	 * Used to match `RegExp`
  	 * [syntax characters](http://ecma-international.org/ecma-262/7.0/#sec-patterns).
  	 */
  	var reRegExpChar = /[\\^$.*+?()[\]{}|]/g;

  	/** Used to detect host constructors (Safari). */
  	var reIsHostCtor = /^\[object .+?Constructor\]$/;

  	/** Used for built-in method references. */
  	var funcProto = Function.prototype,
  	    objectProto = Object.prototype;

  	/** Used to resolve the decompiled source of functions. */
  	var funcToString = funcProto.toString;

  	/** Used to check objects for own properties. */
  	var hasOwnProperty = objectProto.hasOwnProperty;

  	/** Used to detect if a method is native. */
  	var reIsNative = RegExp('^' +
  	  funcToString.call(hasOwnProperty).replace(reRegExpChar, '\\$&')
  	  .replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, '$1.*?') + '$'
  	);

  	/**
  	 * The base implementation of `_.isNative` without bad shim checks.
  	 *
  	 * @private
  	 * @param {*} value The value to check.
  	 * @returns {boolean} Returns `true` if `value` is a native function,
  	 *  else `false`.
  	 */
  	function baseIsNative(value) {
  	  if (!isObject(value) || isMasked(value)) {
  	    return false;
  	  }
  	  var pattern = isFunction(value) ? reIsNative : reIsHostCtor;
  	  return pattern.test(toSource(value));
  	}

  	_baseIsNative = baseIsNative;
  	return _baseIsNative;
  }

  /**
   * Gets the value at `key` of `object`.
   *
   * @private
   * @param {Object} [object] The object to query.
   * @param {string} key The key of the property to get.
   * @returns {*} Returns the property value.
   */

  var _getValue;
  var hasRequired_getValue;

  function require_getValue () {
  	if (hasRequired_getValue) return _getValue;
  	hasRequired_getValue = 1;
  	function getValue(object, key) {
  	  return object == null ? undefined : object[key];
  	}

  	_getValue = getValue;
  	return _getValue;
  }

  var _getNative;
  var hasRequired_getNative;

  function require_getNative () {
  	if (hasRequired_getNative) return _getNative;
  	hasRequired_getNative = 1;
  	var baseIsNative = require_baseIsNative(),
  	    getValue = require_getValue();

  	/**
  	 * Gets the native function at `key` of `object`.
  	 *
  	 * @private
  	 * @param {Object} object The object to query.
  	 * @param {string} key The key of the method to get.
  	 * @returns {*} Returns the function if it's native, else `undefined`.
  	 */
  	function getNative(object, key) {
  	  var value = getValue(object, key);
  	  return baseIsNative(value) ? value : undefined;
  	}

  	_getNative = getNative;
  	return _getNative;
  }

  var _nativeCreate;
  var hasRequired_nativeCreate;

  function require_nativeCreate () {
  	if (hasRequired_nativeCreate) return _nativeCreate;
  	hasRequired_nativeCreate = 1;
  	var getNative = require_getNative();

  	/* Built-in method references that are verified to be native. */
  	var nativeCreate = getNative(Object, 'create');

  	_nativeCreate = nativeCreate;
  	return _nativeCreate;
  }

  var _hashClear;
  var hasRequired_hashClear;

  function require_hashClear () {
  	if (hasRequired_hashClear) return _hashClear;
  	hasRequired_hashClear = 1;
  	var nativeCreate = require_nativeCreate();

  	/**
  	 * Removes all key-value entries from the hash.
  	 *
  	 * @private
  	 * @name clear
  	 * @memberOf Hash
  	 */
  	function hashClear() {
  	  this.__data__ = nativeCreate ? nativeCreate(null) : {};
  	  this.size = 0;
  	}

  	_hashClear = hashClear;
  	return _hashClear;
  }

  /**
   * Removes `key` and its value from the hash.
   *
   * @private
   * @name delete
   * @memberOf Hash
   * @param {Object} hash The hash to modify.
   * @param {string} key The key of the value to remove.
   * @returns {boolean} Returns `true` if the entry was removed, else `false`.
   */

  var _hashDelete;
  var hasRequired_hashDelete;

  function require_hashDelete () {
  	if (hasRequired_hashDelete) return _hashDelete;
  	hasRequired_hashDelete = 1;
  	function hashDelete(key) {
  	  var result = this.has(key) && delete this.__data__[key];
  	  this.size -= result ? 1 : 0;
  	  return result;
  	}

  	_hashDelete = hashDelete;
  	return _hashDelete;
  }

  var _hashGet;
  var hasRequired_hashGet;

  function require_hashGet () {
  	if (hasRequired_hashGet) return _hashGet;
  	hasRequired_hashGet = 1;
  	var nativeCreate = require_nativeCreate();

  	/** Used to stand-in for `undefined` hash values. */
  	var HASH_UNDEFINED = '__lodash_hash_undefined__';

  	/** Used for built-in method references. */
  	var objectProto = Object.prototype;

  	/** Used to check objects for own properties. */
  	var hasOwnProperty = objectProto.hasOwnProperty;

  	/**
  	 * Gets the hash value for `key`.
  	 *
  	 * @private
  	 * @name get
  	 * @memberOf Hash
  	 * @param {string} key The key of the value to get.
  	 * @returns {*} Returns the entry value.
  	 */
  	function hashGet(key) {
  	  var data = this.__data__;
  	  if (nativeCreate) {
  	    var result = data[key];
  	    return result === HASH_UNDEFINED ? undefined : result;
  	  }
  	  return hasOwnProperty.call(data, key) ? data[key] : undefined;
  	}

  	_hashGet = hashGet;
  	return _hashGet;
  }

  var _hashHas;
  var hasRequired_hashHas;

  function require_hashHas () {
  	if (hasRequired_hashHas) return _hashHas;
  	hasRequired_hashHas = 1;
  	var nativeCreate = require_nativeCreate();

  	/** Used for built-in method references. */
  	var objectProto = Object.prototype;

  	/** Used to check objects for own properties. */
  	var hasOwnProperty = objectProto.hasOwnProperty;

  	/**
  	 * Checks if a hash value for `key` exists.
  	 *
  	 * @private
  	 * @name has
  	 * @memberOf Hash
  	 * @param {string} key The key of the entry to check.
  	 * @returns {boolean} Returns `true` if an entry for `key` exists, else `false`.
  	 */
  	function hashHas(key) {
  	  var data = this.__data__;
  	  return nativeCreate ? (data[key] !== undefined) : hasOwnProperty.call(data, key);
  	}

  	_hashHas = hashHas;
  	return _hashHas;
  }

  var _hashSet;
  var hasRequired_hashSet;

  function require_hashSet () {
  	if (hasRequired_hashSet) return _hashSet;
  	hasRequired_hashSet = 1;
  	var nativeCreate = require_nativeCreate();

  	/** Used to stand-in for `undefined` hash values. */
  	var HASH_UNDEFINED = '__lodash_hash_undefined__';

  	/**
  	 * Sets the hash `key` to `value`.
  	 *
  	 * @private
  	 * @name set
  	 * @memberOf Hash
  	 * @param {string} key The key of the value to set.
  	 * @param {*} value The value to set.
  	 * @returns {Object} Returns the hash instance.
  	 */
  	function hashSet(key, value) {
  	  var data = this.__data__;
  	  this.size += this.has(key) ? 0 : 1;
  	  data[key] = (nativeCreate && value === undefined) ? HASH_UNDEFINED : value;
  	  return this;
  	}

  	_hashSet = hashSet;
  	return _hashSet;
  }

  var _Hash;
  var hasRequired_Hash;

  function require_Hash () {
  	if (hasRequired_Hash) return _Hash;
  	hasRequired_Hash = 1;
  	var hashClear = require_hashClear(),
  	    hashDelete = require_hashDelete(),
  	    hashGet = require_hashGet(),
  	    hashHas = require_hashHas(),
  	    hashSet = require_hashSet();

  	/**
  	 * Creates a hash object.
  	 *
  	 * @private
  	 * @constructor
  	 * @param {Array} [entries] The key-value pairs to cache.
  	 */
  	function Hash(entries) {
  	  var index = -1,
  	      length = entries == null ? 0 : entries.length;

  	  this.clear();
  	  while (++index < length) {
  	    var entry = entries[index];
  	    this.set(entry[0], entry[1]);
  	  }
  	}

  	// Add methods to `Hash`.
  	Hash.prototype.clear = hashClear;
  	Hash.prototype['delete'] = hashDelete;
  	Hash.prototype.get = hashGet;
  	Hash.prototype.has = hashHas;
  	Hash.prototype.set = hashSet;

  	_Hash = Hash;
  	return _Hash;
  }

  /**
   * Removes all key-value entries from the list cache.
   *
   * @private
   * @name clear
   * @memberOf ListCache
   */

  var _listCacheClear;
  var hasRequired_listCacheClear;

  function require_listCacheClear () {
  	if (hasRequired_listCacheClear) return _listCacheClear;
  	hasRequired_listCacheClear = 1;
  	function listCacheClear() {
  	  this.__data__ = [];
  	  this.size = 0;
  	}

  	_listCacheClear = listCacheClear;
  	return _listCacheClear;
  }

  /**
   * Performs a
   * [`SameValueZero`](http://ecma-international.org/ecma-262/7.0/#sec-samevaluezero)
   * comparison between two values to determine if they are equivalent.
   *
   * @static
   * @memberOf _
   * @since 4.0.0
   * @category Lang
   * @param {*} value The value to compare.
   * @param {*} other The other value to compare.
   * @returns {boolean} Returns `true` if the values are equivalent, else `false`.
   * @example
   *
   * var object = { 'a': 1 };
   * var other = { 'a': 1 };
   *
   * _.eq(object, object);
   * // => true
   *
   * _.eq(object, other);
   * // => false
   *
   * _.eq('a', 'a');
   * // => true
   *
   * _.eq('a', Object('a'));
   * // => false
   *
   * _.eq(NaN, NaN);
   * // => true
   */

  var eq_1;
  var hasRequiredEq;

  function requireEq () {
  	if (hasRequiredEq) return eq_1;
  	hasRequiredEq = 1;
  	function eq(value, other) {
  	  return value === other || (value !== value && other !== other);
  	}

  	eq_1 = eq;
  	return eq_1;
  }

  var _assocIndexOf;
  var hasRequired_assocIndexOf;

  function require_assocIndexOf () {
  	if (hasRequired_assocIndexOf) return _assocIndexOf;
  	hasRequired_assocIndexOf = 1;
  	var eq = requireEq();

  	/**
  	 * Gets the index at which the `key` is found in `array` of key-value pairs.
  	 *
  	 * @private
  	 * @param {Array} array The array to inspect.
  	 * @param {*} key The key to search for.
  	 * @returns {number} Returns the index of the matched value, else `-1`.
  	 */
  	function assocIndexOf(array, key) {
  	  var length = array.length;
  	  while (length--) {
  	    if (eq(array[length][0], key)) {
  	      return length;
  	    }
  	  }
  	  return -1;
  	}

  	_assocIndexOf = assocIndexOf;
  	return _assocIndexOf;
  }

  var _listCacheDelete;
  var hasRequired_listCacheDelete;

  function require_listCacheDelete () {
  	if (hasRequired_listCacheDelete) return _listCacheDelete;
  	hasRequired_listCacheDelete = 1;
  	var assocIndexOf = require_assocIndexOf();

  	/** Used for built-in method references. */
  	var arrayProto = Array.prototype;

  	/** Built-in value references. */
  	var splice = arrayProto.splice;

  	/**
  	 * Removes `key` and its value from the list cache.
  	 *
  	 * @private
  	 * @name delete
  	 * @memberOf ListCache
  	 * @param {string} key The key of the value to remove.
  	 * @returns {boolean} Returns `true` if the entry was removed, else `false`.
  	 */
  	function listCacheDelete(key) {
  	  var data = this.__data__,
  	      index = assocIndexOf(data, key);

  	  if (index < 0) {
  	    return false;
  	  }
  	  var lastIndex = data.length - 1;
  	  if (index == lastIndex) {
  	    data.pop();
  	  } else {
  	    splice.call(data, index, 1);
  	  }
  	  --this.size;
  	  return true;
  	}

  	_listCacheDelete = listCacheDelete;
  	return _listCacheDelete;
  }

  var _listCacheGet;
  var hasRequired_listCacheGet;

  function require_listCacheGet () {
  	if (hasRequired_listCacheGet) return _listCacheGet;
  	hasRequired_listCacheGet = 1;
  	var assocIndexOf = require_assocIndexOf();

  	/**
  	 * Gets the list cache value for `key`.
  	 *
  	 * @private
  	 * @name get
  	 * @memberOf ListCache
  	 * @param {string} key The key of the value to get.
  	 * @returns {*} Returns the entry value.
  	 */
  	function listCacheGet(key) {
  	  var data = this.__data__,
  	      index = assocIndexOf(data, key);

  	  return index < 0 ? undefined : data[index][1];
  	}

  	_listCacheGet = listCacheGet;
  	return _listCacheGet;
  }

  var _listCacheHas;
  var hasRequired_listCacheHas;

  function require_listCacheHas () {
  	if (hasRequired_listCacheHas) return _listCacheHas;
  	hasRequired_listCacheHas = 1;
  	var assocIndexOf = require_assocIndexOf();

  	/**
  	 * Checks if a list cache value for `key` exists.
  	 *
  	 * @private
  	 * @name has
  	 * @memberOf ListCache
  	 * @param {string} key The key of the entry to check.
  	 * @returns {boolean} Returns `true` if an entry for `key` exists, else `false`.
  	 */
  	function listCacheHas(key) {
  	  return assocIndexOf(this.__data__, key) > -1;
  	}

  	_listCacheHas = listCacheHas;
  	return _listCacheHas;
  }

  var _listCacheSet;
  var hasRequired_listCacheSet;

  function require_listCacheSet () {
  	if (hasRequired_listCacheSet) return _listCacheSet;
  	hasRequired_listCacheSet = 1;
  	var assocIndexOf = require_assocIndexOf();

  	/**
  	 * Sets the list cache `key` to `value`.
  	 *
  	 * @private
  	 * @name set
  	 * @memberOf ListCache
  	 * @param {string} key The key of the value to set.
  	 * @param {*} value The value to set.
  	 * @returns {Object} Returns the list cache instance.
  	 */
  	function listCacheSet(key, value) {
  	  var data = this.__data__,
  	      index = assocIndexOf(data, key);

  	  if (index < 0) {
  	    ++this.size;
  	    data.push([key, value]);
  	  } else {
  	    data[index][1] = value;
  	  }
  	  return this;
  	}

  	_listCacheSet = listCacheSet;
  	return _listCacheSet;
  }

  var _ListCache;
  var hasRequired_ListCache;

  function require_ListCache () {
  	if (hasRequired_ListCache) return _ListCache;
  	hasRequired_ListCache = 1;
  	var listCacheClear = require_listCacheClear(),
  	    listCacheDelete = require_listCacheDelete(),
  	    listCacheGet = require_listCacheGet(),
  	    listCacheHas = require_listCacheHas(),
  	    listCacheSet = require_listCacheSet();

  	/**
  	 * Creates an list cache object.
  	 *
  	 * @private
  	 * @constructor
  	 * @param {Array} [entries] The key-value pairs to cache.
  	 */
  	function ListCache(entries) {
  	  var index = -1,
  	      length = entries == null ? 0 : entries.length;

  	  this.clear();
  	  while (++index < length) {
  	    var entry = entries[index];
  	    this.set(entry[0], entry[1]);
  	  }
  	}

  	// Add methods to `ListCache`.
  	ListCache.prototype.clear = listCacheClear;
  	ListCache.prototype['delete'] = listCacheDelete;
  	ListCache.prototype.get = listCacheGet;
  	ListCache.prototype.has = listCacheHas;
  	ListCache.prototype.set = listCacheSet;

  	_ListCache = ListCache;
  	return _ListCache;
  }

  var _Map;
  var hasRequired_Map;

  function require_Map () {
  	if (hasRequired_Map) return _Map;
  	hasRequired_Map = 1;
  	var getNative = require_getNative(),
  	    root = require_root();

  	/* Built-in method references that are verified to be native. */
  	var Map = getNative(root, 'Map');

  	_Map = Map;
  	return _Map;
  }

  var _mapCacheClear;
  var hasRequired_mapCacheClear;

  function require_mapCacheClear () {
  	if (hasRequired_mapCacheClear) return _mapCacheClear;
  	hasRequired_mapCacheClear = 1;
  	var Hash = require_Hash(),
  	    ListCache = require_ListCache(),
  	    Map = require_Map();

  	/**
  	 * Removes all key-value entries from the map.
  	 *
  	 * @private
  	 * @name clear
  	 * @memberOf MapCache
  	 */
  	function mapCacheClear() {
  	  this.size = 0;
  	  this.__data__ = {
  	    'hash': new Hash,
  	    'map': new (Map || ListCache),
  	    'string': new Hash
  	  };
  	}

  	_mapCacheClear = mapCacheClear;
  	return _mapCacheClear;
  }

  /**
   * Checks if `value` is suitable for use as unique object key.
   *
   * @private
   * @param {*} value The value to check.
   * @returns {boolean} Returns `true` if `value` is suitable, else `false`.
   */

  var _isKeyable;
  var hasRequired_isKeyable;

  function require_isKeyable () {
  	if (hasRequired_isKeyable) return _isKeyable;
  	hasRequired_isKeyable = 1;
  	function isKeyable(value) {
  	  var type = typeof value;
  	  return (type == 'string' || type == 'number' || type == 'symbol' || type == 'boolean')
  	    ? (value !== '__proto__')
  	    : (value === null);
  	}

  	_isKeyable = isKeyable;
  	return _isKeyable;
  }

  var _getMapData;
  var hasRequired_getMapData;

  function require_getMapData () {
  	if (hasRequired_getMapData) return _getMapData;
  	hasRequired_getMapData = 1;
  	var isKeyable = require_isKeyable();

  	/**
  	 * Gets the data for `map`.
  	 *
  	 * @private
  	 * @param {Object} map The map to query.
  	 * @param {string} key The reference key.
  	 * @returns {*} Returns the map data.
  	 */
  	function getMapData(map, key) {
  	  var data = map.__data__;
  	  return isKeyable(key)
  	    ? data[typeof key == 'string' ? 'string' : 'hash']
  	    : data.map;
  	}

  	_getMapData = getMapData;
  	return _getMapData;
  }

  var _mapCacheDelete;
  var hasRequired_mapCacheDelete;

  function require_mapCacheDelete () {
  	if (hasRequired_mapCacheDelete) return _mapCacheDelete;
  	hasRequired_mapCacheDelete = 1;
  	var getMapData = require_getMapData();

  	/**
  	 * Removes `key` and its value from the map.
  	 *
  	 * @private
  	 * @name delete
  	 * @memberOf MapCache
  	 * @param {string} key The key of the value to remove.
  	 * @returns {boolean} Returns `true` if the entry was removed, else `false`.
  	 */
  	function mapCacheDelete(key) {
  	  var result = getMapData(this, key)['delete'](key);
  	  this.size -= result ? 1 : 0;
  	  return result;
  	}

  	_mapCacheDelete = mapCacheDelete;
  	return _mapCacheDelete;
  }

  var _mapCacheGet;
  var hasRequired_mapCacheGet;

  function require_mapCacheGet () {
  	if (hasRequired_mapCacheGet) return _mapCacheGet;
  	hasRequired_mapCacheGet = 1;
  	var getMapData = require_getMapData();

  	/**
  	 * Gets the map value for `key`.
  	 *
  	 * @private
  	 * @name get
  	 * @memberOf MapCache
  	 * @param {string} key The key of the value to get.
  	 * @returns {*} Returns the entry value.
  	 */
  	function mapCacheGet(key) {
  	  return getMapData(this, key).get(key);
  	}

  	_mapCacheGet = mapCacheGet;
  	return _mapCacheGet;
  }

  var _mapCacheHas;
  var hasRequired_mapCacheHas;

  function require_mapCacheHas () {
  	if (hasRequired_mapCacheHas) return _mapCacheHas;
  	hasRequired_mapCacheHas = 1;
  	var getMapData = require_getMapData();

  	/**
  	 * Checks if a map value for `key` exists.
  	 *
  	 * @private
  	 * @name has
  	 * @memberOf MapCache
  	 * @param {string} key The key of the entry to check.
  	 * @returns {boolean} Returns `true` if an entry for `key` exists, else `false`.
  	 */
  	function mapCacheHas(key) {
  	  return getMapData(this, key).has(key);
  	}

  	_mapCacheHas = mapCacheHas;
  	return _mapCacheHas;
  }

  var _mapCacheSet;
  var hasRequired_mapCacheSet;

  function require_mapCacheSet () {
  	if (hasRequired_mapCacheSet) return _mapCacheSet;
  	hasRequired_mapCacheSet = 1;
  	var getMapData = require_getMapData();

  	/**
  	 * Sets the map `key` to `value`.
  	 *
  	 * @private
  	 * @name set
  	 * @memberOf MapCache
  	 * @param {string} key The key of the value to set.
  	 * @param {*} value The value to set.
  	 * @returns {Object} Returns the map cache instance.
  	 */
  	function mapCacheSet(key, value) {
  	  var data = getMapData(this, key),
  	      size = data.size;

  	  data.set(key, value);
  	  this.size += data.size == size ? 0 : 1;
  	  return this;
  	}

  	_mapCacheSet = mapCacheSet;
  	return _mapCacheSet;
  }

  var _MapCache;
  var hasRequired_MapCache;

  function require_MapCache () {
  	if (hasRequired_MapCache) return _MapCache;
  	hasRequired_MapCache = 1;
  	var mapCacheClear = require_mapCacheClear(),
  	    mapCacheDelete = require_mapCacheDelete(),
  	    mapCacheGet = require_mapCacheGet(),
  	    mapCacheHas = require_mapCacheHas(),
  	    mapCacheSet = require_mapCacheSet();

  	/**
  	 * Creates a map cache object to store key-value pairs.
  	 *
  	 * @private
  	 * @constructor
  	 * @param {Array} [entries] The key-value pairs to cache.
  	 */
  	function MapCache(entries) {
  	  var index = -1,
  	      length = entries == null ? 0 : entries.length;

  	  this.clear();
  	  while (++index < length) {
  	    var entry = entries[index];
  	    this.set(entry[0], entry[1]);
  	  }
  	}

  	// Add methods to `MapCache`.
  	MapCache.prototype.clear = mapCacheClear;
  	MapCache.prototype['delete'] = mapCacheDelete;
  	MapCache.prototype.get = mapCacheGet;
  	MapCache.prototype.has = mapCacheHas;
  	MapCache.prototype.set = mapCacheSet;

  	_MapCache = MapCache;
  	return _MapCache;
  }

  var memoize_1;
  var hasRequiredMemoize;

  function requireMemoize () {
  	if (hasRequiredMemoize) return memoize_1;
  	hasRequiredMemoize = 1;
  	var MapCache = require_MapCache();

  	/** Error message constants. */
  	var FUNC_ERROR_TEXT = 'Expected a function';

  	/**
  	 * Creates a function that memoizes the result of `func`. If `resolver` is
  	 * provided, it determines the cache key for storing the result based on the
  	 * arguments provided to the memoized function. By default, the first argument
  	 * provided to the memoized function is used as the map cache key. The `func`
  	 * is invoked with the `this` binding of the memoized function.
  	 *
  	 * **Note:** The cache is exposed as the `cache` property on the memoized
  	 * function. Its creation may be customized by replacing the `_.memoize.Cache`
  	 * constructor with one whose instances implement the
  	 * [`Map`](http://ecma-international.org/ecma-262/7.0/#sec-properties-of-the-map-prototype-object)
  	 * method interface of `clear`, `delete`, `get`, `has`, and `set`.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 0.1.0
  	 * @category Function
  	 * @param {Function} func The function to have its output memoized.
  	 * @param {Function} [resolver] The function to resolve the cache key.
  	 * @returns {Function} Returns the new memoized function.
  	 * @example
  	 *
  	 * var object = { 'a': 1, 'b': 2 };
  	 * var other = { 'c': 3, 'd': 4 };
  	 *
  	 * var values = _.memoize(_.values);
  	 * values(object);
  	 * // => [1, 2]
  	 *
  	 * values(other);
  	 * // => [3, 4]
  	 *
  	 * object.a = 2;
  	 * values(object);
  	 * // => [1, 2]
  	 *
  	 * // Modify the result cache.
  	 * values.cache.set(object, ['a', 'b']);
  	 * values(object);
  	 * // => ['a', 'b']
  	 *
  	 * // Replace `_.memoize.Cache`.
  	 * _.memoize.Cache = WeakMap;
  	 */
  	function memoize(func, resolver) {
  	  if (typeof func != 'function' || (resolver != null && typeof resolver != 'function')) {
  	    throw new TypeError(FUNC_ERROR_TEXT);
  	  }
  	  var memoized = function() {
  	    var args = arguments,
  	        key = resolver ? resolver.apply(this, args) : args[0],
  	        cache = memoized.cache;

  	    if (cache.has(key)) {
  	      return cache.get(key);
  	    }
  	    var result = func.apply(this, args);
  	    memoized.cache = cache.set(key, result) || cache;
  	    return result;
  	  };
  	  memoized.cache = new (memoize.Cache || MapCache);
  	  return memoized;
  	}

  	// Expose `MapCache`.
  	memoize.Cache = MapCache;

  	memoize_1 = memoize;
  	return memoize_1;
  }

  var _memoizeCapped;
  var hasRequired_memoizeCapped;

  function require_memoizeCapped () {
  	if (hasRequired_memoizeCapped) return _memoizeCapped;
  	hasRequired_memoizeCapped = 1;
  	var memoize = requireMemoize();

  	/** Used as the maximum memoize cache size. */
  	var MAX_MEMOIZE_SIZE = 500;

  	/**
  	 * A specialized version of `_.memoize` which clears the memoized function's
  	 * cache when it exceeds `MAX_MEMOIZE_SIZE`.
  	 *
  	 * @private
  	 * @param {Function} func The function to have its output memoized.
  	 * @returns {Function} Returns the new memoized function.
  	 */
  	function memoizeCapped(func) {
  	  var result = memoize(func, function(key) {
  	    if (cache.size === MAX_MEMOIZE_SIZE) {
  	      cache.clear();
  	    }
  	    return key;
  	  });

  	  var cache = result.cache;
  	  return result;
  	}

  	_memoizeCapped = memoizeCapped;
  	return _memoizeCapped;
  }

  var _stringToPath;
  var hasRequired_stringToPath;

  function require_stringToPath () {
  	if (hasRequired_stringToPath) return _stringToPath;
  	hasRequired_stringToPath = 1;
  	var memoizeCapped = require_memoizeCapped();

  	/** Used to match property names within property paths. */
  	var rePropName = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g;

  	/** Used to match backslashes in property paths. */
  	var reEscapeChar = /\\(\\)?/g;

  	/**
  	 * Converts `string` to a property path array.
  	 *
  	 * @private
  	 * @param {string} string The string to convert.
  	 * @returns {Array} Returns the property path array.
  	 */
  	var stringToPath = memoizeCapped(function(string) {
  	  var result = [];
  	  if (string.charCodeAt(0) === 46 /* . */) {
  	    result.push('');
  	  }
  	  string.replace(rePropName, function(match, number, quote, subString) {
  	    result.push(quote ? subString.replace(reEscapeChar, '$1') : (number || match));
  	  });
  	  return result;
  	});

  	_stringToPath = stringToPath;
  	return _stringToPath;
  }

  /**
   * A specialized version of `_.map` for arrays without support for iteratee
   * shorthands.
   *
   * @private
   * @param {Array} [array] The array to iterate over.
   * @param {Function} iteratee The function invoked per iteration.
   * @returns {Array} Returns the new mapped array.
   */

  var _arrayMap;
  var hasRequired_arrayMap;

  function require_arrayMap () {
  	if (hasRequired_arrayMap) return _arrayMap;
  	hasRequired_arrayMap = 1;
  	function arrayMap(array, iteratee) {
  	  var index = -1,
  	      length = array == null ? 0 : array.length,
  	      result = Array(length);

  	  while (++index < length) {
  	    result[index] = iteratee(array[index], index, array);
  	  }
  	  return result;
  	}

  	_arrayMap = arrayMap;
  	return _arrayMap;
  }

  var _baseToString;
  var hasRequired_baseToString;

  function require_baseToString () {
  	if (hasRequired_baseToString) return _baseToString;
  	hasRequired_baseToString = 1;
  	var Symbol = require_Symbol(),
  	    arrayMap = require_arrayMap(),
  	    isArray = requireIsArray(),
  	    isSymbol = requireIsSymbol();

  	/** Used to convert symbols to primitives and strings. */
  	var symbolProto = Symbol ? Symbol.prototype : undefined,
  	    symbolToString = symbolProto ? symbolProto.toString : undefined;

  	/**
  	 * The base implementation of `_.toString` which doesn't convert nullish
  	 * values to empty strings.
  	 *
  	 * @private
  	 * @param {*} value The value to process.
  	 * @returns {string} Returns the string.
  	 */
  	function baseToString(value) {
  	  // Exit early for strings to avoid a performance hit in some environments.
  	  if (typeof value == 'string') {
  	    return value;
  	  }
  	  if (isArray(value)) {
  	    // Recursively convert values (susceptible to call stack limits).
  	    return arrayMap(value, baseToString) + '';
  	  }
  	  if (isSymbol(value)) {
  	    return symbolToString ? symbolToString.call(value) : '';
  	  }
  	  var result = (value + '');
  	  return (result == '0' && (1 / value) == -Infinity) ? '-0' : result;
  	}

  	_baseToString = baseToString;
  	return _baseToString;
  }

  var toString_1;
  var hasRequiredToString;

  function requireToString () {
  	if (hasRequiredToString) return toString_1;
  	hasRequiredToString = 1;
  	var baseToString = require_baseToString();

  	/**
  	 * Converts `value` to a string. An empty string is returned for `null`
  	 * and `undefined` values. The sign of `-0` is preserved.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 4.0.0
  	 * @category Lang
  	 * @param {*} value The value to convert.
  	 * @returns {string} Returns the converted string.
  	 * @example
  	 *
  	 * _.toString(null);
  	 * // => ''
  	 *
  	 * _.toString(-0);
  	 * // => '-0'
  	 *
  	 * _.toString([1, 2, 3]);
  	 * // => '1,2,3'
  	 */
  	function toString(value) {
  	  return value == null ? '' : baseToString(value);
  	}

  	toString_1 = toString;
  	return toString_1;
  }

  var _castPath;
  var hasRequired_castPath;

  function require_castPath () {
  	if (hasRequired_castPath) return _castPath;
  	hasRequired_castPath = 1;
  	var isArray = requireIsArray(),
  	    isKey = require_isKey(),
  	    stringToPath = require_stringToPath(),
  	    toString = requireToString();

  	/**
  	 * Casts `value` to a path array if it's not one.
  	 *
  	 * @private
  	 * @param {*} value The value to inspect.
  	 * @param {Object} [object] The object to query keys on.
  	 * @returns {Array} Returns the cast property path array.
  	 */
  	function castPath(value, object) {
  	  if (isArray(value)) {
  	    return value;
  	  }
  	  return isKey(value, object) ? [value] : stringToPath(toString(value));
  	}

  	_castPath = castPath;
  	return _castPath;
  }

  var _toKey;
  var hasRequired_toKey;

  function require_toKey () {
  	if (hasRequired_toKey) return _toKey;
  	hasRequired_toKey = 1;
  	var isSymbol = requireIsSymbol();

  	/**
  	 * Converts `value` to a string key if it's not a string or symbol.
  	 *
  	 * @private
  	 * @param {*} value The value to inspect.
  	 * @returns {string|symbol} Returns the key.
  	 */
  	function toKey(value) {
  	  if (typeof value == 'string' || isSymbol(value)) {
  	    return value;
  	  }
  	  var result = (value + '');
  	  return (result == '0' && (1 / value) == -Infinity) ? '-0' : result;
  	}

  	_toKey = toKey;
  	return _toKey;
  }

  var _baseGet;
  var hasRequired_baseGet;

  function require_baseGet () {
  	if (hasRequired_baseGet) return _baseGet;
  	hasRequired_baseGet = 1;
  	var castPath = require_castPath(),
  	    toKey = require_toKey();

  	/**
  	 * The base implementation of `_.get` without support for default values.
  	 *
  	 * @private
  	 * @param {Object} object The object to query.
  	 * @param {Array|string} path The path of the property to get.
  	 * @returns {*} Returns the resolved value.
  	 */
  	function baseGet(object, path) {
  	  path = castPath(path, object);

  	  var index = 0,
  	      length = path.length;

  	  while (object != null && index < length) {
  	    object = object[toKey(path[index++])];
  	  }
  	  return (index && index == length) ? object : undefined;
  	}

  	_baseGet = baseGet;
  	return _baseGet;
  }

  var get_1;
  var hasRequiredGet;

  function requireGet () {
  	if (hasRequiredGet) return get_1;
  	hasRequiredGet = 1;
  	var baseGet = require_baseGet();

  	/**
  	 * Gets the value at `path` of `object`. If the resolved value is
  	 * `undefined`, the `defaultValue` is returned in its place.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 3.7.0
  	 * @category Object
  	 * @param {Object} object The object to query.
  	 * @param {Array|string} path The path of the property to get.
  	 * @param {*} [defaultValue] The value returned for `undefined` resolved values.
  	 * @returns {*} Returns the resolved value.
  	 * @example
  	 *
  	 * var object = { 'a': [{ 'b': { 'c': 3 } }] };
  	 *
  	 * _.get(object, 'a[0].b.c');
  	 * // => 3
  	 *
  	 * _.get(object, ['a', '0', 'b', 'c']);
  	 * // => 3
  	 *
  	 * _.get(object, 'a.b.c', 'default');
  	 * // => 'default'
  	 */
  	function get(object, path, defaultValue) {
  	  var result = object == null ? undefined : baseGet(object, path);
  	  return result === undefined ? defaultValue : result;
  	}

  	get_1 = get;
  	return get_1;
  }

  var getExports = requireGet();
  var get$2 = /*@__PURE__*/getDefaultExportFromCjs(getExports);

  function formatDecimal$1(x) {
    return Math.abs(x = Math.round(x)) >= 1e21
        ? x.toLocaleString("en").replace(/,/g, "")
        : x.toString(10);
  }

  // Computes the decimal coefficient and exponent of the specified number x with
  // significant digits p, where x is positive and p is in [1, 21] or undefined.
  // For example, formatDecimalParts(1.23) returns ["123", 0].
  function formatDecimalParts(x, p) {
    if (!isFinite(x) || x === 0) return null; // NaN, ±Infinity, ±0
    var i = (x = p ? x.toExponential(p - 1) : x.toExponential()).indexOf("e"), coefficient = x.slice(0, i);

    // The string returned by toExponential either has the form \d\.\d+e[-+]\d+
    // (e.g., 1.2e+3) or the form \de[-+]\d+ (e.g., 1e+3).
    return [
      coefficient.length > 1 ? coefficient[0] + coefficient.slice(2) : coefficient,
      +x.slice(i + 1)
    ];
  }

  function exponent$1(x) {
    return x = formatDecimalParts(Math.abs(x)), x ? x[1] : NaN;
  }

  function formatGroup$1(grouping, thousands) {
    return function(value, width) {
      var i = value.length,
          t = [],
          j = 0,
          g = grouping[0],
          length = 0;

      while (i > 0 && g > 0) {
        if (length + g + 1 > width) g = Math.max(1, width - length);
        t.push(value.substring(i -= g, i + g));
        if ((length += g + 1) > width) break;
        g = grouping[j = (j + 1) % grouping.length];
      }

      return t.reverse().join(thousands);
    };
  }

  function formatNumerals(numerals) {
    return function(value) {
      return value.replace(/[0-9]/g, function(i) {
        return numerals[+i];
      });
    };
  }

  // [[fill]align][sign][symbol][0][width][,][.precision][~][type]
  var re$1 = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

  function formatSpecifier$1(specifier) {
    if (!(match = re$1.exec(specifier))) throw new Error("invalid format: " + specifier);
    var match;
    return new FormatSpecifier$1({
      fill: match[1],
      align: match[2],
      sign: match[3],
      symbol: match[4],
      zero: match[5],
      width: match[6],
      comma: match[7],
      precision: match[8] && match[8].slice(1),
      trim: match[9],
      type: match[10]
    });
  }

  formatSpecifier$1.prototype = FormatSpecifier$1.prototype; // instanceof

  function FormatSpecifier$1(specifier) {
    this.fill = specifier.fill === undefined ? " " : specifier.fill + "";
    this.align = specifier.align === undefined ? ">" : specifier.align + "";
    this.sign = specifier.sign === undefined ? "-" : specifier.sign + "";
    this.symbol = specifier.symbol === undefined ? "" : specifier.symbol + "";
    this.zero = !!specifier.zero;
    this.width = specifier.width === undefined ? undefined : +specifier.width;
    this.comma = !!specifier.comma;
    this.precision = specifier.precision === undefined ? undefined : +specifier.precision;
    this.trim = !!specifier.trim;
    this.type = specifier.type === undefined ? "" : specifier.type + "";
  }

  FormatSpecifier$1.prototype.toString = function() {
    return this.fill
        + this.align
        + this.sign
        + this.symbol
        + (this.zero ? "0" : "")
        + (this.width === undefined ? "" : Math.max(1, this.width | 0))
        + (this.comma ? "," : "")
        + (this.precision === undefined ? "" : "." + Math.max(0, this.precision | 0))
        + (this.trim ? "~" : "")
        + this.type;
  };

  // Trims insignificant zeros, e.g., replaces 1.2000k with 1.2k.
  function formatTrim(s) {
    out: for (var n = s.length, i = 1, i0 = -1, i1; i < n; ++i) {
      switch (s[i]) {
        case ".": i0 = i1 = i; break;
        case "0": if (i0 === 0) i0 = i; i1 = i; break;
        default: if (!+s[i]) break out; if (i0 > 0) i0 = 0; break;
      }
    }
    return i0 > 0 ? s.slice(0, i0) + s.slice(i1 + 1) : s;
  }

  var prefixExponent$1;

  function formatPrefixAuto$1(x, p) {
    var d = formatDecimalParts(x, p);
    if (!d) return prefixExponent$1 = undefined, x.toPrecision(p);
    var coefficient = d[0],
        exponent = d[1],
        i = exponent - (prefixExponent$1 = Math.max(-8, Math.min(8, Math.floor(exponent / 3))) * 3) + 1,
        n = coefficient.length;
    return i === n ? coefficient
        : i > n ? coefficient + new Array(i - n + 1).join("0")
        : i > 0 ? coefficient.slice(0, i) + "." + coefficient.slice(i)
        : "0." + new Array(1 - i).join("0") + formatDecimalParts(x, Math.max(0, p + i - 1))[0]; // less than 1y!
  }

  function formatRounded$1(x, p) {
    var d = formatDecimalParts(x, p);
    if (!d) return x + "";
    var coefficient = d[0],
        exponent = d[1];
    return exponent < 0 ? "0." + new Array(-exponent).join("0") + coefficient
        : coefficient.length > exponent + 1 ? coefficient.slice(0, exponent + 1) + "." + coefficient.slice(exponent + 1)
        : coefficient + new Array(exponent - coefficient.length + 2).join("0");
  }

  var formatTypes$1 = {
    "%": (x, p) => (x * 100).toFixed(p),
    "b": (x) => Math.round(x).toString(2),
    "c": (x) => x + "",
    "d": formatDecimal$1,
    "e": (x, p) => x.toExponential(p),
    "f": (x, p) => x.toFixed(p),
    "g": (x, p) => x.toPrecision(p),
    "o": (x) => Math.round(x).toString(8),
    "p": (x, p) => formatRounded$1(x * 100, p),
    "r": formatRounded$1,
    "s": formatPrefixAuto$1,
    "X": (x) => Math.round(x).toString(16).toUpperCase(),
    "x": (x) => Math.round(x).toString(16)
  };

  function identity$4(x) {
    return x;
  }

  var map$2 = Array.prototype.map,
      prefixes$1 = ["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];

  function formatLocale$2(locale) {
    var group = locale.grouping === undefined || locale.thousands === undefined ? identity$4 : formatGroup$1(map$2.call(locale.grouping, Number), locale.thousands + ""),
        currencyPrefix = locale.currency === undefined ? "" : locale.currency[0] + "",
        currencySuffix = locale.currency === undefined ? "" : locale.currency[1] + "",
        decimal = locale.decimal === undefined ? "." : locale.decimal + "",
        numerals = locale.numerals === undefined ? identity$4 : formatNumerals(map$2.call(locale.numerals, String)),
        percent = locale.percent === undefined ? "%" : locale.percent + "",
        minus = locale.minus === undefined ? "−" : locale.minus + "",
        nan = locale.nan === undefined ? "NaN" : locale.nan + "";

    function newFormat(specifier, options) {
      specifier = formatSpecifier$1(specifier);

      var fill = specifier.fill,
          align = specifier.align,
          sign = specifier.sign,
          symbol = specifier.symbol,
          zero = specifier.zero,
          width = specifier.width,
          comma = specifier.comma,
          precision = specifier.precision,
          trim = specifier.trim,
          type = specifier.type;

      // The "n" type is an alias for ",g".
      if (type === "n") comma = true, type = "g";

      // The "" type, and any invalid type, is an alias for ".12~g".
      else if (!formatTypes$1[type]) precision === undefined && (precision = 12), trim = true, type = "g";

      // If zero fill is specified, padding goes after sign and before digits.
      if (zero || (fill === "0" && align === "=")) zero = true, fill = "0", align = "=";

      // Compute the prefix and suffix.
      // For SI-prefix, the suffix is lazily computed.
      var prefix = (options && options.prefix !== undefined ? options.prefix : "") + (symbol === "$" ? currencyPrefix : symbol === "#" && /[boxX]/.test(type) ? "0" + type.toLowerCase() : ""),
          suffix = (symbol === "$" ? currencySuffix : /[%p]/.test(type) ? percent : "") + (options && options.suffix !== undefined ? options.suffix : "");

      // What format function should we use?
      // Is this an integer type?
      // Can this type generate exponential notation?
      var formatType = formatTypes$1[type],
          maybeSuffix = /[defgprs%]/.test(type);

      // Set the default precision if not specified,
      // or clamp the specified precision to the supported range.
      // For significant precision, it must be in [1, 21].
      // For fixed precision, it must be in [0, 20].
      precision = precision === undefined ? 6
          : /[gprs]/.test(type) ? Math.max(1, Math.min(21, precision))
          : Math.max(0, Math.min(20, precision));

      function format(value) {
        var valuePrefix = prefix,
            valueSuffix = suffix,
            i, n, c;

        if (type === "c") {
          valueSuffix = formatType(value) + valueSuffix;
          value = "";
        } else {
          value = +value;

          // Determine the sign. -0 is not less than 0, but 1 / -0 is!
          var valueNegative = value < 0 || 1 / value < 0;

          // Perform the initial formatting.
          value = isNaN(value) ? nan : formatType(Math.abs(value), precision);

          // Trim insignificant zeros.
          if (trim) value = formatTrim(value);

          // If a negative value rounds to zero after formatting, and no explicit positive sign is requested, hide the sign.
          if (valueNegative && +value === 0 && sign !== "+") valueNegative = false;

          // Compute the prefix and suffix.
          valuePrefix = (valueNegative ? (sign === "(" ? sign : minus) : sign === "-" || sign === "(" ? "" : sign) + valuePrefix;
          valueSuffix = (type === "s" && !isNaN(value) && prefixExponent$1 !== undefined ? prefixes$1[8 + prefixExponent$1 / 3] : "") + valueSuffix + (valueNegative && sign === "(" ? ")" : "");

          // Break the formatted value into the integer “value” part that can be
          // grouped, and fractional or exponential “suffix” part that is not.
          if (maybeSuffix) {
            i = -1, n = value.length;
            while (++i < n) {
              if (c = value.charCodeAt(i), 48 > c || c > 57) {
                valueSuffix = (c === 46 ? decimal + value.slice(i + 1) : value.slice(i)) + valueSuffix;
                value = value.slice(0, i);
                break;
              }
            }
          }
        }

        // If the fill character is not "0", grouping is applied before padding.
        if (comma && !zero) value = group(value, Infinity);

        // Compute the padding.
        var length = valuePrefix.length + value.length + valueSuffix.length,
            padding = length < width ? new Array(width - length + 1).join(fill) : "";

        // If the fill character is "0", grouping is applied after padding.
        if (comma && zero) value = group(padding + value, padding.length ? width - valueSuffix.length : Infinity), padding = "";

        // Reconstruct the final output based on the desired alignment.
        switch (align) {
          case "<": value = valuePrefix + value + valueSuffix + padding; break;
          case "=": value = valuePrefix + padding + value + valueSuffix; break;
          case "^": value = padding.slice(0, length = padding.length >> 1) + valuePrefix + value + valueSuffix + padding.slice(length); break;
          default: value = padding + valuePrefix + value + valueSuffix; break;
        }

        return numerals(value);
      }

      format.toString = function() {
        return specifier + "";
      };

      return format;
    }

    function formatPrefix(specifier, value) {
      var e = Math.max(-8, Math.min(8, Math.floor(exponent$1(value) / 3))) * 3,
          k = Math.pow(10, -e),
          f = newFormat((specifier = formatSpecifier$1(specifier), specifier.type = "f", specifier), {suffix: prefixes$1[8 + e / 3]});
      return function(value) {
        return f(k * value);
      };
    }

    return {
      format: newFormat,
      formatPrefix: formatPrefix
    };
  }

  var locale$2;
  var format$1;
  var formatPrefix$1;

  defaultLocale$2({
    thousands: ",",
    grouping: [3],
    currency: ["$", ""]
  });

  function defaultLocale$2(definition) {
    locale$2 = formatLocale$2(definition);
    format$1 = locale$2.format;
    formatPrefix$1 = locale$2.formatPrefix;
    return locale$2;
  }

  function precisionFixed$1(step) {
    return Math.max(0, -exponent$1(Math.abs(step)));
  }

  function precisionPrefix$1(step, value) {
    return Math.max(0, Math.max(-8, Math.min(8, Math.floor(exponent$1(value) / 3))) * 3 - exponent$1(Math.abs(step)));
  }

  function precisionRound$1(step, max) {
    step = Math.abs(step), max = Math.abs(max) - step;
    return Math.max(0, exponent$1(max) - exponent$1(step)) + 1;
  }

  var RawGraphsError = /*#__PURE__*/function (_Error) {
    function RawGraphsError(message) {
      var _this;
      _this = _Error.call(this, message) || this;
      _this.name = "RawGraphsError";
      _this.message = message;
      return _this;
    }
    _inheritsLoose(RawGraphsError, _Error);
    return RawGraphsError;
  }(/*#__PURE__*/_wrapNativeSuper(Error));
  var ValidationError = /*#__PURE__*/function (_Error2) {
    function ValidationError(errors) {
      var _this2;
      _this2 = _Error2.call(this, "validation error") || this;
      _this2.name = "ValidationError";
      _this2.message = Object.values(errors).join("\n");
      _this2.errors = errors;
      return _this2;
    }
    _inheritsLoose(ValidationError, _Error2);
    return ValidationError;
  }(/*#__PURE__*/_wrapNativeSuper(Error));
  function getType(dataType) {
    if (isPlainObject(dataType)) {
      return getType(dataType.type);
    }
    if (isString(dataType)) {
      switch (dataType.toLowerCase()) {
        case "string":
          return String;
        case "number":
          return Number;
        case "boolean":
          return Boolean;
        case "date":
          return Date;
        default:
          return String;
      }
    }
    return dataType;
  }
  function getTypeName(dataType) {
    var type = getType(dataType);
    return type && type.name ? type.name.toLowerCase() : undefined;
  }
  var NumberParser = /*#__PURE__*/function () {
    function NumberParser(_ref, useLocale) {
      var locale = _ref.locale,
        decimal = _ref.decimal,
        group = _ref.group,
        numerals = _ref.numerals;
      if (useLocale === void 0) {
        useLocale = false;
      }
      var parts = new Intl.NumberFormat(locale).formatToParts(12345.6);
      var defaultGroup = "";
      var defaultDecimal = ".";
      this.numerals = numerals || Array.from(new Intl.NumberFormat(locale, {
        useGrouping: false
      }).format(9876543210)).reverse();
      this.group = group || (useLocale ? parts.find(function (d) {
        return d.type === "group";
      }).value : defaultGroup);
      this.decimal = decimal || (useLocale ? parts.find(function (d) {
        return d.type === "decimal";
      }).value : defaultDecimal);
      var index = new Map(this.numerals.map(function (d, i) {
        return [d, i];
      }));

      //#todo: infer from locale in NumberParser
      var groupingChars = 3;
      this._groupRegexp = new RegExp("[" + this.group + "}](\\d{" + groupingChars + "})", "g");
      this._decimalRegexp = new RegExp("[" + this.decimal + "]");
      this._numeralRegexp = new RegExp("[" + this.numerals.join("") + "]", "g");
      this._index = function (d) {
        return index.get(d);
      };
      this.formatter = formatLocale$2({
        decimal: this.decimal,
        grouping: [groupingChars],
        thousands: this.group,
        numerals: this.numerals
      }).format(",");
    }
    var _proto2 = NumberParser.prototype;
    _proto2.parse = function parse(string) {
      if (isNumber(string)) {
        return string;
      }
      var trimmedString = string.trim ? string.trim() : string.toString().trim();
      var parsed = trimmedString.replace(this._groupRegexp, function (match, captured) {
        return captured;
      }).replace(this._decimalRegexp, ".").replace(this._numeralRegexp, this._index);
      var out = parsed ? +parsed : NaN;
      return out;
    };
    _proto2.format = function format(n) {
      return this.formatter(n);
    };
    return NumberParser;
  }();

  // https://gist.github.com/ahtcx/0cd94e62691f539160b32ecda18af3d6
  function mergeStyles(target, source) {
    // Iterate through `source` properties and if an `Object` set property to merge of `target` and `source` properties
    for (var _i = 0, _Object$keys = Object.keys(source); _i < _Object$keys.length; _i++) {
      var key = _Object$keys[_i];
      if (source[key] instanceof Object) Object.assign(source[key], mergeStyles(target[key], source[key]));
    }

    // Join `target` and modified `source`
    Object.assign(target || {}, source);
    return target;
  }

  /**
   * The base implementation of `_.sum` and `_.sumBy` without support for
   * iteratee shorthands.
   *
   * @private
   * @param {Array} array The array to iterate over.
   * @param {Function} iteratee The function invoked per iteration.
   * @returns {number} Returns the sum.
   */

  var _baseSum;
  var hasRequired_baseSum;

  function require_baseSum () {
  	if (hasRequired_baseSum) return _baseSum;
  	hasRequired_baseSum = 1;
  	function baseSum(array, iteratee) {
  	  var result,
  	      index = -1,
  	      length = array.length;

  	  while (++index < length) {
  	    var current = iteratee(array[index]);
  	    if (current !== undefined) {
  	      result = result === undefined ? current : (result + current);
  	    }
  	  }
  	  return result;
  	}

  	_baseSum = baseSum;
  	return _baseSum;
  }

  var _baseMean;
  var hasRequired_baseMean;

  function require_baseMean () {
  	if (hasRequired_baseMean) return _baseMean;
  	hasRequired_baseMean = 1;
  	var baseSum = require_baseSum();

  	/** Used as references for various `Number` constants. */
  	var NAN = 0 / 0;

  	/**
  	 * The base implementation of `_.mean` and `_.meanBy` without support for
  	 * iteratee shorthands.
  	 *
  	 * @private
  	 * @param {Array} array The array to iterate over.
  	 * @param {Function} iteratee The function invoked per iteration.
  	 * @returns {number} Returns the mean.
  	 */
  	function baseMean(array, iteratee) {
  	  var length = array == null ? 0 : array.length;
  	  return length ? (baseSum(array, iteratee) / length) : NAN;
  	}

  	_baseMean = baseMean;
  	return _baseMean;
  }

  /**
   * This method returns the first argument it receives.
   *
   * @static
   * @since 0.1.0
   * @memberOf _
   * @category Util
   * @param {*} value Any value.
   * @returns {*} Returns `value`.
   * @example
   *
   * var object = { 'a': 1 };
   *
   * console.log(_.identity(object) === object);
   * // => true
   */

  var identity_1;
  var hasRequiredIdentity;

  function requireIdentity () {
  	if (hasRequiredIdentity) return identity_1;
  	hasRequiredIdentity = 1;
  	function identity(value) {
  	  return value;
  	}

  	identity_1 = identity;
  	return identity_1;
  }

  var mean_1;
  var hasRequiredMean;

  function requireMean () {
  	if (hasRequiredMean) return mean_1;
  	hasRequiredMean = 1;
  	var baseMean = require_baseMean(),
  	    identity = requireIdentity();

  	/**
  	 * Computes the mean of the values in `array`.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 4.0.0
  	 * @category Math
  	 * @param {Array} array The array to iterate over.
  	 * @returns {number} Returns the mean.
  	 * @example
  	 *
  	 * _.mean([4, 2, 8, 6]);
  	 * // => 5
  	 */
  	function mean(array) {
  	  return baseMean(array, identity);
  	}

  	mean_1 = mean;
  	return mean_1;
  }

  var meanExports = requireMean();
  var mean = /*@__PURE__*/getDefaultExportFromCjs(meanExports);

  var _baseExtremum;
  var hasRequired_baseExtremum;

  function require_baseExtremum () {
  	if (hasRequired_baseExtremum) return _baseExtremum;
  	hasRequired_baseExtremum = 1;
  	var isSymbol = requireIsSymbol();

  	/**
  	 * The base implementation of methods like `_.max` and `_.min` which accepts a
  	 * `comparator` to determine the extremum value.
  	 *
  	 * @private
  	 * @param {Array} array The array to iterate over.
  	 * @param {Function} iteratee The iteratee invoked per iteration.
  	 * @param {Function} comparator The comparator used to compare values.
  	 * @returns {*} Returns the extremum value.
  	 */
  	function baseExtremum(array, iteratee, comparator) {
  	  var index = -1,
  	      length = array.length;

  	  while (++index < length) {
  	    var value = array[index],
  	        current = iteratee(value);

  	    if (current != null && (computed === undefined
  	          ? (current === current && !isSymbol(current))
  	          : comparator(current, computed)
  	        )) {
  	      var computed = current,
  	          result = value;
  	    }
  	  }
  	  return result;
  	}

  	_baseExtremum = baseExtremum;
  	return _baseExtremum;
  }

  /**
   * The base implementation of `_.gt` which doesn't coerce arguments.
   *
   * @private
   * @param {*} value The value to compare.
   * @param {*} other The other value to compare.
   * @returns {boolean} Returns `true` if `value` is greater than `other`,
   *  else `false`.
   */

  var _baseGt;
  var hasRequired_baseGt;

  function require_baseGt () {
  	if (hasRequired_baseGt) return _baseGt;
  	hasRequired_baseGt = 1;
  	function baseGt(value, other) {
  	  return value > other;
  	}

  	_baseGt = baseGt;
  	return _baseGt;
  }

  var max_1;
  var hasRequiredMax;

  function requireMax () {
  	if (hasRequiredMax) return max_1;
  	hasRequiredMax = 1;
  	var baseExtremum = require_baseExtremum(),
  	    baseGt = require_baseGt(),
  	    identity = requireIdentity();

  	/**
  	 * Computes the maximum value of `array`. If `array` is empty or falsey,
  	 * `undefined` is returned.
  	 *
  	 * @static
  	 * @since 0.1.0
  	 * @memberOf _
  	 * @category Math
  	 * @param {Array} array The array to iterate over.
  	 * @returns {*} Returns the maximum value.
  	 * @example
  	 *
  	 * _.max([4, 2, 8, 6]);
  	 * // => 8
  	 *
  	 * _.max([]);
  	 * // => undefined
  	 */
  	function max(array) {
  	  return (array && array.length)
  	    ? baseExtremum(array, identity, baseGt)
  	    : undefined;
  	}

  	max_1 = max;
  	return max_1;
  }

  var maxExports = requireMax();
  var max$2 = /*@__PURE__*/getDefaultExportFromCjs(maxExports);

  /**
   * The base implementation of `_.lt` which doesn't coerce arguments.
   *
   * @private
   * @param {*} value The value to compare.
   * @param {*} other The other value to compare.
   * @returns {boolean} Returns `true` if `value` is less than `other`,
   *  else `false`.
   */

  var _baseLt;
  var hasRequired_baseLt;

  function require_baseLt () {
  	if (hasRequired_baseLt) return _baseLt;
  	hasRequired_baseLt = 1;
  	function baseLt(value, other) {
  	  return value < other;
  	}

  	_baseLt = baseLt;
  	return _baseLt;
  }

  var min_1;
  var hasRequiredMin;

  function requireMin () {
  	if (hasRequiredMin) return min_1;
  	hasRequiredMin = 1;
  	var baseExtremum = require_baseExtremum(),
  	    baseLt = require_baseLt(),
  	    identity = requireIdentity();

  	/**
  	 * Computes the minimum value of `array`. If `array` is empty or falsey,
  	 * `undefined` is returned.
  	 *
  	 * @static
  	 * @since 0.1.0
  	 * @memberOf _
  	 * @category Math
  	 * @param {Array} array The array to iterate over.
  	 * @returns {*} Returns the minimum value.
  	 * @example
  	 *
  	 * _.min([4, 2, 8, 6]);
  	 * // => 2
  	 *
  	 * _.min([]);
  	 * // => undefined
  	 */
  	function min(array) {
  	  return (array && array.length)
  	    ? baseExtremum(array, identity, baseLt)
  	    : undefined;
  	}

  	min_1 = min;
  	return min_1;
  }

  var minExports = requireMin();
  var min$1 = /*@__PURE__*/getDefaultExportFromCjs(minExports);

  var sum_1;
  var hasRequiredSum;

  function requireSum () {
  	if (hasRequiredSum) return sum_1;
  	hasRequiredSum = 1;
  	var baseSum = require_baseSum(),
  	    identity = requireIdentity();

  	/**
  	 * Computes the sum of the values in `array`.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 3.4.0
  	 * @category Math
  	 * @param {Array} array The array to iterate over.
  	 * @returns {number} Returns the sum.
  	 * @example
  	 *
  	 * _.sum([4, 2, 8, 6]);
  	 * // => 20
  	 */
  	function sum(array) {
  	  return (array && array.length)
  	    ? baseSum(array, identity)
  	    : 0;
  	}

  	sum_1 = sum;
  	return sum_1;
  }

  var sumExports = requireSum();
  var sum$1 = /*@__PURE__*/getDefaultExportFromCjs(sumExports);

  var isFunctionExports = requireIsFunction();
  var isFunction = /*@__PURE__*/getDefaultExportFromCjs(isFunctionExports);

  /** Used to stand-in for `undefined` hash values. */

  var _setCacheAdd;
  var hasRequired_setCacheAdd;

  function require_setCacheAdd () {
  	if (hasRequired_setCacheAdd) return _setCacheAdd;
  	hasRequired_setCacheAdd = 1;
  	var HASH_UNDEFINED = '__lodash_hash_undefined__';

  	/**
  	 * Adds `value` to the array cache.
  	 *
  	 * @private
  	 * @name add
  	 * @memberOf SetCache
  	 * @alias push
  	 * @param {*} value The value to cache.
  	 * @returns {Object} Returns the cache instance.
  	 */
  	function setCacheAdd(value) {
  	  this.__data__.set(value, HASH_UNDEFINED);
  	  return this;
  	}

  	_setCacheAdd = setCacheAdd;
  	return _setCacheAdd;
  }

  /**
   * Checks if `value` is in the array cache.
   *
   * @private
   * @name has
   * @memberOf SetCache
   * @param {*} value The value to search for.
   * @returns {boolean} Returns `true` if `value` is found, else `false`.
   */

  var _setCacheHas;
  var hasRequired_setCacheHas;

  function require_setCacheHas () {
  	if (hasRequired_setCacheHas) return _setCacheHas;
  	hasRequired_setCacheHas = 1;
  	function setCacheHas(value) {
  	  return this.__data__.has(value);
  	}

  	_setCacheHas = setCacheHas;
  	return _setCacheHas;
  }

  var _SetCache;
  var hasRequired_SetCache;

  function require_SetCache () {
  	if (hasRequired_SetCache) return _SetCache;
  	hasRequired_SetCache = 1;
  	var MapCache = require_MapCache(),
  	    setCacheAdd = require_setCacheAdd(),
  	    setCacheHas = require_setCacheHas();

  	/**
  	 *
  	 * Creates an array cache object to store unique values.
  	 *
  	 * @private
  	 * @constructor
  	 * @param {Array} [values] The values to cache.
  	 */
  	function SetCache(values) {
  	  var index = -1,
  	      length = values == null ? 0 : values.length;

  	  this.__data__ = new MapCache;
  	  while (++index < length) {
  	    this.add(values[index]);
  	  }
  	}

  	// Add methods to `SetCache`.
  	SetCache.prototype.add = SetCache.prototype.push = setCacheAdd;
  	SetCache.prototype.has = setCacheHas;

  	_SetCache = SetCache;
  	return _SetCache;
  }

  /**
   * The base implementation of `_.findIndex` and `_.findLastIndex` without
   * support for iteratee shorthands.
   *
   * @private
   * @param {Array} array The array to inspect.
   * @param {Function} predicate The function invoked per iteration.
   * @param {number} fromIndex The index to search from.
   * @param {boolean} [fromRight] Specify iterating from right to left.
   * @returns {number} Returns the index of the matched value, else `-1`.
   */

  var _baseFindIndex;
  var hasRequired_baseFindIndex;

  function require_baseFindIndex () {
  	if (hasRequired_baseFindIndex) return _baseFindIndex;
  	hasRequired_baseFindIndex = 1;
  	function baseFindIndex(array, predicate, fromIndex, fromRight) {
  	  var length = array.length,
  	      index = fromIndex + (fromRight ? 1 : -1);

  	  while ((fromRight ? index-- : ++index < length)) {
  	    if (predicate(array[index], index, array)) {
  	      return index;
  	    }
  	  }
  	  return -1;
  	}

  	_baseFindIndex = baseFindIndex;
  	return _baseFindIndex;
  }

  /**
   * The base implementation of `_.isNaN` without support for number objects.
   *
   * @private
   * @param {*} value The value to check.
   * @returns {boolean} Returns `true` if `value` is `NaN`, else `false`.
   */

  var _baseIsNaN;
  var hasRequired_baseIsNaN;

  function require_baseIsNaN () {
  	if (hasRequired_baseIsNaN) return _baseIsNaN;
  	hasRequired_baseIsNaN = 1;
  	function baseIsNaN(value) {
  	  return value !== value;
  	}

  	_baseIsNaN = baseIsNaN;
  	return _baseIsNaN;
  }

  /**
   * A specialized version of `_.indexOf` which performs strict equality
   * comparisons of values, i.e. `===`.
   *
   * @private
   * @param {Array} array The array to inspect.
   * @param {*} value The value to search for.
   * @param {number} fromIndex The index to search from.
   * @returns {number} Returns the index of the matched value, else `-1`.
   */

  var _strictIndexOf;
  var hasRequired_strictIndexOf;

  function require_strictIndexOf () {
  	if (hasRequired_strictIndexOf) return _strictIndexOf;
  	hasRequired_strictIndexOf = 1;
  	function strictIndexOf(array, value, fromIndex) {
  	  var index = fromIndex - 1,
  	      length = array.length;

  	  while (++index < length) {
  	    if (array[index] === value) {
  	      return index;
  	    }
  	  }
  	  return -1;
  	}

  	_strictIndexOf = strictIndexOf;
  	return _strictIndexOf;
  }

  var _baseIndexOf;
  var hasRequired_baseIndexOf;

  function require_baseIndexOf () {
  	if (hasRequired_baseIndexOf) return _baseIndexOf;
  	hasRequired_baseIndexOf = 1;
  	var baseFindIndex = require_baseFindIndex(),
  	    baseIsNaN = require_baseIsNaN(),
  	    strictIndexOf = require_strictIndexOf();

  	/**
  	 * The base implementation of `_.indexOf` without `fromIndex` bounds checks.
  	 *
  	 * @private
  	 * @param {Array} array The array to inspect.
  	 * @param {*} value The value to search for.
  	 * @param {number} fromIndex The index to search from.
  	 * @returns {number} Returns the index of the matched value, else `-1`.
  	 */
  	function baseIndexOf(array, value, fromIndex) {
  	  return value === value
  	    ? strictIndexOf(array, value, fromIndex)
  	    : baseFindIndex(array, baseIsNaN, fromIndex);
  	}

  	_baseIndexOf = baseIndexOf;
  	return _baseIndexOf;
  }

  var _arrayIncludes;
  var hasRequired_arrayIncludes;

  function require_arrayIncludes () {
  	if (hasRequired_arrayIncludes) return _arrayIncludes;
  	hasRequired_arrayIncludes = 1;
  	var baseIndexOf = require_baseIndexOf();

  	/**
  	 * A specialized version of `_.includes` for arrays without support for
  	 * specifying an index to search from.
  	 *
  	 * @private
  	 * @param {Array} [array] The array to inspect.
  	 * @param {*} target The value to search for.
  	 * @returns {boolean} Returns `true` if `target` is found, else `false`.
  	 */
  	function arrayIncludes(array, value) {
  	  var length = array == null ? 0 : array.length;
  	  return !!length && baseIndexOf(array, value, 0) > -1;
  	}

  	_arrayIncludes = arrayIncludes;
  	return _arrayIncludes;
  }

  /**
   * This function is like `arrayIncludes` except that it accepts a comparator.
   *
   * @private
   * @param {Array} [array] The array to inspect.
   * @param {*} target The value to search for.
   * @param {Function} comparator The comparator invoked per element.
   * @returns {boolean} Returns `true` if `target` is found, else `false`.
   */

  var _arrayIncludesWith;
  var hasRequired_arrayIncludesWith;

  function require_arrayIncludesWith () {
  	if (hasRequired_arrayIncludesWith) return _arrayIncludesWith;
  	hasRequired_arrayIncludesWith = 1;
  	function arrayIncludesWith(array, value, comparator) {
  	  var index = -1,
  	      length = array == null ? 0 : array.length;

  	  while (++index < length) {
  	    if (comparator(value, array[index])) {
  	      return true;
  	    }
  	  }
  	  return false;
  	}

  	_arrayIncludesWith = arrayIncludesWith;
  	return _arrayIncludesWith;
  }

  /**
   * Checks if a `cache` value for `key` exists.
   *
   * @private
   * @param {Object} cache The cache to query.
   * @param {string} key The key of the entry to check.
   * @returns {boolean} Returns `true` if an entry for `key` exists, else `false`.
   */

  var _cacheHas;
  var hasRequired_cacheHas;

  function require_cacheHas () {
  	if (hasRequired_cacheHas) return _cacheHas;
  	hasRequired_cacheHas = 1;
  	function cacheHas(cache, key) {
  	  return cache.has(key);
  	}

  	_cacheHas = cacheHas;
  	return _cacheHas;
  }

  var _Set;
  var hasRequired_Set;

  function require_Set () {
  	if (hasRequired_Set) return _Set;
  	hasRequired_Set = 1;
  	var getNative = require_getNative(),
  	    root = require_root();

  	/* Built-in method references that are verified to be native. */
  	var Set = getNative(root, 'Set');

  	_Set = Set;
  	return _Set;
  }

  /**
   * This method returns `undefined`.
   *
   * @static
   * @memberOf _
   * @since 2.3.0
   * @category Util
   * @example
   *
   * _.times(2, _.noop);
   * // => [undefined, undefined]
   */

  var noop_1;
  var hasRequiredNoop;

  function requireNoop () {
  	if (hasRequiredNoop) return noop_1;
  	hasRequiredNoop = 1;
  	function noop() {
  	  // No operation performed.
  	}

  	noop_1 = noop;
  	return noop_1;
  }

  /**
   * Converts `set` to an array of its values.
   *
   * @private
   * @param {Object} set The set to convert.
   * @returns {Array} Returns the values.
   */

  var _setToArray;
  var hasRequired_setToArray;

  function require_setToArray () {
  	if (hasRequired_setToArray) return _setToArray;
  	hasRequired_setToArray = 1;
  	function setToArray(set) {
  	  var index = -1,
  	      result = Array(set.size);

  	  set.forEach(function(value) {
  	    result[++index] = value;
  	  });
  	  return result;
  	}

  	_setToArray = setToArray;
  	return _setToArray;
  }

  var _createSet;
  var hasRequired_createSet;

  function require_createSet () {
  	if (hasRequired_createSet) return _createSet;
  	hasRequired_createSet = 1;
  	var Set = require_Set(),
  	    noop = requireNoop(),
  	    setToArray = require_setToArray();

  	/** Used as references for various `Number` constants. */
  	var INFINITY = 1 / 0;

  	/**
  	 * Creates a set object of `values`.
  	 *
  	 * @private
  	 * @param {Array} values The values to add to the set.
  	 * @returns {Object} Returns the new set.
  	 */
  	var createSet = !(Set && (1 / setToArray(new Set([,-0]))[1]) == INFINITY) ? noop : function(values) {
  	  return new Set(values);
  	};

  	_createSet = createSet;
  	return _createSet;
  }

  var _baseUniq;
  var hasRequired_baseUniq;

  function require_baseUniq () {
  	if (hasRequired_baseUniq) return _baseUniq;
  	hasRequired_baseUniq = 1;
  	var SetCache = require_SetCache(),
  	    arrayIncludes = require_arrayIncludes(),
  	    arrayIncludesWith = require_arrayIncludesWith(),
  	    cacheHas = require_cacheHas(),
  	    createSet = require_createSet(),
  	    setToArray = require_setToArray();

  	/** Used as the size to enable large array optimizations. */
  	var LARGE_ARRAY_SIZE = 200;

  	/**
  	 * The base implementation of `_.uniqBy` without support for iteratee shorthands.
  	 *
  	 * @private
  	 * @param {Array} array The array to inspect.
  	 * @param {Function} [iteratee] The iteratee invoked per element.
  	 * @param {Function} [comparator] The comparator invoked per element.
  	 * @returns {Array} Returns the new duplicate free array.
  	 */
  	function baseUniq(array, iteratee, comparator) {
  	  var index = -1,
  	      includes = arrayIncludes,
  	      length = array.length,
  	      isCommon = true,
  	      result = [],
  	      seen = result;

  	  if (comparator) {
  	    isCommon = false;
  	    includes = arrayIncludesWith;
  	  }
  	  else if (length >= LARGE_ARRAY_SIZE) {
  	    var set = iteratee ? null : createSet(array);
  	    if (set) {
  	      return setToArray(set);
  	    }
  	    isCommon = false;
  	    includes = cacheHas;
  	    seen = new SetCache;
  	  }
  	  else {
  	    seen = iteratee ? [] : result;
  	  }
  	  outer:
  	  while (++index < length) {
  	    var value = array[index],
  	        computed = iteratee ? iteratee(value) : value;

  	    value = (comparator || value !== 0) ? value : 0;
  	    if (isCommon && computed === computed) {
  	      var seenIndex = seen.length;
  	      while (seenIndex--) {
  	        if (seen[seenIndex] === computed) {
  	          continue outer;
  	        }
  	      }
  	      if (iteratee) {
  	        seen.push(computed);
  	      }
  	      result.push(value);
  	    }
  	    else if (!includes(seen, computed, comparator)) {
  	      if (seen !== result) {
  	        seen.push(computed);
  	      }
  	      result.push(value);
  	    }
  	  }
  	  return result;
  	}

  	_baseUniq = baseUniq;
  	return _baseUniq;
  }

  var uniq_1;
  var hasRequiredUniq;

  function requireUniq () {
  	if (hasRequiredUniq) return uniq_1;
  	hasRequiredUniq = 1;
  	var baseUniq = require_baseUniq();

  	/**
  	 * Creates a duplicate-free version of an array, using
  	 * [`SameValueZero`](http://ecma-international.org/ecma-262/7.0/#sec-samevaluezero)
  	 * for equality comparisons, in which only the first occurrence of each element
  	 * is kept. The order of result values is determined by the order they occur
  	 * in the array.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 0.1.0
  	 * @category Array
  	 * @param {Array} array The array to inspect.
  	 * @returns {Array} Returns the new duplicate free array.
  	 * @example
  	 *
  	 * _.uniq([2, 1, 2]);
  	 * // => [2, 1]
  	 */
  	function uniq(array) {
  	  return (array && array.length) ? baseUniq(array) : [];
  	}

  	uniq_1 = uniq;
  	return uniq_1;
  }

  var uniqExports = requireUniq();
  var uniq = /*@__PURE__*/getDefaultExportFromCjs(uniqExports);

  /* Built-in method references for those with the same name as other `lodash` methods. */

  var _baseRange;
  var hasRequired_baseRange;

  function require_baseRange () {
  	if (hasRequired_baseRange) return _baseRange;
  	hasRequired_baseRange = 1;
  	var nativeCeil = Math.ceil,
  	    nativeMax = Math.max;

  	/**
  	 * The base implementation of `_.range` and `_.rangeRight` which doesn't
  	 * coerce arguments.
  	 *
  	 * @private
  	 * @param {number} start The start of the range.
  	 * @param {number} end The end of the range.
  	 * @param {number} step The value to increment or decrement by.
  	 * @param {boolean} [fromRight] Specify iterating from right to left.
  	 * @returns {Array} Returns the range of numbers.
  	 */
  	function baseRange(start, end, step, fromRight) {
  	  var index = -1,
  	      length = nativeMax(nativeCeil((end - start) / (step || 1)), 0),
  	      result = Array(length);

  	  while (length--) {
  	    result[fromRight ? length : ++index] = start;
  	    start += step;
  	  }
  	  return result;
  	}

  	_baseRange = baseRange;
  	return _baseRange;
  }

  /** Used as references for various `Number` constants. */

  var isLength_1;
  var hasRequiredIsLength;

  function requireIsLength () {
  	if (hasRequiredIsLength) return isLength_1;
  	hasRequiredIsLength = 1;
  	var MAX_SAFE_INTEGER = 9007199254740991;

  	/**
  	 * Checks if `value` is a valid array-like length.
  	 *
  	 * **Note:** This method is loosely based on
  	 * [`ToLength`](http://ecma-international.org/ecma-262/7.0/#sec-tolength).
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 4.0.0
  	 * @category Lang
  	 * @param {*} value The value to check.
  	 * @returns {boolean} Returns `true` if `value` is a valid length, else `false`.
  	 * @example
  	 *
  	 * _.isLength(3);
  	 * // => true
  	 *
  	 * _.isLength(Number.MIN_VALUE);
  	 * // => false
  	 *
  	 * _.isLength(Infinity);
  	 * // => false
  	 *
  	 * _.isLength('3');
  	 * // => false
  	 */
  	function isLength(value) {
  	  return typeof value == 'number' &&
  	    value > -1 && value % 1 == 0 && value <= MAX_SAFE_INTEGER;
  	}

  	isLength_1 = isLength;
  	return isLength_1;
  }

  var isArrayLike_1;
  var hasRequiredIsArrayLike;

  function requireIsArrayLike () {
  	if (hasRequiredIsArrayLike) return isArrayLike_1;
  	hasRequiredIsArrayLike = 1;
  	var isFunction = requireIsFunction(),
  	    isLength = requireIsLength();

  	/**
  	 * Checks if `value` is array-like. A value is considered array-like if it's
  	 * not a function and has a `value.length` that's an integer greater than or
  	 * equal to `0` and less than or equal to `Number.MAX_SAFE_INTEGER`.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 4.0.0
  	 * @category Lang
  	 * @param {*} value The value to check.
  	 * @returns {boolean} Returns `true` if `value` is array-like, else `false`.
  	 * @example
  	 *
  	 * _.isArrayLike([1, 2, 3]);
  	 * // => true
  	 *
  	 * _.isArrayLike(document.body.children);
  	 * // => true
  	 *
  	 * _.isArrayLike('abc');
  	 * // => true
  	 *
  	 * _.isArrayLike(_.noop);
  	 * // => false
  	 */
  	function isArrayLike(value) {
  	  return value != null && isLength(value.length) && !isFunction(value);
  	}

  	isArrayLike_1 = isArrayLike;
  	return isArrayLike_1;
  }

  /** Used as references for various `Number` constants. */

  var _isIndex;
  var hasRequired_isIndex;

  function require_isIndex () {
  	if (hasRequired_isIndex) return _isIndex;
  	hasRequired_isIndex = 1;
  	var MAX_SAFE_INTEGER = 9007199254740991;

  	/** Used to detect unsigned integer values. */
  	var reIsUint = /^(?:0|[1-9]\d*)$/;

  	/**
  	 * Checks if `value` is a valid array-like index.
  	 *
  	 * @private
  	 * @param {*} value The value to check.
  	 * @param {number} [length=MAX_SAFE_INTEGER] The upper bounds of a valid index.
  	 * @returns {boolean} Returns `true` if `value` is a valid index, else `false`.
  	 */
  	function isIndex(value, length) {
  	  var type = typeof value;
  	  length = length == null ? MAX_SAFE_INTEGER : length;

  	  return !!length &&
  	    (type == 'number' ||
  	      (type != 'symbol' && reIsUint.test(value))) &&
  	        (value > -1 && value % 1 == 0 && value < length);
  	}

  	_isIndex = isIndex;
  	return _isIndex;
  }

  var _isIterateeCall;
  var hasRequired_isIterateeCall;

  function require_isIterateeCall () {
  	if (hasRequired_isIterateeCall) return _isIterateeCall;
  	hasRequired_isIterateeCall = 1;
  	var eq = requireEq(),
  	    isArrayLike = requireIsArrayLike(),
  	    isIndex = require_isIndex(),
  	    isObject = requireIsObject();

  	/**
  	 * Checks if the given arguments are from an iteratee call.
  	 *
  	 * @private
  	 * @param {*} value The potential iteratee value argument.
  	 * @param {*} index The potential iteratee index or key argument.
  	 * @param {*} object The potential iteratee object argument.
  	 * @returns {boolean} Returns `true` if the arguments are from an iteratee call,
  	 *  else `false`.
  	 */
  	function isIterateeCall(value, index, object) {
  	  if (!isObject(object)) {
  	    return false;
  	  }
  	  var type = typeof index;
  	  if (type == 'number'
  	        ? (isArrayLike(object) && isIndex(index, object.length))
  	        : (type == 'string' && index in object)
  	      ) {
  	    return eq(object[index], value);
  	  }
  	  return false;
  	}

  	_isIterateeCall = isIterateeCall;
  	return _isIterateeCall;
  }

  /** Used to match a single whitespace character. */

  var _trimmedEndIndex;
  var hasRequired_trimmedEndIndex;

  function require_trimmedEndIndex () {
  	if (hasRequired_trimmedEndIndex) return _trimmedEndIndex;
  	hasRequired_trimmedEndIndex = 1;
  	var reWhitespace = /\s/;

  	/**
  	 * Used by `_.trim` and `_.trimEnd` to get the index of the last non-whitespace
  	 * character of `string`.
  	 *
  	 * @private
  	 * @param {string} string The string to inspect.
  	 * @returns {number} Returns the index of the last non-whitespace character.
  	 */
  	function trimmedEndIndex(string) {
  	  var index = string.length;

  	  while (index-- && reWhitespace.test(string.charAt(index))) {}
  	  return index;
  	}

  	_trimmedEndIndex = trimmedEndIndex;
  	return _trimmedEndIndex;
  }

  var _baseTrim;
  var hasRequired_baseTrim;

  function require_baseTrim () {
  	if (hasRequired_baseTrim) return _baseTrim;
  	hasRequired_baseTrim = 1;
  	var trimmedEndIndex = require_trimmedEndIndex();

  	/** Used to match leading whitespace. */
  	var reTrimStart = /^\s+/;

  	/**
  	 * The base implementation of `_.trim`.
  	 *
  	 * @private
  	 * @param {string} string The string to trim.
  	 * @returns {string} Returns the trimmed string.
  	 */
  	function baseTrim(string) {
  	  return string
  	    ? string.slice(0, trimmedEndIndex(string) + 1).replace(reTrimStart, '')
  	    : string;
  	}

  	_baseTrim = baseTrim;
  	return _baseTrim;
  }

  var toNumber_1;
  var hasRequiredToNumber;

  function requireToNumber () {
  	if (hasRequiredToNumber) return toNumber_1;
  	hasRequiredToNumber = 1;
  	var baseTrim = require_baseTrim(),
  	    isObject = requireIsObject(),
  	    isSymbol = requireIsSymbol();

  	/** Used as references for various `Number` constants. */
  	var NAN = 0 / 0;

  	/** Used to detect bad signed hexadecimal string values. */
  	var reIsBadHex = /^[-+]0x[0-9a-f]+$/i;

  	/** Used to detect binary string values. */
  	var reIsBinary = /^0b[01]+$/i;

  	/** Used to detect octal string values. */
  	var reIsOctal = /^0o[0-7]+$/i;

  	/** Built-in method references without a dependency on `root`. */
  	var freeParseInt = parseInt;

  	/**
  	 * Converts `value` to a number.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 4.0.0
  	 * @category Lang
  	 * @param {*} value The value to process.
  	 * @returns {number} Returns the number.
  	 * @example
  	 *
  	 * _.toNumber(3.2);
  	 * // => 3.2
  	 *
  	 * _.toNumber(Number.MIN_VALUE);
  	 * // => 5e-324
  	 *
  	 * _.toNumber(Infinity);
  	 * // => Infinity
  	 *
  	 * _.toNumber('3.2');
  	 * // => 3.2
  	 */
  	function toNumber(value) {
  	  if (typeof value == 'number') {
  	    return value;
  	  }
  	  if (isSymbol(value)) {
  	    return NAN;
  	  }
  	  if (isObject(value)) {
  	    var other = typeof value.valueOf == 'function' ? value.valueOf() : value;
  	    value = isObject(other) ? (other + '') : other;
  	  }
  	  if (typeof value != 'string') {
  	    return value === 0 ? value : +value;
  	  }
  	  value = baseTrim(value);
  	  var isBinary = reIsBinary.test(value);
  	  return (isBinary || reIsOctal.test(value))
  	    ? freeParseInt(value.slice(2), isBinary ? 2 : 8)
  	    : (reIsBadHex.test(value) ? NAN : +value);
  	}

  	toNumber_1 = toNumber;
  	return toNumber_1;
  }

  var toFinite_1;
  var hasRequiredToFinite;

  function requireToFinite () {
  	if (hasRequiredToFinite) return toFinite_1;
  	hasRequiredToFinite = 1;
  	var toNumber = requireToNumber();

  	/** Used as references for various `Number` constants. */
  	var INFINITY = 1 / 0,
  	    MAX_INTEGER = 1.7976931348623157e+308;

  	/**
  	 * Converts `value` to a finite number.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 4.12.0
  	 * @category Lang
  	 * @param {*} value The value to convert.
  	 * @returns {number} Returns the converted number.
  	 * @example
  	 *
  	 * _.toFinite(3.2);
  	 * // => 3.2
  	 *
  	 * _.toFinite(Number.MIN_VALUE);
  	 * // => 5e-324
  	 *
  	 * _.toFinite(Infinity);
  	 * // => 1.7976931348623157e+308
  	 *
  	 * _.toFinite('3.2');
  	 * // => 3.2
  	 */
  	function toFinite(value) {
  	  if (!value) {
  	    return value === 0 ? value : 0;
  	  }
  	  value = toNumber(value);
  	  if (value === INFINITY || value === -INFINITY) {
  	    var sign = (value < 0 ? -1 : 1);
  	    return sign * MAX_INTEGER;
  	  }
  	  return value === value ? value : 0;
  	}

  	toFinite_1 = toFinite;
  	return toFinite_1;
  }

  var _createRange;
  var hasRequired_createRange;

  function require_createRange () {
  	if (hasRequired_createRange) return _createRange;
  	hasRequired_createRange = 1;
  	var baseRange = require_baseRange(),
  	    isIterateeCall = require_isIterateeCall(),
  	    toFinite = requireToFinite();

  	/**
  	 * Creates a `_.range` or `_.rangeRight` function.
  	 *
  	 * @private
  	 * @param {boolean} [fromRight] Specify iterating from right to left.
  	 * @returns {Function} Returns the new range function.
  	 */
  	function createRange(fromRight) {
  	  return function(start, end, step) {
  	    if (step && typeof step != 'number' && isIterateeCall(start, end, step)) {
  	      end = step = undefined;
  	    }
  	    // Ensure the sign of `-0` is preserved.
  	    start = toFinite(start);
  	    if (end === undefined) {
  	      end = start;
  	      start = 0;
  	    } else {
  	      end = toFinite(end);
  	    }
  	    step = step === undefined ? (start < end ? 1 : -1) : toFinite(step);
  	    return baseRange(start, end, step, fromRight);
  	  };
  	}

  	_createRange = createRange;
  	return _createRange;
  }

  var range_1;
  var hasRequiredRange;

  function requireRange () {
  	if (hasRequiredRange) return range_1;
  	hasRequiredRange = 1;
  	var createRange = require_createRange();

  	/**
  	 * Creates an array of numbers (positive and/or negative) progressing from
  	 * `start` up to, but not including, `end`. A step of `-1` is used if a negative
  	 * `start` is specified without an `end` or `step`. If `end` is not specified,
  	 * it's set to `start` with `start` then set to `0`.
  	 *
  	 * **Note:** JavaScript follows the IEEE-754 standard for resolving
  	 * floating-point values which can produce unexpected results.
  	 *
  	 * @static
  	 * @since 0.1.0
  	 * @memberOf _
  	 * @category Util
  	 * @param {number} [start=0] The start of the range.
  	 * @param {number} end The end of the range.
  	 * @param {number} [step=1] The value to increment or decrement by.
  	 * @returns {Array} Returns the range of numbers.
  	 * @see _.inRange, _.rangeRight
  	 * @example
  	 *
  	 * _.range(4);
  	 * // => [0, 1, 2, 3]
  	 *
  	 * _.range(-4);
  	 * // => [0, -1, -2, -3]
  	 *
  	 * _.range(1, 5);
  	 * // => [1, 2, 3, 4]
  	 *
  	 * _.range(0, 20, 5);
  	 * // => [0, 5, 10, 15]
  	 *
  	 * _.range(0, -4, -1);
  	 * // => [0, -1, -2, -3]
  	 *
  	 * _.range(1, 4, 0);
  	 * // => [1, 1, 1]
  	 *
  	 * _.range(0);
  	 * // => []
  	 */
  	var range = createRange();

  	range_1 = range;
  	return range_1;
  }

  var rangeExports = requireRange();
  var range = /*@__PURE__*/getDefaultExportFromCjs(rangeExports);

  var _stackClear;
  var hasRequired_stackClear;

  function require_stackClear () {
  	if (hasRequired_stackClear) return _stackClear;
  	hasRequired_stackClear = 1;
  	var ListCache = require_ListCache();

  	/**
  	 * Removes all key-value entries from the stack.
  	 *
  	 * @private
  	 * @name clear
  	 * @memberOf Stack
  	 */
  	function stackClear() {
  	  this.__data__ = new ListCache;
  	  this.size = 0;
  	}

  	_stackClear = stackClear;
  	return _stackClear;
  }

  /**
   * Removes `key` and its value from the stack.
   *
   * @private
   * @name delete
   * @memberOf Stack
   * @param {string} key The key of the value to remove.
   * @returns {boolean} Returns `true` if the entry was removed, else `false`.
   */

  var _stackDelete;
  var hasRequired_stackDelete;

  function require_stackDelete () {
  	if (hasRequired_stackDelete) return _stackDelete;
  	hasRequired_stackDelete = 1;
  	function stackDelete(key) {
  	  var data = this.__data__,
  	      result = data['delete'](key);

  	  this.size = data.size;
  	  return result;
  	}

  	_stackDelete = stackDelete;
  	return _stackDelete;
  }

  /**
   * Gets the stack value for `key`.
   *
   * @private
   * @name get
   * @memberOf Stack
   * @param {string} key The key of the value to get.
   * @returns {*} Returns the entry value.
   */

  var _stackGet;
  var hasRequired_stackGet;

  function require_stackGet () {
  	if (hasRequired_stackGet) return _stackGet;
  	hasRequired_stackGet = 1;
  	function stackGet(key) {
  	  return this.__data__.get(key);
  	}

  	_stackGet = stackGet;
  	return _stackGet;
  }

  /**
   * Checks if a stack value for `key` exists.
   *
   * @private
   * @name has
   * @memberOf Stack
   * @param {string} key The key of the entry to check.
   * @returns {boolean} Returns `true` if an entry for `key` exists, else `false`.
   */

  var _stackHas;
  var hasRequired_stackHas;

  function require_stackHas () {
  	if (hasRequired_stackHas) return _stackHas;
  	hasRequired_stackHas = 1;
  	function stackHas(key) {
  	  return this.__data__.has(key);
  	}

  	_stackHas = stackHas;
  	return _stackHas;
  }

  var _stackSet;
  var hasRequired_stackSet;

  function require_stackSet () {
  	if (hasRequired_stackSet) return _stackSet;
  	hasRequired_stackSet = 1;
  	var ListCache = require_ListCache(),
  	    Map = require_Map(),
  	    MapCache = require_MapCache();

  	/** Used as the size to enable large array optimizations. */
  	var LARGE_ARRAY_SIZE = 200;

  	/**
  	 * Sets the stack `key` to `value`.
  	 *
  	 * @private
  	 * @name set
  	 * @memberOf Stack
  	 * @param {string} key The key of the value to set.
  	 * @param {*} value The value to set.
  	 * @returns {Object} Returns the stack cache instance.
  	 */
  	function stackSet(key, value) {
  	  var data = this.__data__;
  	  if (data instanceof ListCache) {
  	    var pairs = data.__data__;
  	    if (!Map || (pairs.length < LARGE_ARRAY_SIZE - 1)) {
  	      pairs.push([key, value]);
  	      this.size = ++data.size;
  	      return this;
  	    }
  	    data = this.__data__ = new MapCache(pairs);
  	  }
  	  data.set(key, value);
  	  this.size = data.size;
  	  return this;
  	}

  	_stackSet = stackSet;
  	return _stackSet;
  }

  var _Stack;
  var hasRequired_Stack;

  function require_Stack () {
  	if (hasRequired_Stack) return _Stack;
  	hasRequired_Stack = 1;
  	var ListCache = require_ListCache(),
  	    stackClear = require_stackClear(),
  	    stackDelete = require_stackDelete(),
  	    stackGet = require_stackGet(),
  	    stackHas = require_stackHas(),
  	    stackSet = require_stackSet();

  	/**
  	 * Creates a stack cache object to store key-value pairs.
  	 *
  	 * @private
  	 * @constructor
  	 * @param {Array} [entries] The key-value pairs to cache.
  	 */
  	function Stack(entries) {
  	  var data = this.__data__ = new ListCache(entries);
  	  this.size = data.size;
  	}

  	// Add methods to `Stack`.
  	Stack.prototype.clear = stackClear;
  	Stack.prototype['delete'] = stackDelete;
  	Stack.prototype.get = stackGet;
  	Stack.prototype.has = stackHas;
  	Stack.prototype.set = stackSet;

  	_Stack = Stack;
  	return _Stack;
  }

  /**
   * A specialized version of `_.some` for arrays without support for iteratee
   * shorthands.
   *
   * @private
   * @param {Array} [array] The array to iterate over.
   * @param {Function} predicate The function invoked per iteration.
   * @returns {boolean} Returns `true` if any element passes the predicate check,
   *  else `false`.
   */

  var _arraySome;
  var hasRequired_arraySome;

  function require_arraySome () {
  	if (hasRequired_arraySome) return _arraySome;
  	hasRequired_arraySome = 1;
  	function arraySome(array, predicate) {
  	  var index = -1,
  	      length = array == null ? 0 : array.length;

  	  while (++index < length) {
  	    if (predicate(array[index], index, array)) {
  	      return true;
  	    }
  	  }
  	  return false;
  	}

  	_arraySome = arraySome;
  	return _arraySome;
  }

  var _equalArrays;
  var hasRequired_equalArrays;

  function require_equalArrays () {
  	if (hasRequired_equalArrays) return _equalArrays;
  	hasRequired_equalArrays = 1;
  	var SetCache = require_SetCache(),
  	    arraySome = require_arraySome(),
  	    cacheHas = require_cacheHas();

  	/** Used to compose bitmasks for value comparisons. */
  	var COMPARE_PARTIAL_FLAG = 1,
  	    COMPARE_UNORDERED_FLAG = 2;

  	/**
  	 * A specialized version of `baseIsEqualDeep` for arrays with support for
  	 * partial deep comparisons.
  	 *
  	 * @private
  	 * @param {Array} array The array to compare.
  	 * @param {Array} other The other array to compare.
  	 * @param {number} bitmask The bitmask flags. See `baseIsEqual` for more details.
  	 * @param {Function} customizer The function to customize comparisons.
  	 * @param {Function} equalFunc The function to determine equivalents of values.
  	 * @param {Object} stack Tracks traversed `array` and `other` objects.
  	 * @returns {boolean} Returns `true` if the arrays are equivalent, else `false`.
  	 */
  	function equalArrays(array, other, bitmask, customizer, equalFunc, stack) {
  	  var isPartial = bitmask & COMPARE_PARTIAL_FLAG,
  	      arrLength = array.length,
  	      othLength = other.length;

  	  if (arrLength != othLength && !(isPartial && othLength > arrLength)) {
  	    return false;
  	  }
  	  // Check that cyclic values are equal.
  	  var arrStacked = stack.get(array);
  	  var othStacked = stack.get(other);
  	  if (arrStacked && othStacked) {
  	    return arrStacked == other && othStacked == array;
  	  }
  	  var index = -1,
  	      result = true,
  	      seen = (bitmask & COMPARE_UNORDERED_FLAG) ? new SetCache : undefined;

  	  stack.set(array, other);
  	  stack.set(other, array);

  	  // Ignore non-index properties.
  	  while (++index < arrLength) {
  	    var arrValue = array[index],
  	        othValue = other[index];

  	    if (customizer) {
  	      var compared = isPartial
  	        ? customizer(othValue, arrValue, index, other, array, stack)
  	        : customizer(arrValue, othValue, index, array, other, stack);
  	    }
  	    if (compared !== undefined) {
  	      if (compared) {
  	        continue;
  	      }
  	      result = false;
  	      break;
  	    }
  	    // Recursively compare arrays (susceptible to call stack limits).
  	    if (seen) {
  	      if (!arraySome(other, function(othValue, othIndex) {
  	            if (!cacheHas(seen, othIndex) &&
  	                (arrValue === othValue || equalFunc(arrValue, othValue, bitmask, customizer, stack))) {
  	              return seen.push(othIndex);
  	            }
  	          })) {
  	        result = false;
  	        break;
  	      }
  	    } else if (!(
  	          arrValue === othValue ||
  	            equalFunc(arrValue, othValue, bitmask, customizer, stack)
  	        )) {
  	      result = false;
  	      break;
  	    }
  	  }
  	  stack['delete'](array);
  	  stack['delete'](other);
  	  return result;
  	}

  	_equalArrays = equalArrays;
  	return _equalArrays;
  }

  var _Uint8Array;
  var hasRequired_Uint8Array;

  function require_Uint8Array () {
  	if (hasRequired_Uint8Array) return _Uint8Array;
  	hasRequired_Uint8Array = 1;
  	var root = require_root();

  	/** Built-in value references. */
  	var Uint8Array = root.Uint8Array;

  	_Uint8Array = Uint8Array;
  	return _Uint8Array;
  }

  /**
   * Converts `map` to its key-value pairs.
   *
   * @private
   * @param {Object} map The map to convert.
   * @returns {Array} Returns the key-value pairs.
   */

  var _mapToArray;
  var hasRequired_mapToArray;

  function require_mapToArray () {
  	if (hasRequired_mapToArray) return _mapToArray;
  	hasRequired_mapToArray = 1;
  	function mapToArray(map) {
  	  var index = -1,
  	      result = Array(map.size);

  	  map.forEach(function(value, key) {
  	    result[++index] = [key, value];
  	  });
  	  return result;
  	}

  	_mapToArray = mapToArray;
  	return _mapToArray;
  }

  var _equalByTag;
  var hasRequired_equalByTag;

  function require_equalByTag () {
  	if (hasRequired_equalByTag) return _equalByTag;
  	hasRequired_equalByTag = 1;
  	var Symbol = require_Symbol(),
  	    Uint8Array = require_Uint8Array(),
  	    eq = requireEq(),
  	    equalArrays = require_equalArrays(),
  	    mapToArray = require_mapToArray(),
  	    setToArray = require_setToArray();

  	/** Used to compose bitmasks for value comparisons. */
  	var COMPARE_PARTIAL_FLAG = 1,
  	    COMPARE_UNORDERED_FLAG = 2;

  	/** `Object#toString` result references. */
  	var boolTag = '[object Boolean]',
  	    dateTag = '[object Date]',
  	    errorTag = '[object Error]',
  	    mapTag = '[object Map]',
  	    numberTag = '[object Number]',
  	    regexpTag = '[object RegExp]',
  	    setTag = '[object Set]',
  	    stringTag = '[object String]',
  	    symbolTag = '[object Symbol]';

  	var arrayBufferTag = '[object ArrayBuffer]',
  	    dataViewTag = '[object DataView]';

  	/** Used to convert symbols to primitives and strings. */
  	var symbolProto = Symbol ? Symbol.prototype : undefined,
  	    symbolValueOf = symbolProto ? symbolProto.valueOf : undefined;

  	/**
  	 * A specialized version of `baseIsEqualDeep` for comparing objects of
  	 * the same `toStringTag`.
  	 *
  	 * **Note:** This function only supports comparing values with tags of
  	 * `Boolean`, `Date`, `Error`, `Number`, `RegExp`, or `String`.
  	 *
  	 * @private
  	 * @param {Object} object The object to compare.
  	 * @param {Object} other The other object to compare.
  	 * @param {string} tag The `toStringTag` of the objects to compare.
  	 * @param {number} bitmask The bitmask flags. See `baseIsEqual` for more details.
  	 * @param {Function} customizer The function to customize comparisons.
  	 * @param {Function} equalFunc The function to determine equivalents of values.
  	 * @param {Object} stack Tracks traversed `object` and `other` objects.
  	 * @returns {boolean} Returns `true` if the objects are equivalent, else `false`.
  	 */
  	function equalByTag(object, other, tag, bitmask, customizer, equalFunc, stack) {
  	  switch (tag) {
  	    case dataViewTag:
  	      if ((object.byteLength != other.byteLength) ||
  	          (object.byteOffset != other.byteOffset)) {
  	        return false;
  	      }
  	      object = object.buffer;
  	      other = other.buffer;

  	    case arrayBufferTag:
  	      if ((object.byteLength != other.byteLength) ||
  	          !equalFunc(new Uint8Array(object), new Uint8Array(other))) {
  	        return false;
  	      }
  	      return true;

  	    case boolTag:
  	    case dateTag:
  	    case numberTag:
  	      // Coerce booleans to `1` or `0` and dates to milliseconds.
  	      // Invalid dates are coerced to `NaN`.
  	      return eq(+object, +other);

  	    case errorTag:
  	      return object.name == other.name && object.message == other.message;

  	    case regexpTag:
  	    case stringTag:
  	      // Coerce regexes to strings and treat strings, primitives and objects,
  	      // as equal. See http://www.ecma-international.org/ecma-262/7.0/#sec-regexp.prototype.tostring
  	      // for more details.
  	      return object == (other + '');

  	    case mapTag:
  	      var convert = mapToArray;

  	    case setTag:
  	      var isPartial = bitmask & COMPARE_PARTIAL_FLAG;
  	      convert || (convert = setToArray);

  	      if (object.size != other.size && !isPartial) {
  	        return false;
  	      }
  	      // Assume cyclic values are equal.
  	      var stacked = stack.get(object);
  	      if (stacked) {
  	        return stacked == other;
  	      }
  	      bitmask |= COMPARE_UNORDERED_FLAG;

  	      // Recursively compare objects (susceptible to call stack limits).
  	      stack.set(object, other);
  	      var result = equalArrays(convert(object), convert(other), bitmask, customizer, equalFunc, stack);
  	      stack['delete'](object);
  	      return result;

  	    case symbolTag:
  	      if (symbolValueOf) {
  	        return symbolValueOf.call(object) == symbolValueOf.call(other);
  	      }
  	  }
  	  return false;
  	}

  	_equalByTag = equalByTag;
  	return _equalByTag;
  }

  /**
   * Appends the elements of `values` to `array`.
   *
   * @private
   * @param {Array} array The array to modify.
   * @param {Array} values The values to append.
   * @returns {Array} Returns `array`.
   */

  var _arrayPush;
  var hasRequired_arrayPush;

  function require_arrayPush () {
  	if (hasRequired_arrayPush) return _arrayPush;
  	hasRequired_arrayPush = 1;
  	function arrayPush(array, values) {
  	  var index = -1,
  	      length = values.length,
  	      offset = array.length;

  	  while (++index < length) {
  	    array[offset + index] = values[index];
  	  }
  	  return array;
  	}

  	_arrayPush = arrayPush;
  	return _arrayPush;
  }

  var _baseGetAllKeys;
  var hasRequired_baseGetAllKeys;

  function require_baseGetAllKeys () {
  	if (hasRequired_baseGetAllKeys) return _baseGetAllKeys;
  	hasRequired_baseGetAllKeys = 1;
  	var arrayPush = require_arrayPush(),
  	    isArray = requireIsArray();

  	/**
  	 * The base implementation of `getAllKeys` and `getAllKeysIn` which uses
  	 * `keysFunc` and `symbolsFunc` to get the enumerable property names and
  	 * symbols of `object`.
  	 *
  	 * @private
  	 * @param {Object} object The object to query.
  	 * @param {Function} keysFunc The function to get the keys of `object`.
  	 * @param {Function} symbolsFunc The function to get the symbols of `object`.
  	 * @returns {Array} Returns the array of property names and symbols.
  	 */
  	function baseGetAllKeys(object, keysFunc, symbolsFunc) {
  	  var result = keysFunc(object);
  	  return isArray(object) ? result : arrayPush(result, symbolsFunc(object));
  	}

  	_baseGetAllKeys = baseGetAllKeys;
  	return _baseGetAllKeys;
  }

  /**
   * A specialized version of `_.filter` for arrays without support for
   * iteratee shorthands.
   *
   * @private
   * @param {Array} [array] The array to iterate over.
   * @param {Function} predicate The function invoked per iteration.
   * @returns {Array} Returns the new filtered array.
   */

  var _arrayFilter;
  var hasRequired_arrayFilter;

  function require_arrayFilter () {
  	if (hasRequired_arrayFilter) return _arrayFilter;
  	hasRequired_arrayFilter = 1;
  	function arrayFilter(array, predicate) {
  	  var index = -1,
  	      length = array == null ? 0 : array.length,
  	      resIndex = 0,
  	      result = [];

  	  while (++index < length) {
  	    var value = array[index];
  	    if (predicate(value, index, array)) {
  	      result[resIndex++] = value;
  	    }
  	  }
  	  return result;
  	}

  	_arrayFilter = arrayFilter;
  	return _arrayFilter;
  }

  /**
   * This method returns a new empty array.
   *
   * @static
   * @memberOf _
   * @since 4.13.0
   * @category Util
   * @returns {Array} Returns the new empty array.
   * @example
   *
   * var arrays = _.times(2, _.stubArray);
   *
   * console.log(arrays);
   * // => [[], []]
   *
   * console.log(arrays[0] === arrays[1]);
   * // => false
   */

  var stubArray_1;
  var hasRequiredStubArray;

  function requireStubArray () {
  	if (hasRequiredStubArray) return stubArray_1;
  	hasRequiredStubArray = 1;
  	function stubArray() {
  	  return [];
  	}

  	stubArray_1 = stubArray;
  	return stubArray_1;
  }

  var _getSymbols;
  var hasRequired_getSymbols;

  function require_getSymbols () {
  	if (hasRequired_getSymbols) return _getSymbols;
  	hasRequired_getSymbols = 1;
  	var arrayFilter = require_arrayFilter(),
  	    stubArray = requireStubArray();

  	/** Used for built-in method references. */
  	var objectProto = Object.prototype;

  	/** Built-in value references. */
  	var propertyIsEnumerable = objectProto.propertyIsEnumerable;

  	/* Built-in method references for those with the same name as other `lodash` methods. */
  	var nativeGetSymbols = Object.getOwnPropertySymbols;

  	/**
  	 * Creates an array of the own enumerable symbols of `object`.
  	 *
  	 * @private
  	 * @param {Object} object The object to query.
  	 * @returns {Array} Returns the array of symbols.
  	 */
  	var getSymbols = !nativeGetSymbols ? stubArray : function(object) {
  	  if (object == null) {
  	    return [];
  	  }
  	  object = Object(object);
  	  return arrayFilter(nativeGetSymbols(object), function(symbol) {
  	    return propertyIsEnumerable.call(object, symbol);
  	  });
  	};

  	_getSymbols = getSymbols;
  	return _getSymbols;
  }

  /**
   * The base implementation of `_.times` without support for iteratee shorthands
   * or max array length checks.
   *
   * @private
   * @param {number} n The number of times to invoke `iteratee`.
   * @param {Function} iteratee The function invoked per iteration.
   * @returns {Array} Returns the array of results.
   */

  var _baseTimes;
  var hasRequired_baseTimes;

  function require_baseTimes () {
  	if (hasRequired_baseTimes) return _baseTimes;
  	hasRequired_baseTimes = 1;
  	function baseTimes(n, iteratee) {
  	  var index = -1,
  	      result = Array(n);

  	  while (++index < n) {
  	    result[index] = iteratee(index);
  	  }
  	  return result;
  	}

  	_baseTimes = baseTimes;
  	return _baseTimes;
  }

  var _baseIsArguments;
  var hasRequired_baseIsArguments;

  function require_baseIsArguments () {
  	if (hasRequired_baseIsArguments) return _baseIsArguments;
  	hasRequired_baseIsArguments = 1;
  	var baseGetTag = require_baseGetTag(),
  	    isObjectLike = requireIsObjectLike();

  	/** `Object#toString` result references. */
  	var argsTag = '[object Arguments]';

  	/**
  	 * The base implementation of `_.isArguments`.
  	 *
  	 * @private
  	 * @param {*} value The value to check.
  	 * @returns {boolean} Returns `true` if `value` is an `arguments` object,
  	 */
  	function baseIsArguments(value) {
  	  return isObjectLike(value) && baseGetTag(value) == argsTag;
  	}

  	_baseIsArguments = baseIsArguments;
  	return _baseIsArguments;
  }

  var isArguments_1;
  var hasRequiredIsArguments;

  function requireIsArguments () {
  	if (hasRequiredIsArguments) return isArguments_1;
  	hasRequiredIsArguments = 1;
  	var baseIsArguments = require_baseIsArguments(),
  	    isObjectLike = requireIsObjectLike();

  	/** Used for built-in method references. */
  	var objectProto = Object.prototype;

  	/** Used to check objects for own properties. */
  	var hasOwnProperty = objectProto.hasOwnProperty;

  	/** Built-in value references. */
  	var propertyIsEnumerable = objectProto.propertyIsEnumerable;

  	/**
  	 * Checks if `value` is likely an `arguments` object.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 0.1.0
  	 * @category Lang
  	 * @param {*} value The value to check.
  	 * @returns {boolean} Returns `true` if `value` is an `arguments` object,
  	 *  else `false`.
  	 * @example
  	 *
  	 * _.isArguments(function() { return arguments; }());
  	 * // => true
  	 *
  	 * _.isArguments([1, 2, 3]);
  	 * // => false
  	 */
  	var isArguments = baseIsArguments(function() { return arguments; }()) ? baseIsArguments : function(value) {
  	  return isObjectLike(value) && hasOwnProperty.call(value, 'callee') &&
  	    !propertyIsEnumerable.call(value, 'callee');
  	};

  	isArguments_1 = isArguments;
  	return isArguments_1;
  }

  var isBuffer = {exports: {}};

  /**
   * This method returns `false`.
   *
   * @static
   * @memberOf _
   * @since 4.13.0
   * @category Util
   * @returns {boolean} Returns `false`.
   * @example
   *
   * _.times(2, _.stubFalse);
   * // => [false, false]
   */

  var stubFalse_1;
  var hasRequiredStubFalse;

  function requireStubFalse () {
  	if (hasRequiredStubFalse) return stubFalse_1;
  	hasRequiredStubFalse = 1;
  	function stubFalse() {
  	  return false;
  	}

  	stubFalse_1 = stubFalse;
  	return stubFalse_1;
  }

  isBuffer.exports;

  var hasRequiredIsBuffer;

  function requireIsBuffer () {
  	if (hasRequiredIsBuffer) return isBuffer.exports;
  	hasRequiredIsBuffer = 1;
  	(function (module, exports) {
  		var root = require_root(),
  		    stubFalse = requireStubFalse();

  		/** Detect free variable `exports`. */
  		var freeExports = exports && !exports.nodeType && exports;

  		/** Detect free variable `module`. */
  		var freeModule = freeExports && 'object' == 'object' && module && !module.nodeType && module;

  		/** Detect the popular CommonJS extension `module.exports`. */
  		var moduleExports = freeModule && freeModule.exports === freeExports;

  		/** Built-in value references. */
  		var Buffer = moduleExports ? root.Buffer : undefined;

  		/* Built-in method references for those with the same name as other `lodash` methods. */
  		var nativeIsBuffer = Buffer ? Buffer.isBuffer : undefined;

  		/**
  		 * Checks if `value` is a buffer.
  		 *
  		 * @static
  		 * @memberOf _
  		 * @since 4.3.0
  		 * @category Lang
  		 * @param {*} value The value to check.
  		 * @returns {boolean} Returns `true` if `value` is a buffer, else `false`.
  		 * @example
  		 *
  		 * _.isBuffer(new Buffer(2));
  		 * // => true
  		 *
  		 * _.isBuffer(new Uint8Array(2));
  		 * // => false
  		 */
  		var isBuffer = nativeIsBuffer || stubFalse;

  		module.exports = isBuffer; 
  	} (isBuffer, isBuffer.exports));
  	return isBuffer.exports;
  }

  var _baseIsTypedArray;
  var hasRequired_baseIsTypedArray;

  function require_baseIsTypedArray () {
  	if (hasRequired_baseIsTypedArray) return _baseIsTypedArray;
  	hasRequired_baseIsTypedArray = 1;
  	var baseGetTag = require_baseGetTag(),
  	    isLength = requireIsLength(),
  	    isObjectLike = requireIsObjectLike();

  	/** `Object#toString` result references. */
  	var argsTag = '[object Arguments]',
  	    arrayTag = '[object Array]',
  	    boolTag = '[object Boolean]',
  	    dateTag = '[object Date]',
  	    errorTag = '[object Error]',
  	    funcTag = '[object Function]',
  	    mapTag = '[object Map]',
  	    numberTag = '[object Number]',
  	    objectTag = '[object Object]',
  	    regexpTag = '[object RegExp]',
  	    setTag = '[object Set]',
  	    stringTag = '[object String]',
  	    weakMapTag = '[object WeakMap]';

  	var arrayBufferTag = '[object ArrayBuffer]',
  	    dataViewTag = '[object DataView]',
  	    float32Tag = '[object Float32Array]',
  	    float64Tag = '[object Float64Array]',
  	    int8Tag = '[object Int8Array]',
  	    int16Tag = '[object Int16Array]',
  	    int32Tag = '[object Int32Array]',
  	    uint8Tag = '[object Uint8Array]',
  	    uint8ClampedTag = '[object Uint8ClampedArray]',
  	    uint16Tag = '[object Uint16Array]',
  	    uint32Tag = '[object Uint32Array]';

  	/** Used to identify `toStringTag` values of typed arrays. */
  	var typedArrayTags = {};
  	typedArrayTags[float32Tag] = typedArrayTags[float64Tag] =
  	typedArrayTags[int8Tag] = typedArrayTags[int16Tag] =
  	typedArrayTags[int32Tag] = typedArrayTags[uint8Tag] =
  	typedArrayTags[uint8ClampedTag] = typedArrayTags[uint16Tag] =
  	typedArrayTags[uint32Tag] = true;
  	typedArrayTags[argsTag] = typedArrayTags[arrayTag] =
  	typedArrayTags[arrayBufferTag] = typedArrayTags[boolTag] =
  	typedArrayTags[dataViewTag] = typedArrayTags[dateTag] =
  	typedArrayTags[errorTag] = typedArrayTags[funcTag] =
  	typedArrayTags[mapTag] = typedArrayTags[numberTag] =
  	typedArrayTags[objectTag] = typedArrayTags[regexpTag] =
  	typedArrayTags[setTag] = typedArrayTags[stringTag] =
  	typedArrayTags[weakMapTag] = false;

  	/**
  	 * The base implementation of `_.isTypedArray` without Node.js optimizations.
  	 *
  	 * @private
  	 * @param {*} value The value to check.
  	 * @returns {boolean} Returns `true` if `value` is a typed array, else `false`.
  	 */
  	function baseIsTypedArray(value) {
  	  return isObjectLike(value) &&
  	    isLength(value.length) && !!typedArrayTags[baseGetTag(value)];
  	}

  	_baseIsTypedArray = baseIsTypedArray;
  	return _baseIsTypedArray;
  }

  /**
   * The base implementation of `_.unary` without support for storing metadata.
   *
   * @private
   * @param {Function} func The function to cap arguments for.
   * @returns {Function} Returns the new capped function.
   */

  var _baseUnary;
  var hasRequired_baseUnary;

  function require_baseUnary () {
  	if (hasRequired_baseUnary) return _baseUnary;
  	hasRequired_baseUnary = 1;
  	function baseUnary(func) {
  	  return function(value) {
  	    return func(value);
  	  };
  	}

  	_baseUnary = baseUnary;
  	return _baseUnary;
  }

  var _nodeUtil = {exports: {}};

  _nodeUtil.exports;

  var hasRequired_nodeUtil;

  function require_nodeUtil () {
  	if (hasRequired_nodeUtil) return _nodeUtil.exports;
  	hasRequired_nodeUtil = 1;
  	(function (module, exports) {
  		var freeGlobal = require_freeGlobal();

  		/** Detect free variable `exports`. */
  		var freeExports = exports && !exports.nodeType && exports;

  		/** Detect free variable `module`. */
  		var freeModule = freeExports && 'object' == 'object' && module && !module.nodeType && module;

  		/** Detect the popular CommonJS extension `module.exports`. */
  		var moduleExports = freeModule && freeModule.exports === freeExports;

  		/** Detect free variable `process` from Node.js. */
  		var freeProcess = moduleExports && freeGlobal.process;

  		/** Used to access faster Node.js helpers. */
  		var nodeUtil = (function() {
  		  try {
  		    // Use `util.types` for Node.js 10+.
  		    var types = freeModule && freeModule.require && freeModule.require('util').types;

  		    if (types) {
  		      return types;
  		    }

  		    // Legacy `process.binding('util')` for Node.js < 10.
  		    return freeProcess && freeProcess.binding && freeProcess.binding('util');
  		  } catch (e) {}
  		}());

  		module.exports = nodeUtil; 
  	} (_nodeUtil, _nodeUtil.exports));
  	return _nodeUtil.exports;
  }

  var isTypedArray_1;
  var hasRequiredIsTypedArray;

  function requireIsTypedArray () {
  	if (hasRequiredIsTypedArray) return isTypedArray_1;
  	hasRequiredIsTypedArray = 1;
  	var baseIsTypedArray = require_baseIsTypedArray(),
  	    baseUnary = require_baseUnary(),
  	    nodeUtil = require_nodeUtil();

  	/* Node.js helper references. */
  	var nodeIsTypedArray = nodeUtil && nodeUtil.isTypedArray;

  	/**
  	 * Checks if `value` is classified as a typed array.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 3.0.0
  	 * @category Lang
  	 * @param {*} value The value to check.
  	 * @returns {boolean} Returns `true` if `value` is a typed array, else `false`.
  	 * @example
  	 *
  	 * _.isTypedArray(new Uint8Array);
  	 * // => true
  	 *
  	 * _.isTypedArray([]);
  	 * // => false
  	 */
  	var isTypedArray = nodeIsTypedArray ? baseUnary(nodeIsTypedArray) : baseIsTypedArray;

  	isTypedArray_1 = isTypedArray;
  	return isTypedArray_1;
  }

  var _arrayLikeKeys;
  var hasRequired_arrayLikeKeys;

  function require_arrayLikeKeys () {
  	if (hasRequired_arrayLikeKeys) return _arrayLikeKeys;
  	hasRequired_arrayLikeKeys = 1;
  	var baseTimes = require_baseTimes(),
  	    isArguments = requireIsArguments(),
  	    isArray = requireIsArray(),
  	    isBuffer = requireIsBuffer(),
  	    isIndex = require_isIndex(),
  	    isTypedArray = requireIsTypedArray();

  	/** Used for built-in method references. */
  	var objectProto = Object.prototype;

  	/** Used to check objects for own properties. */
  	var hasOwnProperty = objectProto.hasOwnProperty;

  	/**
  	 * Creates an array of the enumerable property names of the array-like `value`.
  	 *
  	 * @private
  	 * @param {*} value The value to query.
  	 * @param {boolean} inherited Specify returning inherited property names.
  	 * @returns {Array} Returns the array of property names.
  	 */
  	function arrayLikeKeys(value, inherited) {
  	  var isArr = isArray(value),
  	      isArg = !isArr && isArguments(value),
  	      isBuff = !isArr && !isArg && isBuffer(value),
  	      isType = !isArr && !isArg && !isBuff && isTypedArray(value),
  	      skipIndexes = isArr || isArg || isBuff || isType,
  	      result = skipIndexes ? baseTimes(value.length, String) : [],
  	      length = result.length;

  	  for (var key in value) {
  	    if ((inherited || hasOwnProperty.call(value, key)) &&
  	        !(skipIndexes && (
  	           // Safari 9 has enumerable `arguments.length` in strict mode.
  	           key == 'length' ||
  	           // Node.js 0.10 has enumerable non-index properties on buffers.
  	           (isBuff && (key == 'offset' || key == 'parent')) ||
  	           // PhantomJS 2 has enumerable non-index properties on typed arrays.
  	           (isType && (key == 'buffer' || key == 'byteLength' || key == 'byteOffset')) ||
  	           // Skip index properties.
  	           isIndex(key, length)
  	        ))) {
  	      result.push(key);
  	    }
  	  }
  	  return result;
  	}

  	_arrayLikeKeys = arrayLikeKeys;
  	return _arrayLikeKeys;
  }

  /** Used for built-in method references. */

  var _isPrototype;
  var hasRequired_isPrototype;

  function require_isPrototype () {
  	if (hasRequired_isPrototype) return _isPrototype;
  	hasRequired_isPrototype = 1;
  	var objectProto = Object.prototype;

  	/**
  	 * Checks if `value` is likely a prototype object.
  	 *
  	 * @private
  	 * @param {*} value The value to check.
  	 * @returns {boolean} Returns `true` if `value` is a prototype, else `false`.
  	 */
  	function isPrototype(value) {
  	  var Ctor = value && value.constructor,
  	      proto = (typeof Ctor == 'function' && Ctor.prototype) || objectProto;

  	  return value === proto;
  	}

  	_isPrototype = isPrototype;
  	return _isPrototype;
  }

  var _nativeKeys;
  var hasRequired_nativeKeys;

  function require_nativeKeys () {
  	if (hasRequired_nativeKeys) return _nativeKeys;
  	hasRequired_nativeKeys = 1;
  	var overArg = require_overArg();

  	/* Built-in method references for those with the same name as other `lodash` methods. */
  	var nativeKeys = overArg(Object.keys, Object);

  	_nativeKeys = nativeKeys;
  	return _nativeKeys;
  }

  var _baseKeys;
  var hasRequired_baseKeys;

  function require_baseKeys () {
  	if (hasRequired_baseKeys) return _baseKeys;
  	hasRequired_baseKeys = 1;
  	var isPrototype = require_isPrototype(),
  	    nativeKeys = require_nativeKeys();

  	/** Used for built-in method references. */
  	var objectProto = Object.prototype;

  	/** Used to check objects for own properties. */
  	var hasOwnProperty = objectProto.hasOwnProperty;

  	/**
  	 * The base implementation of `_.keys` which doesn't treat sparse arrays as dense.
  	 *
  	 * @private
  	 * @param {Object} object The object to query.
  	 * @returns {Array} Returns the array of property names.
  	 */
  	function baseKeys(object) {
  	  if (!isPrototype(object)) {
  	    return nativeKeys(object);
  	  }
  	  var result = [];
  	  for (var key in Object(object)) {
  	    if (hasOwnProperty.call(object, key) && key != 'constructor') {
  	      result.push(key);
  	    }
  	  }
  	  return result;
  	}

  	_baseKeys = baseKeys;
  	return _baseKeys;
  }

  var keys_1;
  var hasRequiredKeys;

  function requireKeys () {
  	if (hasRequiredKeys) return keys_1;
  	hasRequiredKeys = 1;
  	var arrayLikeKeys = require_arrayLikeKeys(),
  	    baseKeys = require_baseKeys(),
  	    isArrayLike = requireIsArrayLike();

  	/**
  	 * Creates an array of the own enumerable property names of `object`.
  	 *
  	 * **Note:** Non-object values are coerced to objects. See the
  	 * [ES spec](http://ecma-international.org/ecma-262/7.0/#sec-object.keys)
  	 * for more details.
  	 *
  	 * @static
  	 * @since 0.1.0
  	 * @memberOf _
  	 * @category Object
  	 * @param {Object} object The object to query.
  	 * @returns {Array} Returns the array of property names.
  	 * @example
  	 *
  	 * function Foo() {
  	 *   this.a = 1;
  	 *   this.b = 2;
  	 * }
  	 *
  	 * Foo.prototype.c = 3;
  	 *
  	 * _.keys(new Foo);
  	 * // => ['a', 'b'] (iteration order is not guaranteed)
  	 *
  	 * _.keys('hi');
  	 * // => ['0', '1']
  	 */
  	function keys(object) {
  	  return isArrayLike(object) ? arrayLikeKeys(object) : baseKeys(object);
  	}

  	keys_1 = keys;
  	return keys_1;
  }

  var _getAllKeys;
  var hasRequired_getAllKeys;

  function require_getAllKeys () {
  	if (hasRequired_getAllKeys) return _getAllKeys;
  	hasRequired_getAllKeys = 1;
  	var baseGetAllKeys = require_baseGetAllKeys(),
  	    getSymbols = require_getSymbols(),
  	    keys = requireKeys();

  	/**
  	 * Creates an array of own enumerable property names and symbols of `object`.
  	 *
  	 * @private
  	 * @param {Object} object The object to query.
  	 * @returns {Array} Returns the array of property names and symbols.
  	 */
  	function getAllKeys(object) {
  	  return baseGetAllKeys(object, keys, getSymbols);
  	}

  	_getAllKeys = getAllKeys;
  	return _getAllKeys;
  }

  var _equalObjects;
  var hasRequired_equalObjects;

  function require_equalObjects () {
  	if (hasRequired_equalObjects) return _equalObjects;
  	hasRequired_equalObjects = 1;
  	var getAllKeys = require_getAllKeys();

  	/** Used to compose bitmasks for value comparisons. */
  	var COMPARE_PARTIAL_FLAG = 1;

  	/** Used for built-in method references. */
  	var objectProto = Object.prototype;

  	/** Used to check objects for own properties. */
  	var hasOwnProperty = objectProto.hasOwnProperty;

  	/**
  	 * A specialized version of `baseIsEqualDeep` for objects with support for
  	 * partial deep comparisons.
  	 *
  	 * @private
  	 * @param {Object} object The object to compare.
  	 * @param {Object} other The other object to compare.
  	 * @param {number} bitmask The bitmask flags. See `baseIsEqual` for more details.
  	 * @param {Function} customizer The function to customize comparisons.
  	 * @param {Function} equalFunc The function to determine equivalents of values.
  	 * @param {Object} stack Tracks traversed `object` and `other` objects.
  	 * @returns {boolean} Returns `true` if the objects are equivalent, else `false`.
  	 */
  	function equalObjects(object, other, bitmask, customizer, equalFunc, stack) {
  	  var isPartial = bitmask & COMPARE_PARTIAL_FLAG,
  	      objProps = getAllKeys(object),
  	      objLength = objProps.length,
  	      othProps = getAllKeys(other),
  	      othLength = othProps.length;

  	  if (objLength != othLength && !isPartial) {
  	    return false;
  	  }
  	  var index = objLength;
  	  while (index--) {
  	    var key = objProps[index];
  	    if (!(isPartial ? key in other : hasOwnProperty.call(other, key))) {
  	      return false;
  	    }
  	  }
  	  // Check that cyclic values are equal.
  	  var objStacked = stack.get(object);
  	  var othStacked = stack.get(other);
  	  if (objStacked && othStacked) {
  	    return objStacked == other && othStacked == object;
  	  }
  	  var result = true;
  	  stack.set(object, other);
  	  stack.set(other, object);

  	  var skipCtor = isPartial;
  	  while (++index < objLength) {
  	    key = objProps[index];
  	    var objValue = object[key],
  	        othValue = other[key];

  	    if (customizer) {
  	      var compared = isPartial
  	        ? customizer(othValue, objValue, key, other, object, stack)
  	        : customizer(objValue, othValue, key, object, other, stack);
  	    }
  	    // Recursively compare objects (susceptible to call stack limits).
  	    if (!(compared === undefined
  	          ? (objValue === othValue || equalFunc(objValue, othValue, bitmask, customizer, stack))
  	          : compared
  	        )) {
  	      result = false;
  	      break;
  	    }
  	    skipCtor || (skipCtor = key == 'constructor');
  	  }
  	  if (result && !skipCtor) {
  	    var objCtor = object.constructor,
  	        othCtor = other.constructor;

  	    // Non `Object` object instances with different constructors are not equal.
  	    if (objCtor != othCtor &&
  	        ('constructor' in object && 'constructor' in other) &&
  	        !(typeof objCtor == 'function' && objCtor instanceof objCtor &&
  	          typeof othCtor == 'function' && othCtor instanceof othCtor)) {
  	      result = false;
  	    }
  	  }
  	  stack['delete'](object);
  	  stack['delete'](other);
  	  return result;
  	}

  	_equalObjects = equalObjects;
  	return _equalObjects;
  }

  var _DataView;
  var hasRequired_DataView;

  function require_DataView () {
  	if (hasRequired_DataView) return _DataView;
  	hasRequired_DataView = 1;
  	var getNative = require_getNative(),
  	    root = require_root();

  	/* Built-in method references that are verified to be native. */
  	var DataView = getNative(root, 'DataView');

  	_DataView = DataView;
  	return _DataView;
  }

  var _Promise;
  var hasRequired_Promise;

  function require_Promise () {
  	if (hasRequired_Promise) return _Promise;
  	hasRequired_Promise = 1;
  	var getNative = require_getNative(),
  	    root = require_root();

  	/* Built-in method references that are verified to be native. */
  	var Promise = getNative(root, 'Promise');

  	_Promise = Promise;
  	return _Promise;
  }

  var _WeakMap;
  var hasRequired_WeakMap;

  function require_WeakMap () {
  	if (hasRequired_WeakMap) return _WeakMap;
  	hasRequired_WeakMap = 1;
  	var getNative = require_getNative(),
  	    root = require_root();

  	/* Built-in method references that are verified to be native. */
  	var WeakMap = getNative(root, 'WeakMap');

  	_WeakMap = WeakMap;
  	return _WeakMap;
  }

  var _getTag;
  var hasRequired_getTag;

  function require_getTag () {
  	if (hasRequired_getTag) return _getTag;
  	hasRequired_getTag = 1;
  	var DataView = require_DataView(),
  	    Map = require_Map(),
  	    Promise = require_Promise(),
  	    Set = require_Set(),
  	    WeakMap = require_WeakMap(),
  	    baseGetTag = require_baseGetTag(),
  	    toSource = require_toSource();

  	/** `Object#toString` result references. */
  	var mapTag = '[object Map]',
  	    objectTag = '[object Object]',
  	    promiseTag = '[object Promise]',
  	    setTag = '[object Set]',
  	    weakMapTag = '[object WeakMap]';

  	var dataViewTag = '[object DataView]';

  	/** Used to detect maps, sets, and weakmaps. */
  	var dataViewCtorString = toSource(DataView),
  	    mapCtorString = toSource(Map),
  	    promiseCtorString = toSource(Promise),
  	    setCtorString = toSource(Set),
  	    weakMapCtorString = toSource(WeakMap);

  	/**
  	 * Gets the `toStringTag` of `value`.
  	 *
  	 * @private
  	 * @param {*} value The value to query.
  	 * @returns {string} Returns the `toStringTag`.
  	 */
  	var getTag = baseGetTag;

  	// Fallback for data views, maps, sets, and weak maps in IE 11 and promises in Node.js < 6.
  	if ((DataView && getTag(new DataView(new ArrayBuffer(1))) != dataViewTag) ||
  	    (Map && getTag(new Map) != mapTag) ||
  	    (Promise && getTag(Promise.resolve()) != promiseTag) ||
  	    (Set && getTag(new Set) != setTag) ||
  	    (WeakMap && getTag(new WeakMap) != weakMapTag)) {
  	  getTag = function(value) {
  	    var result = baseGetTag(value),
  	        Ctor = result == objectTag ? value.constructor : undefined,
  	        ctorString = Ctor ? toSource(Ctor) : '';

  	    if (ctorString) {
  	      switch (ctorString) {
  	        case dataViewCtorString: return dataViewTag;
  	        case mapCtorString: return mapTag;
  	        case promiseCtorString: return promiseTag;
  	        case setCtorString: return setTag;
  	        case weakMapCtorString: return weakMapTag;
  	      }
  	    }
  	    return result;
  	  };
  	}

  	_getTag = getTag;
  	return _getTag;
  }

  var _baseIsEqualDeep;
  var hasRequired_baseIsEqualDeep;

  function require_baseIsEqualDeep () {
  	if (hasRequired_baseIsEqualDeep) return _baseIsEqualDeep;
  	hasRequired_baseIsEqualDeep = 1;
  	var Stack = require_Stack(),
  	    equalArrays = require_equalArrays(),
  	    equalByTag = require_equalByTag(),
  	    equalObjects = require_equalObjects(),
  	    getTag = require_getTag(),
  	    isArray = requireIsArray(),
  	    isBuffer = requireIsBuffer(),
  	    isTypedArray = requireIsTypedArray();

  	/** Used to compose bitmasks for value comparisons. */
  	var COMPARE_PARTIAL_FLAG = 1;

  	/** `Object#toString` result references. */
  	var argsTag = '[object Arguments]',
  	    arrayTag = '[object Array]',
  	    objectTag = '[object Object]';

  	/** Used for built-in method references. */
  	var objectProto = Object.prototype;

  	/** Used to check objects for own properties. */
  	var hasOwnProperty = objectProto.hasOwnProperty;

  	/**
  	 * A specialized version of `baseIsEqual` for arrays and objects which performs
  	 * deep comparisons and tracks traversed objects enabling objects with circular
  	 * references to be compared.
  	 *
  	 * @private
  	 * @param {Object} object The object to compare.
  	 * @param {Object} other The other object to compare.
  	 * @param {number} bitmask The bitmask flags. See `baseIsEqual` for more details.
  	 * @param {Function} customizer The function to customize comparisons.
  	 * @param {Function} equalFunc The function to determine equivalents of values.
  	 * @param {Object} [stack] Tracks traversed `object` and `other` objects.
  	 * @returns {boolean} Returns `true` if the objects are equivalent, else `false`.
  	 */
  	function baseIsEqualDeep(object, other, bitmask, customizer, equalFunc, stack) {
  	  var objIsArr = isArray(object),
  	      othIsArr = isArray(other),
  	      objTag = objIsArr ? arrayTag : getTag(object),
  	      othTag = othIsArr ? arrayTag : getTag(other);

  	  objTag = objTag == argsTag ? objectTag : objTag;
  	  othTag = othTag == argsTag ? objectTag : othTag;

  	  var objIsObj = objTag == objectTag,
  	      othIsObj = othTag == objectTag,
  	      isSameTag = objTag == othTag;

  	  if (isSameTag && isBuffer(object)) {
  	    if (!isBuffer(other)) {
  	      return false;
  	    }
  	    objIsArr = true;
  	    objIsObj = false;
  	  }
  	  if (isSameTag && !objIsObj) {
  	    stack || (stack = new Stack);
  	    return (objIsArr || isTypedArray(object))
  	      ? equalArrays(object, other, bitmask, customizer, equalFunc, stack)
  	      : equalByTag(object, other, objTag, bitmask, customizer, equalFunc, stack);
  	  }
  	  if (!(bitmask & COMPARE_PARTIAL_FLAG)) {
  	    var objIsWrapped = objIsObj && hasOwnProperty.call(object, '__wrapped__'),
  	        othIsWrapped = othIsObj && hasOwnProperty.call(other, '__wrapped__');

  	    if (objIsWrapped || othIsWrapped) {
  	      var objUnwrapped = objIsWrapped ? object.value() : object,
  	          othUnwrapped = othIsWrapped ? other.value() : other;

  	      stack || (stack = new Stack);
  	      return equalFunc(objUnwrapped, othUnwrapped, bitmask, customizer, stack);
  	    }
  	  }
  	  if (!isSameTag) {
  	    return false;
  	  }
  	  stack || (stack = new Stack);
  	  return equalObjects(object, other, bitmask, customizer, equalFunc, stack);
  	}

  	_baseIsEqualDeep = baseIsEqualDeep;
  	return _baseIsEqualDeep;
  }

  var _baseIsEqual;
  var hasRequired_baseIsEqual;

  function require_baseIsEqual () {
  	if (hasRequired_baseIsEqual) return _baseIsEqual;
  	hasRequired_baseIsEqual = 1;
  	var baseIsEqualDeep = require_baseIsEqualDeep(),
  	    isObjectLike = requireIsObjectLike();

  	/**
  	 * The base implementation of `_.isEqual` which supports partial comparisons
  	 * and tracks traversed objects.
  	 *
  	 * @private
  	 * @param {*} value The value to compare.
  	 * @param {*} other The other value to compare.
  	 * @param {boolean} bitmask The bitmask flags.
  	 *  1 - Unordered comparison
  	 *  2 - Partial comparison
  	 * @param {Function} [customizer] The function to customize comparisons.
  	 * @param {Object} [stack] Tracks traversed `value` and `other` objects.
  	 * @returns {boolean} Returns `true` if the values are equivalent, else `false`.
  	 */
  	function baseIsEqual(value, other, bitmask, customizer, stack) {
  	  if (value === other) {
  	    return true;
  	  }
  	  if (value == null || other == null || (!isObjectLike(value) && !isObjectLike(other))) {
  	    return value !== value && other !== other;
  	  }
  	  return baseIsEqualDeep(value, other, bitmask, customizer, baseIsEqual, stack);
  	}

  	_baseIsEqual = baseIsEqual;
  	return _baseIsEqual;
  }

  var _baseIsMatch;
  var hasRequired_baseIsMatch;

  function require_baseIsMatch () {
  	if (hasRequired_baseIsMatch) return _baseIsMatch;
  	hasRequired_baseIsMatch = 1;
  	var Stack = require_Stack(),
  	    baseIsEqual = require_baseIsEqual();

  	/** Used to compose bitmasks for value comparisons. */
  	var COMPARE_PARTIAL_FLAG = 1,
  	    COMPARE_UNORDERED_FLAG = 2;

  	/**
  	 * The base implementation of `_.isMatch` without support for iteratee shorthands.
  	 *
  	 * @private
  	 * @param {Object} object The object to inspect.
  	 * @param {Object} source The object of property values to match.
  	 * @param {Array} matchData The property names, values, and compare flags to match.
  	 * @param {Function} [customizer] The function to customize comparisons.
  	 * @returns {boolean} Returns `true` if `object` is a match, else `false`.
  	 */
  	function baseIsMatch(object, source, matchData, customizer) {
  	  var index = matchData.length,
  	      length = index,
  	      noCustomizer = !customizer;

  	  if (object == null) {
  	    return !length;
  	  }
  	  object = Object(object);
  	  while (index--) {
  	    var data = matchData[index];
  	    if ((noCustomizer && data[2])
  	          ? data[1] !== object[data[0]]
  	          : !(data[0] in object)
  	        ) {
  	      return false;
  	    }
  	  }
  	  while (++index < length) {
  	    data = matchData[index];
  	    var key = data[0],
  	        objValue = object[key],
  	        srcValue = data[1];

  	    if (noCustomizer && data[2]) {
  	      if (objValue === undefined && !(key in object)) {
  	        return false;
  	      }
  	    } else {
  	      var stack = new Stack;
  	      if (customizer) {
  	        var result = customizer(objValue, srcValue, key, object, source, stack);
  	      }
  	      if (!(result === undefined
  	            ? baseIsEqual(srcValue, objValue, COMPARE_PARTIAL_FLAG | COMPARE_UNORDERED_FLAG, customizer, stack)
  	            : result
  	          )) {
  	        return false;
  	      }
  	    }
  	  }
  	  return true;
  	}

  	_baseIsMatch = baseIsMatch;
  	return _baseIsMatch;
  }

  var _isStrictComparable;
  var hasRequired_isStrictComparable;

  function require_isStrictComparable () {
  	if (hasRequired_isStrictComparable) return _isStrictComparable;
  	hasRequired_isStrictComparable = 1;
  	var isObject = requireIsObject();

  	/**
  	 * Checks if `value` is suitable for strict equality comparisons, i.e. `===`.
  	 *
  	 * @private
  	 * @param {*} value The value to check.
  	 * @returns {boolean} Returns `true` if `value` if suitable for strict
  	 *  equality comparisons, else `false`.
  	 */
  	function isStrictComparable(value) {
  	  return value === value && !isObject(value);
  	}

  	_isStrictComparable = isStrictComparable;
  	return _isStrictComparable;
  }

  var _getMatchData;
  var hasRequired_getMatchData;

  function require_getMatchData () {
  	if (hasRequired_getMatchData) return _getMatchData;
  	hasRequired_getMatchData = 1;
  	var isStrictComparable = require_isStrictComparable(),
  	    keys = requireKeys();

  	/**
  	 * Gets the property names, values, and compare flags of `object`.
  	 *
  	 * @private
  	 * @param {Object} object The object to query.
  	 * @returns {Array} Returns the match data of `object`.
  	 */
  	function getMatchData(object) {
  	  var result = keys(object),
  	      length = result.length;

  	  while (length--) {
  	    var key = result[length],
  	        value = object[key];

  	    result[length] = [key, value, isStrictComparable(value)];
  	  }
  	  return result;
  	}

  	_getMatchData = getMatchData;
  	return _getMatchData;
  }

  /**
   * A specialized version of `matchesProperty` for source values suitable
   * for strict equality comparisons, i.e. `===`.
   *
   * @private
   * @param {string} key The key of the property to get.
   * @param {*} srcValue The value to match.
   * @returns {Function} Returns the new spec function.
   */

  var _matchesStrictComparable;
  var hasRequired_matchesStrictComparable;

  function require_matchesStrictComparable () {
  	if (hasRequired_matchesStrictComparable) return _matchesStrictComparable;
  	hasRequired_matchesStrictComparable = 1;
  	function matchesStrictComparable(key, srcValue) {
  	  return function(object) {
  	    if (object == null) {
  	      return false;
  	    }
  	    return object[key] === srcValue &&
  	      (srcValue !== undefined || (key in Object(object)));
  	  };
  	}

  	_matchesStrictComparable = matchesStrictComparable;
  	return _matchesStrictComparable;
  }

  var _baseMatches;
  var hasRequired_baseMatches;

  function require_baseMatches () {
  	if (hasRequired_baseMatches) return _baseMatches;
  	hasRequired_baseMatches = 1;
  	var baseIsMatch = require_baseIsMatch(),
  	    getMatchData = require_getMatchData(),
  	    matchesStrictComparable = require_matchesStrictComparable();

  	/**
  	 * The base implementation of `_.matches` which doesn't clone `source`.
  	 *
  	 * @private
  	 * @param {Object} source The object of property values to match.
  	 * @returns {Function} Returns the new spec function.
  	 */
  	function baseMatches(source) {
  	  var matchData = getMatchData(source);
  	  if (matchData.length == 1 && matchData[0][2]) {
  	    return matchesStrictComparable(matchData[0][0], matchData[0][1]);
  	  }
  	  return function(object) {
  	    return object === source || baseIsMatch(object, source, matchData);
  	  };
  	}

  	_baseMatches = baseMatches;
  	return _baseMatches;
  }

  /**
   * The base implementation of `_.hasIn` without support for deep paths.
   *
   * @private
   * @param {Object} [object] The object to query.
   * @param {Array|string} key The key to check.
   * @returns {boolean} Returns `true` if `key` exists, else `false`.
   */

  var _baseHasIn;
  var hasRequired_baseHasIn;

  function require_baseHasIn () {
  	if (hasRequired_baseHasIn) return _baseHasIn;
  	hasRequired_baseHasIn = 1;
  	function baseHasIn(object, key) {
  	  return object != null && key in Object(object);
  	}

  	_baseHasIn = baseHasIn;
  	return _baseHasIn;
  }

  var _hasPath;
  var hasRequired_hasPath;

  function require_hasPath () {
  	if (hasRequired_hasPath) return _hasPath;
  	hasRequired_hasPath = 1;
  	var castPath = require_castPath(),
  	    isArguments = requireIsArguments(),
  	    isArray = requireIsArray(),
  	    isIndex = require_isIndex(),
  	    isLength = requireIsLength(),
  	    toKey = require_toKey();

  	/**
  	 * Checks if `path` exists on `object`.
  	 *
  	 * @private
  	 * @param {Object} object The object to query.
  	 * @param {Array|string} path The path to check.
  	 * @param {Function} hasFunc The function to check properties.
  	 * @returns {boolean} Returns `true` if `path` exists, else `false`.
  	 */
  	function hasPath(object, path, hasFunc) {
  	  path = castPath(path, object);

  	  var index = -1,
  	      length = path.length,
  	      result = false;

  	  while (++index < length) {
  	    var key = toKey(path[index]);
  	    if (!(result = object != null && hasFunc(object, key))) {
  	      break;
  	    }
  	    object = object[key];
  	  }
  	  if (result || ++index != length) {
  	    return result;
  	  }
  	  length = object == null ? 0 : object.length;
  	  return !!length && isLength(length) && isIndex(key, length) &&
  	    (isArray(object) || isArguments(object));
  	}

  	_hasPath = hasPath;
  	return _hasPath;
  }

  var hasIn_1;
  var hasRequiredHasIn;

  function requireHasIn () {
  	if (hasRequiredHasIn) return hasIn_1;
  	hasRequiredHasIn = 1;
  	var baseHasIn = require_baseHasIn(),
  	    hasPath = require_hasPath();

  	/**
  	 * Checks if `path` is a direct or inherited property of `object`.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 4.0.0
  	 * @category Object
  	 * @param {Object} object The object to query.
  	 * @param {Array|string} path The path to check.
  	 * @returns {boolean} Returns `true` if `path` exists, else `false`.
  	 * @example
  	 *
  	 * var object = _.create({ 'a': _.create({ 'b': 2 }) });
  	 *
  	 * _.hasIn(object, 'a');
  	 * // => true
  	 *
  	 * _.hasIn(object, 'a.b');
  	 * // => true
  	 *
  	 * _.hasIn(object, ['a', 'b']);
  	 * // => true
  	 *
  	 * _.hasIn(object, 'b');
  	 * // => false
  	 */
  	function hasIn(object, path) {
  	  return object != null && hasPath(object, path, baseHasIn);
  	}

  	hasIn_1 = hasIn;
  	return hasIn_1;
  }

  var _baseMatchesProperty;
  var hasRequired_baseMatchesProperty;

  function require_baseMatchesProperty () {
  	if (hasRequired_baseMatchesProperty) return _baseMatchesProperty;
  	hasRequired_baseMatchesProperty = 1;
  	var baseIsEqual = require_baseIsEqual(),
  	    get = requireGet(),
  	    hasIn = requireHasIn(),
  	    isKey = require_isKey(),
  	    isStrictComparable = require_isStrictComparable(),
  	    matchesStrictComparable = require_matchesStrictComparable(),
  	    toKey = require_toKey();

  	/** Used to compose bitmasks for value comparisons. */
  	var COMPARE_PARTIAL_FLAG = 1,
  	    COMPARE_UNORDERED_FLAG = 2;

  	/**
  	 * The base implementation of `_.matchesProperty` which doesn't clone `srcValue`.
  	 *
  	 * @private
  	 * @param {string} path The path of the property to get.
  	 * @param {*} srcValue The value to match.
  	 * @returns {Function} Returns the new spec function.
  	 */
  	function baseMatchesProperty(path, srcValue) {
  	  if (isKey(path) && isStrictComparable(srcValue)) {
  	    return matchesStrictComparable(toKey(path), srcValue);
  	  }
  	  return function(object) {
  	    var objValue = get(object, path);
  	    return (objValue === undefined && objValue === srcValue)
  	      ? hasIn(object, path)
  	      : baseIsEqual(srcValue, objValue, COMPARE_PARTIAL_FLAG | COMPARE_UNORDERED_FLAG);
  	  };
  	}

  	_baseMatchesProperty = baseMatchesProperty;
  	return _baseMatchesProperty;
  }

  /**
   * The base implementation of `_.property` without support for deep paths.
   *
   * @private
   * @param {string} key The key of the property to get.
   * @returns {Function} Returns the new accessor function.
   */

  var _baseProperty;
  var hasRequired_baseProperty;

  function require_baseProperty () {
  	if (hasRequired_baseProperty) return _baseProperty;
  	hasRequired_baseProperty = 1;
  	function baseProperty(key) {
  	  return function(object) {
  	    return object == null ? undefined : object[key];
  	  };
  	}

  	_baseProperty = baseProperty;
  	return _baseProperty;
  }

  var _basePropertyDeep;
  var hasRequired_basePropertyDeep;

  function require_basePropertyDeep () {
  	if (hasRequired_basePropertyDeep) return _basePropertyDeep;
  	hasRequired_basePropertyDeep = 1;
  	var baseGet = require_baseGet();

  	/**
  	 * A specialized version of `baseProperty` which supports deep paths.
  	 *
  	 * @private
  	 * @param {Array|string} path The path of the property to get.
  	 * @returns {Function} Returns the new accessor function.
  	 */
  	function basePropertyDeep(path) {
  	  return function(object) {
  	    return baseGet(object, path);
  	  };
  	}

  	_basePropertyDeep = basePropertyDeep;
  	return _basePropertyDeep;
  }

  var property_1;
  var hasRequiredProperty;

  function requireProperty () {
  	if (hasRequiredProperty) return property_1;
  	hasRequiredProperty = 1;
  	var baseProperty = require_baseProperty(),
  	    basePropertyDeep = require_basePropertyDeep(),
  	    isKey = require_isKey(),
  	    toKey = require_toKey();

  	/**
  	 * Creates a function that returns the value at `path` of a given object.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 2.4.0
  	 * @category Util
  	 * @param {Array|string} path The path of the property to get.
  	 * @returns {Function} Returns the new accessor function.
  	 * @example
  	 *
  	 * var objects = [
  	 *   { 'a': { 'b': 2 } },
  	 *   { 'a': { 'b': 1 } }
  	 * ];
  	 *
  	 * _.map(objects, _.property('a.b'));
  	 * // => [2, 1]
  	 *
  	 * _.map(_.sortBy(objects, _.property(['a', 'b'])), 'a.b');
  	 * // => [1, 2]
  	 */
  	function property(path) {
  	  return isKey(path) ? baseProperty(toKey(path)) : basePropertyDeep(path);
  	}

  	property_1 = property;
  	return property_1;
  }

  var _baseIteratee;
  var hasRequired_baseIteratee;

  function require_baseIteratee () {
  	if (hasRequired_baseIteratee) return _baseIteratee;
  	hasRequired_baseIteratee = 1;
  	var baseMatches = require_baseMatches(),
  	    baseMatchesProperty = require_baseMatchesProperty(),
  	    identity = requireIdentity(),
  	    isArray = requireIsArray(),
  	    property = requireProperty();

  	/**
  	 * The base implementation of `_.iteratee`.
  	 *
  	 * @private
  	 * @param {*} [value=_.identity] The value to convert to an iteratee.
  	 * @returns {Function} Returns the iteratee.
  	 */
  	function baseIteratee(value) {
  	  // Don't store the `typeof` result in a variable to avoid a JIT bug in Safari 9.
  	  // See https://bugs.webkit.org/show_bug.cgi?id=156034 for more details.
  	  if (typeof value == 'function') {
  	    return value;
  	  }
  	  if (value == null) {
  	    return identity;
  	  }
  	  if (typeof value == 'object') {
  	    return isArray(value)
  	      ? baseMatchesProperty(value[0], value[1])
  	      : baseMatches(value);
  	  }
  	  return property(value);
  	}

  	_baseIteratee = baseIteratee;
  	return _baseIteratee;
  }

  var _createFind;
  var hasRequired_createFind;

  function require_createFind () {
  	if (hasRequired_createFind) return _createFind;
  	hasRequired_createFind = 1;
  	var baseIteratee = require_baseIteratee(),
  	    isArrayLike = requireIsArrayLike(),
  	    keys = requireKeys();

  	/**
  	 * Creates a `_.find` or `_.findLast` function.
  	 *
  	 * @private
  	 * @param {Function} findIndexFunc The function to find the collection index.
  	 * @returns {Function} Returns the new find function.
  	 */
  	function createFind(findIndexFunc) {
  	  return function(collection, predicate, fromIndex) {
  	    var iterable = Object(collection);
  	    if (!isArrayLike(collection)) {
  	      var iteratee = baseIteratee(predicate, 3);
  	      collection = keys(collection);
  	      predicate = function(key) { return iteratee(iterable[key], key, iterable); };
  	    }
  	    var index = findIndexFunc(collection, predicate, fromIndex);
  	    return index > -1 ? iterable[iteratee ? collection[index] : index] : undefined;
  	  };
  	}

  	_createFind = createFind;
  	return _createFind;
  }

  var toInteger_1;
  var hasRequiredToInteger;

  function requireToInteger () {
  	if (hasRequiredToInteger) return toInteger_1;
  	hasRequiredToInteger = 1;
  	var toFinite = requireToFinite();

  	/**
  	 * Converts `value` to an integer.
  	 *
  	 * **Note:** This method is loosely based on
  	 * [`ToInteger`](http://www.ecma-international.org/ecma-262/7.0/#sec-tointeger).
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 4.0.0
  	 * @category Lang
  	 * @param {*} value The value to convert.
  	 * @returns {number} Returns the converted integer.
  	 * @example
  	 *
  	 * _.toInteger(3.2);
  	 * // => 3
  	 *
  	 * _.toInteger(Number.MIN_VALUE);
  	 * // => 0
  	 *
  	 * _.toInteger(Infinity);
  	 * // => 1.7976931348623157e+308
  	 *
  	 * _.toInteger('3.2');
  	 * // => 3
  	 */
  	function toInteger(value) {
  	  var result = toFinite(value),
  	      remainder = result % 1;

  	  return result === result ? (remainder ? result - remainder : result) : 0;
  	}

  	toInteger_1 = toInteger;
  	return toInteger_1;
  }

  var findIndex_1;
  var hasRequiredFindIndex;

  function requireFindIndex () {
  	if (hasRequiredFindIndex) return findIndex_1;
  	hasRequiredFindIndex = 1;
  	var baseFindIndex = require_baseFindIndex(),
  	    baseIteratee = require_baseIteratee(),
  	    toInteger = requireToInteger();

  	/* Built-in method references for those with the same name as other `lodash` methods. */
  	var nativeMax = Math.max;

  	/**
  	 * This method is like `_.find` except that it returns the index of the first
  	 * element `predicate` returns truthy for instead of the element itself.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 1.1.0
  	 * @category Array
  	 * @param {Array} array The array to inspect.
  	 * @param {Function} [predicate=_.identity] The function invoked per iteration.
  	 * @param {number} [fromIndex=0] The index to search from.
  	 * @returns {number} Returns the index of the found element, else `-1`.
  	 * @example
  	 *
  	 * var users = [
  	 *   { 'user': 'barney',  'active': false },
  	 *   { 'user': 'fred',    'active': false },
  	 *   { 'user': 'pebbles', 'active': true }
  	 * ];
  	 *
  	 * _.findIndex(users, function(o) { return o.user == 'barney'; });
  	 * // => 0
  	 *
  	 * // The `_.matches` iteratee shorthand.
  	 * _.findIndex(users, { 'user': 'fred', 'active': false });
  	 * // => 1
  	 *
  	 * // The `_.matchesProperty` iteratee shorthand.
  	 * _.findIndex(users, ['active', false]);
  	 * // => 0
  	 *
  	 * // The `_.property` iteratee shorthand.
  	 * _.findIndex(users, 'active');
  	 * // => 2
  	 */
  	function findIndex(array, predicate, fromIndex) {
  	  var length = array == null ? 0 : array.length;
  	  if (!length) {
  	    return -1;
  	  }
  	  var index = fromIndex == null ? 0 : toInteger(fromIndex);
  	  if (index < 0) {
  	    index = nativeMax(length + index, 0);
  	  }
  	  return baseFindIndex(array, baseIteratee(predicate, 3), index);
  	}

  	findIndex_1 = findIndex;
  	return findIndex_1;
  }

  var find_1;
  var hasRequiredFind;

  function requireFind () {
  	if (hasRequiredFind) return find_1;
  	hasRequiredFind = 1;
  	var createFind = require_createFind(),
  	    findIndex = requireFindIndex();

  	/**
  	 * Iterates over elements of `collection`, returning the first element
  	 * `predicate` returns truthy for. The predicate is invoked with three
  	 * arguments: (value, index|key, collection).
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 0.1.0
  	 * @category Collection
  	 * @param {Array|Object} collection The collection to inspect.
  	 * @param {Function} [predicate=_.identity] The function invoked per iteration.
  	 * @param {number} [fromIndex=0] The index to search from.
  	 * @returns {*} Returns the matched element, else `undefined`.
  	 * @example
  	 *
  	 * var users = [
  	 *   { 'user': 'barney',  'age': 36, 'active': true },
  	 *   { 'user': 'fred',    'age': 40, 'active': false },
  	 *   { 'user': 'pebbles', 'age': 1,  'active': true }
  	 * ];
  	 *
  	 * _.find(users, function(o) { return o.age < 40; });
  	 * // => object for 'barney'
  	 *
  	 * // The `_.matches` iteratee shorthand.
  	 * _.find(users, { 'age': 1, 'active': true });
  	 * // => object for 'pebbles'
  	 *
  	 * // The `_.matchesProperty` iteratee shorthand.
  	 * _.find(users, ['active', false]);
  	 * // => object for 'fred'
  	 *
  	 * // The `_.property` iteratee shorthand.
  	 * _.find(users, 'active');
  	 * // => object for 'barney'
  	 */
  	var find = createFind(findIndex);

  	find_1 = find;
  	return find_1;
  }

  var findExports = requireFind();
  var find$1 = /*@__PURE__*/getDefaultExportFromCjs(findExports);

  function ascending$2(a, b) {
    return a == null || b == null ? NaN : a < b ? -1 : a > b ? 1 : a >= b ? 0 : NaN;
  }

  function descending(a, b) {
    return a == null || b == null ? NaN
      : b < a ? -1
      : b > a ? 1
      : b >= a ? 0
      : NaN;
  }

  function* numbers(values, valueof) {
    if (valueof === undefined) {
      for (let value of values) {
        if (value != null && (value = +value) >= value) {
          yield value;
        }
      }
    } else {
      let index = -1;
      for (let value of values) {
        if ((value = valueof(value, ++index, values)) != null && (value = +value) >= value) {
          yield value;
        }
      }
    }
  }

  function extent(values, valueof) {
    let min;
    let max;
    {
      for (const value of values) {
        if (value != null) {
          if (min === undefined) {
            if (value >= value) min = max = value;
          } else {
            if (min > value) min = value;
            if (max < value) max = value;
          }
        }
      }
    }
    return [min, max];
  }

  class InternMap extends Map {
    constructor(entries, key = keyof) {
      super();
      Object.defineProperties(this, {_intern: {value: new Map()}, _key: {value: key}});
      if (entries != null) for (const [key, value] of entries) this.set(key, value);
    }
    get(key) {
      return super.get(intern_get(this, key));
    }
    has(key) {
      return super.has(intern_get(this, key));
    }
    set(key, value) {
      return super.set(intern_set(this, key), value);
    }
    delete(key) {
      return super.delete(intern_delete(this, key));
    }
  }

  function intern_get({_intern, _key}, value) {
    const key = _key(value);
    return _intern.has(key) ? _intern.get(key) : value;
  }

  function intern_set({_intern, _key}, value) {
    const key = _key(value);
    if (_intern.has(key)) return _intern.get(key);
    _intern.set(key, value);
    return value;
  }

  function intern_delete({_intern, _key}, value) {
    const key = _key(value);
    if (_intern.has(key)) {
      value = _intern.get(key);
      _intern.delete(key);
    }
    return value;
  }

  function keyof(value) {
    return value !== null && typeof value === "object" ? value.valueOf() : value;
  }

  function identity$3(x) {
    return x;
  }

  function group(values, ...keys) {
    return nest(values, identity$3, identity$3, keys);
  }

  function groups(values, ...keys) {
    return nest(values, Array.from, identity$3, keys);
  }

  function rollup(values, reduce, ...keys) {
    return nest(values, identity$3, reduce, keys);
  }

  function rollups(values, reduce, ...keys) {
    return nest(values, Array.from, reduce, keys);
  }

  function nest(values, map, reduce, keys) {
    return (function regroup(values, i) {
      if (i >= keys.length) return reduce(values);
      const groups = new InternMap();
      const keyof = keys[i++];
      let index = -1;
      for (const value of values) {
        const key = keyof(value, ++index, values);
        const group = groups.get(key);
        if (group) group.push(value);
        else groups.set(key, [value]);
      }
      for (const [key, values] of groups) {
        groups.set(key, regroup(values, i));
      }
      return map(groups);
    })(values, 0);
  }

  function compareDefined(compare = ascending$2) {
    if (compare === ascending$2) return ascendingDefined;
    if (typeof compare !== "function") throw new TypeError("compare is not a function");
    return (a, b) => {
      const x = compare(a, b);
      if (x || x === 0) return x;
      return (compare(b, b) === 0) - (compare(a, a) === 0);
    };
  }

  function ascendingDefined(a, b) {
    return (a == null || !(a >= a)) - (b == null || !(b >= b)) || (a < b ? -1 : a > b ? 1 : 0);
  }

  const e10$1 = Math.sqrt(50),
      e5$1 = Math.sqrt(10),
      e2$1 = Math.sqrt(2);

  function tickSpec(start, stop, count) {
    const step = (stop - start) / Math.max(0, count),
        power = Math.floor(Math.log10(step)),
        error = step / Math.pow(10, power),
        factor = error >= e10$1 ? 10 : error >= e5$1 ? 5 : error >= e2$1 ? 2 : 1;
    let i1, i2, inc;
    if (power < 0) {
      inc = Math.pow(10, -power) / factor;
      i1 = Math.round(start * inc);
      i2 = Math.round(stop * inc);
      if (i1 / inc < start) ++i1;
      if (i2 / inc > stop) --i2;
      inc = -inc;
    } else {
      inc = Math.pow(10, power) * factor;
      i1 = Math.round(start / inc);
      i2 = Math.round(stop / inc);
      if (i1 * inc < start) ++i1;
      if (i2 * inc > stop) --i2;
    }
    if (i2 < i1 && 0.5 <= count && count < 2) return tickSpec(start, stop, count * 2);
    return [i1, i2, inc];
  }

  function ticks$1(start, stop, count) {
    stop = +stop, start = +start, count = +count;
    if (!(count > 0)) return [];
    if (start === stop) return [start];
    const reverse = stop < start, [i1, i2, inc] = reverse ? tickSpec(stop, start, count) : tickSpec(start, stop, count);
    if (!(i2 >= i1)) return [];
    const n = i2 - i1 + 1, ticks = new Array(n);
    if (reverse) {
      if (inc < 0) for (let i = 0; i < n; ++i) ticks[i] = (i2 - i) / -inc;
      else for (let i = 0; i < n; ++i) ticks[i] = (i2 - i) * inc;
    } else {
      if (inc < 0) for (let i = 0; i < n; ++i) ticks[i] = (i1 + i) / -inc;
      else for (let i = 0; i < n; ++i) ticks[i] = (i1 + i) * inc;
    }
    return ticks;
  }

  function tickIncrement(start, stop, count) {
    stop = +stop, start = +start, count = +count;
    return tickSpec(start, stop, count)[2];
  }

  function tickStep$1(start, stop, count) {
    stop = +stop, start = +start, count = +count;
    const reverse = stop < start, inc = reverse ? tickIncrement(stop, start, count) : tickIncrement(start, stop, count);
    return (reverse ? -1 : 1) * (inc < 0 ? 1 / -inc : inc);
  }

  function max$1(values, valueof) {
    let max;
    {
      for (const value of values) {
        if (value != null
            && (max < value || (max === undefined && value >= value))) {
          max = value;
        }
      }
    }
    return max;
  }

  function min(values, valueof) {
    let min;
    {
      for (const value of values) {
        if (value != null
            && (min > value || (min === undefined && value >= value))) {
          min = value;
        }
      }
    }
    return min;
  }

  // Based on https://github.com/mourner/quickselect
  // ISC license, Copyright 2018 Vladimir Agafonkin.
  function quickselect(array, k, left = 0, right = Infinity, compare) {
    k = Math.floor(k);
    left = Math.floor(Math.max(0, left));
    right = Math.floor(Math.min(array.length - 1, right));

    if (!(left <= k && k <= right)) return array;

    compare = compare === undefined ? ascendingDefined : compareDefined(compare);

    while (right > left) {
      if (right - left > 600) {
        const n = right - left + 1;
        const m = k - left + 1;
        const z = Math.log(n);
        const s = 0.5 * Math.exp(2 * z / 3);
        const sd = 0.5 * Math.sqrt(z * s * (n - s) / n) * (m - n / 2 < 0 ? -1 : 1);
        const newLeft = Math.max(left, Math.floor(k - m * s / n + sd));
        const newRight = Math.min(right, Math.floor(k + (n - m) * s / n + sd));
        quickselect(array, k, newLeft, newRight, compare);
      }

      const t = array[k];
      let i = left;
      let j = right;

      swap(array, left, k);
      if (compare(array[right], t) > 0) swap(array, left, right);

      while (i < j) {
        swap(array, i, j), ++i, --j;
        while (compare(array[i], t) < 0) ++i;
        while (compare(array[j], t) > 0) --j;
      }

      if (compare(array[left], t) === 0) swap(array, left, j);
      else ++j, swap(array, j, right);

      if (j <= k) left = j + 1;
      if (k <= j) right = j - 1;
    }

    return array;
  }

  function swap(array, i, j) {
    const t = array[i];
    array[i] = array[j];
    array[j] = t;
  }

  function quantile(values, p, valueof) {
    values = Float64Array.from(numbers(values, valueof));
    if (!(n = values.length) || isNaN(p = +p)) return;
    if (p <= 0 || n < 2) return min(values);
    if (p >= 1) return max$1(values);
    var n,
        i = (n - 1) * p,
        i0 = Math.floor(i),
        value0 = max$1(quickselect(values, i0).subarray(0, i0 + 1)),
        value1 = min(values.subarray(i0 + 1));
    return value0 + (value1 - value0) * (i - i0);
  }

  function median(values, valueof) {
    return quantile(values, 0.5, valueof);
  }

  // import first from 'lodash/first'
  // import last from 'lodash/last'

  var aggregationsRegister = {};
  function registerAggregation(name, fun) {
    aggregationsRegister[name] = fun;
  }
  function unregisterAggregation(name) {
    delete aggregationsRegister[name];
  }
  function getAggregatorNames() {
    return Object.keys(aggregationsRegister);
  }
  function getAggregator(aggregatorExpression) {
    if (isFunction(aggregatorExpression)) {
      return aggregatorExpression;
    }
    if (isString(aggregatorExpression)) {
      if (aggregationsRegister[aggregatorExpression]) {
        return aggregationsRegister[aggregatorExpression];
      } else {
        throw new RawGraphsError("Aggregator \"" + aggregatorExpression + "\" is is not registered in RawGraphs.");
      }
    }
  }
  function getAggregatorArray(aggregator, length) {
    return function (items) {
      return range(length).map(function (idx) {
        var aggregatorExpression = Array.isArray(aggregator) ? get$2(aggregator, idx, aggregator[0]) : aggregator;
        var aggr = getAggregator(aggregatorExpression);
        return aggr(items.map(function (i) {
          return i[idx];
        }));
      });
    };
  }

  // Aggregators available in RAW
  // general purpose
  registerAggregation("count", function (items) {
    return items.length;
  });
  registerAggregation("countDistinct", function (items) {
    return uniq(items).length;
  });
  // #TODO understand if we must add these
  // registerAggregation("last", last)
  // registerAggregation("first", first)

  // numbers
  registerAggregation("mean", mean);
  registerAggregation("max", max$2);
  registerAggregation("min", min$1);
  registerAggregation("sum", sum$1);
  registerAggregation("median", median);

  //string
  var commaSeparated = function commaSeparated(items) {
    return items.join(",");
  };
  // #TODO understand if we must add these
  // const tabSeparated = items => items.join("\t")
  // const newLineSeparated = items => items.join("\n")
  // const itemsList = items => items
  // const itemsUniq = items => uniq(items)

  registerAggregation("csv", commaSeparated);
  registerAggregation("csvDistinct", function (items) {
    return commaSeparated(uniq(items));
  });
  // #TODO understand if we must add these
  // registerAggregation("commaSeparated", commaSeparated)
  // registerAggregation("tsv", tabSeparated)
  // registerAggregation("tsvDistinct", items => tabSeparated(uniq(items)))
  // registerAggregation("tabSeparated", tabSeparated)
  // registerAggregation("newLineSeparated", newLineSeparated)
  // registerAggregation("list", itemsList)
  // registerAggregation("distinct", itemsUniq)

  function getDefaultDimensionAggregation(dimension, dataType) {
    if (!dimension.aggregation) {
      throw new RawGraphsError("Dimension " + dimension.id + " is not aggregable");
    }
    var names = getAggregatorNames();
    var typeName = getTypeName(dataType);
    var defaultAggregation = get$2(dimension, "aggregationDefault");

    //#TODO check that default aggregation exists in registered ones
    if (defaultAggregation) {
      if (isPlainObject(defaultAggregation)) {
        return get$2(defaultAggregation, typeName, names[0]);
      } else {
        return defaultAggregation;
      }
    }
    return names[0];
  }
  function getDimensionAggregator(dimensionId, mapping, dataTypes, dimensions) {
    var dimension = find$1(dimensions, function (x) {
      return x.id === dimensionId;
    });
    var mappingValue = get$2(mapping[dimensionId], "value", dimension.multiple ? [] : undefined);

    //#TODO: this is done to return function returning a scalar in any case
    // works well with undefined "size" dimensions (See matrix plot at rawgraphs-charts at commit 04013f633e32f4c630a5db2b855c6cf270b3af03),
    // but this needs investigation
    if (!dimension.multiple && !mappingValue) {
      return function () {
        return 1;
      };
    }
    function getSingleDim(dimension, columnName, index) {
      var dataType = get$2(dataTypes, columnName);
      var defaultAggregation = getDefaultDimensionAggregation(dimension, dataType);
      var aggregation = get$2(mapping[dimension.id], "config.aggregation", defaultAggregation);
      if (index !== undefined) {
        aggregation = aggregation[index];
      }
      var aggregator = getAggregator(aggregation);
      return aggregator;
    }
    if (Array.isArray(mappingValue)) {
      var out = mappingValue.map(function (columnName, i) {
        return getSingleDim(dimension, columnName, i);
      });
      return out;
    } else {
      return getSingleDim(dimension, mappingValue);
    }
  }

  var _baseDifference;
  var hasRequired_baseDifference;

  function require_baseDifference () {
  	if (hasRequired_baseDifference) return _baseDifference;
  	hasRequired_baseDifference = 1;
  	var SetCache = require_SetCache(),
  	    arrayIncludes = require_arrayIncludes(),
  	    arrayIncludesWith = require_arrayIncludesWith(),
  	    arrayMap = require_arrayMap(),
  	    baseUnary = require_baseUnary(),
  	    cacheHas = require_cacheHas();

  	/** Used as the size to enable large array optimizations. */
  	var LARGE_ARRAY_SIZE = 200;

  	/**
  	 * The base implementation of methods like `_.difference` without support
  	 * for excluding multiple arrays or iteratee shorthands.
  	 *
  	 * @private
  	 * @param {Array} array The array to inspect.
  	 * @param {Array} values The values to exclude.
  	 * @param {Function} [iteratee] The iteratee invoked per element.
  	 * @param {Function} [comparator] The comparator invoked per element.
  	 * @returns {Array} Returns the new array of filtered values.
  	 */
  	function baseDifference(array, values, iteratee, comparator) {
  	  var index = -1,
  	      includes = arrayIncludes,
  	      isCommon = true,
  	      length = array.length,
  	      result = [],
  	      valuesLength = values.length;

  	  if (!length) {
  	    return result;
  	  }
  	  if (iteratee) {
  	    values = arrayMap(values, baseUnary(iteratee));
  	  }
  	  if (comparator) {
  	    includes = arrayIncludesWith;
  	    isCommon = false;
  	  }
  	  else if (values.length >= LARGE_ARRAY_SIZE) {
  	    includes = cacheHas;
  	    isCommon = false;
  	    values = new SetCache(values);
  	  }
  	  outer:
  	  while (++index < length) {
  	    var value = array[index],
  	        computed = iteratee == null ? value : iteratee(value);

  	    value = (comparator || value !== 0) ? value : 0;
  	    if (isCommon && computed === computed) {
  	      var valuesIndex = valuesLength;
  	      while (valuesIndex--) {
  	        if (values[valuesIndex] === computed) {
  	          continue outer;
  	        }
  	      }
  	      result.push(value);
  	    }
  	    else if (!includes(values, computed, comparator)) {
  	      result.push(value);
  	    }
  	  }
  	  return result;
  	}

  	_baseDifference = baseDifference;
  	return _baseDifference;
  }

  var _isFlattenable;
  var hasRequired_isFlattenable;

  function require_isFlattenable () {
  	if (hasRequired_isFlattenable) return _isFlattenable;
  	hasRequired_isFlattenable = 1;
  	var Symbol = require_Symbol(),
  	    isArguments = requireIsArguments(),
  	    isArray = requireIsArray();

  	/** Built-in value references. */
  	var spreadableSymbol = Symbol ? Symbol.isConcatSpreadable : undefined;

  	/**
  	 * Checks if `value` is a flattenable `arguments` object or array.
  	 *
  	 * @private
  	 * @param {*} value The value to check.
  	 * @returns {boolean} Returns `true` if `value` is flattenable, else `false`.
  	 */
  	function isFlattenable(value) {
  	  return isArray(value) || isArguments(value) ||
  	    !!(spreadableSymbol && value && value[spreadableSymbol]);
  	}

  	_isFlattenable = isFlattenable;
  	return _isFlattenable;
  }

  var _baseFlatten;
  var hasRequired_baseFlatten;

  function require_baseFlatten () {
  	if (hasRequired_baseFlatten) return _baseFlatten;
  	hasRequired_baseFlatten = 1;
  	var arrayPush = require_arrayPush(),
  	    isFlattenable = require_isFlattenable();

  	/**
  	 * The base implementation of `_.flatten` with support for restricting flattening.
  	 *
  	 * @private
  	 * @param {Array} array The array to flatten.
  	 * @param {number} depth The maximum recursion depth.
  	 * @param {boolean} [predicate=isFlattenable] The function invoked per iteration.
  	 * @param {boolean} [isStrict] Restrict to values that pass `predicate` checks.
  	 * @param {Array} [result=[]] The initial result value.
  	 * @returns {Array} Returns the new flattened array.
  	 */
  	function baseFlatten(array, depth, predicate, isStrict, result) {
  	  var index = -1,
  	      length = array.length;

  	  predicate || (predicate = isFlattenable);
  	  result || (result = []);

  	  while (++index < length) {
  	    var value = array[index];
  	    if (depth > 0 && predicate(value)) {
  	      if (depth > 1) {
  	        // Recursively flatten arrays (susceptible to call stack limits).
  	        baseFlatten(value, depth - 1, predicate, isStrict, result);
  	      } else {
  	        arrayPush(result, value);
  	      }
  	    } else if (!isStrict) {
  	      result[result.length] = value;
  	    }
  	  }
  	  return result;
  	}

  	_baseFlatten = baseFlatten;
  	return _baseFlatten;
  }

  /**
   * A faster alternative to `Function#apply`, this function invokes `func`
   * with the `this` binding of `thisArg` and the arguments of `args`.
   *
   * @private
   * @param {Function} func The function to invoke.
   * @param {*} thisArg The `this` binding of `func`.
   * @param {Array} args The arguments to invoke `func` with.
   * @returns {*} Returns the result of `func`.
   */

  var _apply;
  var hasRequired_apply;

  function require_apply () {
  	if (hasRequired_apply) return _apply;
  	hasRequired_apply = 1;
  	function apply(func, thisArg, args) {
  	  switch (args.length) {
  	    case 0: return func.call(thisArg);
  	    case 1: return func.call(thisArg, args[0]);
  	    case 2: return func.call(thisArg, args[0], args[1]);
  	    case 3: return func.call(thisArg, args[0], args[1], args[2]);
  	  }
  	  return func.apply(thisArg, args);
  	}

  	_apply = apply;
  	return _apply;
  }

  var _overRest;
  var hasRequired_overRest;

  function require_overRest () {
  	if (hasRequired_overRest) return _overRest;
  	hasRequired_overRest = 1;
  	var apply = require_apply();

  	/* Built-in method references for those with the same name as other `lodash` methods. */
  	var nativeMax = Math.max;

  	/**
  	 * A specialized version of `baseRest` which transforms the rest array.
  	 *
  	 * @private
  	 * @param {Function} func The function to apply a rest parameter to.
  	 * @param {number} [start=func.length-1] The start position of the rest parameter.
  	 * @param {Function} transform The rest array transform.
  	 * @returns {Function} Returns the new function.
  	 */
  	function overRest(func, start, transform) {
  	  start = nativeMax(start === undefined ? (func.length - 1) : start, 0);
  	  return function() {
  	    var args = arguments,
  	        index = -1,
  	        length = nativeMax(args.length - start, 0),
  	        array = Array(length);

  	    while (++index < length) {
  	      array[index] = args[start + index];
  	    }
  	    index = -1;
  	    var otherArgs = Array(start + 1);
  	    while (++index < start) {
  	      otherArgs[index] = args[index];
  	    }
  	    otherArgs[start] = transform(array);
  	    return apply(func, this, otherArgs);
  	  };
  	}

  	_overRest = overRest;
  	return _overRest;
  }

  /**
   * Creates a function that returns `value`.
   *
   * @static
   * @memberOf _
   * @since 2.4.0
   * @category Util
   * @param {*} value The value to return from the new function.
   * @returns {Function} Returns the new constant function.
   * @example
   *
   * var objects = _.times(2, _.constant({ 'a': 1 }));
   *
   * console.log(objects);
   * // => [{ 'a': 1 }, { 'a': 1 }]
   *
   * console.log(objects[0] === objects[1]);
   * // => true
   */

  var constant_1;
  var hasRequiredConstant;

  function requireConstant () {
  	if (hasRequiredConstant) return constant_1;
  	hasRequiredConstant = 1;
  	function constant(value) {
  	  return function() {
  	    return value;
  	  };
  	}

  	constant_1 = constant;
  	return constant_1;
  }

  var _defineProperty;
  var hasRequired_defineProperty;

  function require_defineProperty () {
  	if (hasRequired_defineProperty) return _defineProperty;
  	hasRequired_defineProperty = 1;
  	var getNative = require_getNative();

  	var defineProperty = (function() {
  	  try {
  	    var func = getNative(Object, 'defineProperty');
  	    func({}, '', {});
  	    return func;
  	  } catch (e) {}
  	}());

  	_defineProperty = defineProperty;
  	return _defineProperty;
  }

  var _baseSetToString;
  var hasRequired_baseSetToString;

  function require_baseSetToString () {
  	if (hasRequired_baseSetToString) return _baseSetToString;
  	hasRequired_baseSetToString = 1;
  	var constant = requireConstant(),
  	    defineProperty = require_defineProperty(),
  	    identity = requireIdentity();

  	/**
  	 * The base implementation of `setToString` without support for hot loop shorting.
  	 *
  	 * @private
  	 * @param {Function} func The function to modify.
  	 * @param {Function} string The `toString` result.
  	 * @returns {Function} Returns `func`.
  	 */
  	var baseSetToString = !defineProperty ? identity : function(func, string) {
  	  return defineProperty(func, 'toString', {
  	    'configurable': true,
  	    'enumerable': false,
  	    'value': constant(string),
  	    'writable': true
  	  });
  	};

  	_baseSetToString = baseSetToString;
  	return _baseSetToString;
  }

  /** Used to detect hot functions by number of calls within a span of milliseconds. */

  var _shortOut;
  var hasRequired_shortOut;

  function require_shortOut () {
  	if (hasRequired_shortOut) return _shortOut;
  	hasRequired_shortOut = 1;
  	var HOT_COUNT = 800,
  	    HOT_SPAN = 16;

  	/* Built-in method references for those with the same name as other `lodash` methods. */
  	var nativeNow = Date.now;

  	/**
  	 * Creates a function that'll short out and invoke `identity` instead
  	 * of `func` when it's called `HOT_COUNT` or more times in `HOT_SPAN`
  	 * milliseconds.
  	 *
  	 * @private
  	 * @param {Function} func The function to restrict.
  	 * @returns {Function} Returns the new shortable function.
  	 */
  	function shortOut(func) {
  	  var count = 0,
  	      lastCalled = 0;

  	  return function() {
  	    var stamp = nativeNow(),
  	        remaining = HOT_SPAN - (stamp - lastCalled);

  	    lastCalled = stamp;
  	    if (remaining > 0) {
  	      if (++count >= HOT_COUNT) {
  	        return arguments[0];
  	      }
  	    } else {
  	      count = 0;
  	    }
  	    return func.apply(undefined, arguments);
  	  };
  	}

  	_shortOut = shortOut;
  	return _shortOut;
  }

  var _setToString;
  var hasRequired_setToString;

  function require_setToString () {
  	if (hasRequired_setToString) return _setToString;
  	hasRequired_setToString = 1;
  	var baseSetToString = require_baseSetToString(),
  	    shortOut = require_shortOut();

  	/**
  	 * Sets the `toString` method of `func` to return `string`.
  	 *
  	 * @private
  	 * @param {Function} func The function to modify.
  	 * @param {Function} string The `toString` result.
  	 * @returns {Function} Returns `func`.
  	 */
  	var setToString = shortOut(baseSetToString);

  	_setToString = setToString;
  	return _setToString;
  }

  var _baseRest;
  var hasRequired_baseRest;

  function require_baseRest () {
  	if (hasRequired_baseRest) return _baseRest;
  	hasRequired_baseRest = 1;
  	var identity = requireIdentity(),
  	    overRest = require_overRest(),
  	    setToString = require_setToString();

  	/**
  	 * The base implementation of `_.rest` which doesn't validate or coerce arguments.
  	 *
  	 * @private
  	 * @param {Function} func The function to apply a rest parameter to.
  	 * @param {number} [start=func.length-1] The start position of the rest parameter.
  	 * @returns {Function} Returns the new function.
  	 */
  	function baseRest(func, start) {
  	  return setToString(overRest(func, start, identity), func + '');
  	}

  	_baseRest = baseRest;
  	return _baseRest;
  }

  var isArrayLikeObject_1;
  var hasRequiredIsArrayLikeObject;

  function requireIsArrayLikeObject () {
  	if (hasRequiredIsArrayLikeObject) return isArrayLikeObject_1;
  	hasRequiredIsArrayLikeObject = 1;
  	var isArrayLike = requireIsArrayLike(),
  	    isObjectLike = requireIsObjectLike();

  	/**
  	 * This method is like `_.isArrayLike` except that it also checks if `value`
  	 * is an object.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 4.0.0
  	 * @category Lang
  	 * @param {*} value The value to check.
  	 * @returns {boolean} Returns `true` if `value` is an array-like object,
  	 *  else `false`.
  	 * @example
  	 *
  	 * _.isArrayLikeObject([1, 2, 3]);
  	 * // => true
  	 *
  	 * _.isArrayLikeObject(document.body.children);
  	 * // => true
  	 *
  	 * _.isArrayLikeObject('abc');
  	 * // => false
  	 *
  	 * _.isArrayLikeObject(_.noop);
  	 * // => false
  	 */
  	function isArrayLikeObject(value) {
  	  return isObjectLike(value) && isArrayLike(value);
  	}

  	isArrayLikeObject_1 = isArrayLikeObject;
  	return isArrayLikeObject_1;
  }

  var difference_1;
  var hasRequiredDifference;

  function requireDifference () {
  	if (hasRequiredDifference) return difference_1;
  	hasRequiredDifference = 1;
  	var baseDifference = require_baseDifference(),
  	    baseFlatten = require_baseFlatten(),
  	    baseRest = require_baseRest(),
  	    isArrayLikeObject = requireIsArrayLikeObject();

  	/**
  	 * Creates an array of `array` values not included in the other given arrays
  	 * using [`SameValueZero`](http://ecma-international.org/ecma-262/7.0/#sec-samevaluezero)
  	 * for equality comparisons. The order and references of result values are
  	 * determined by the first array.
  	 *
  	 * **Note:** Unlike `_.pullAll`, this method returns a new array.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 0.1.0
  	 * @category Array
  	 * @param {Array} array The array to inspect.
  	 * @param {...Array} [values] The values to exclude.
  	 * @returns {Array} Returns the new array of filtered values.
  	 * @see _.without, _.xor
  	 * @example
  	 *
  	 * _.difference([2, 1], [2, 3]);
  	 * // => [1]
  	 */
  	var difference = baseRest(function(array, values) {
  	  return isArrayLikeObject(array)
  	    ? baseDifference(array, baseFlatten(values, 1, isArrayLikeObject, true))
  	    : [];
  	});

  	difference_1 = difference;
  	return difference_1;
  }

  var differenceExports = requireDifference();
  var difference = /*@__PURE__*/getDefaultExportFromCjs(differenceExports);

  var _baseAssignValue;
  var hasRequired_baseAssignValue;

  function require_baseAssignValue () {
  	if (hasRequired_baseAssignValue) return _baseAssignValue;
  	hasRequired_baseAssignValue = 1;
  	var defineProperty = require_defineProperty();

  	/**
  	 * The base implementation of `assignValue` and `assignMergeValue` without
  	 * value checks.
  	 *
  	 * @private
  	 * @param {Object} object The object to modify.
  	 * @param {string} key The key of the property to assign.
  	 * @param {*} value The value to assign.
  	 */
  	function baseAssignValue(object, key, value) {
  	  if (key == '__proto__' && defineProperty) {
  	    defineProperty(object, key, {
  	      'configurable': true,
  	      'enumerable': true,
  	      'value': value,
  	      'writable': true
  	    });
  	  } else {
  	    object[key] = value;
  	  }
  	}

  	_baseAssignValue = baseAssignValue;
  	return _baseAssignValue;
  }

  var _assignValue;
  var hasRequired_assignValue;

  function require_assignValue () {
  	if (hasRequired_assignValue) return _assignValue;
  	hasRequired_assignValue = 1;
  	var baseAssignValue = require_baseAssignValue(),
  	    eq = requireEq();

  	/** Used for built-in method references. */
  	var objectProto = Object.prototype;

  	/** Used to check objects for own properties. */
  	var hasOwnProperty = objectProto.hasOwnProperty;

  	/**
  	 * Assigns `value` to `key` of `object` if the existing value is not equivalent
  	 * using [`SameValueZero`](http://ecma-international.org/ecma-262/7.0/#sec-samevaluezero)
  	 * for equality comparisons.
  	 *
  	 * @private
  	 * @param {Object} object The object to modify.
  	 * @param {string} key The key of the property to assign.
  	 * @param {*} value The value to assign.
  	 */
  	function assignValue(object, key, value) {
  	  var objValue = object[key];
  	  if (!(hasOwnProperty.call(object, key) && eq(objValue, value)) ||
  	      (value === undefined && !(key in object))) {
  	    baseAssignValue(object, key, value);
  	  }
  	}

  	_assignValue = assignValue;
  	return _assignValue;
  }

  var _baseSet;
  var hasRequired_baseSet;

  function require_baseSet () {
  	if (hasRequired_baseSet) return _baseSet;
  	hasRequired_baseSet = 1;
  	var assignValue = require_assignValue(),
  	    castPath = require_castPath(),
  	    isIndex = require_isIndex(),
  	    isObject = requireIsObject(),
  	    toKey = require_toKey();

  	/**
  	 * The base implementation of `_.set`.
  	 *
  	 * @private
  	 * @param {Object} object The object to modify.
  	 * @param {Array|string} path The path of the property to set.
  	 * @param {*} value The value to set.
  	 * @param {Function} [customizer] The function to customize path creation.
  	 * @returns {Object} Returns `object`.
  	 */
  	function baseSet(object, path, value, customizer) {
  	  if (!isObject(object)) {
  	    return object;
  	  }
  	  path = castPath(path, object);

  	  var index = -1,
  	      length = path.length,
  	      lastIndex = length - 1,
  	      nested = object;

  	  while (nested != null && ++index < length) {
  	    var key = toKey(path[index]),
  	        newValue = value;

  	    if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
  	      return object;
  	    }

  	    if (index != lastIndex) {
  	      var objValue = nested[key];
  	      newValue = customizer ? customizer(objValue, key, nested) : undefined;
  	      if (newValue === undefined) {
  	        newValue = isObject(objValue)
  	          ? objValue
  	          : (isIndex(path[index + 1]) ? [] : {});
  	      }
  	    }
  	    assignValue(nested, key, newValue);
  	    nested = nested[key];
  	  }
  	  return object;
  	}

  	_baseSet = baseSet;
  	return _baseSet;
  }

  var set_1;
  var hasRequiredSet;

  function requireSet () {
  	if (hasRequiredSet) return set_1;
  	hasRequiredSet = 1;
  	var baseSet = require_baseSet();

  	/**
  	 * Sets the value at `path` of `object`. If a portion of `path` doesn't exist,
  	 * it's created. Arrays are created for missing index properties while objects
  	 * are created for all other missing properties. Use `_.setWith` to customize
  	 * `path` creation.
  	 *
  	 * **Note:** This method mutates `object`.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 3.7.0
  	 * @category Object
  	 * @param {Object} object The object to modify.
  	 * @param {Array|string} path The path of the property to set.
  	 * @param {*} value The value to set.
  	 * @returns {Object} Returns `object`.
  	 * @example
  	 *
  	 * var object = { 'a': [{ 'b': { 'c': 3 } }] };
  	 *
  	 * _.set(object, 'a[0].b.c', 4);
  	 * console.log(object.a[0].b.c);
  	 * // => 4
  	 *
  	 * _.set(object, ['x', '0', 'y', 'z'], 5);
  	 * console.log(object.x[0].y.z);
  	 * // => 5
  	 */
  	function set(object, path, value) {
  	  return object == null ? object : baseSet(object, path, value);
  	}

  	set_1 = set;
  	return set_1;
  }

  var setExports = requireSet();
  var set$2 = /*@__PURE__*/getDefaultExportFromCjs(setExports);

  /**
   * A specialized version of `baseAggregator` for arrays.
   *
   * @private
   * @param {Array} [array] The array to iterate over.
   * @param {Function} setter The function to set `accumulator` values.
   * @param {Function} iteratee The iteratee to transform keys.
   * @param {Object} accumulator The initial aggregated object.
   * @returns {Function} Returns `accumulator`.
   */

  var _arrayAggregator;
  var hasRequired_arrayAggregator;

  function require_arrayAggregator () {
  	if (hasRequired_arrayAggregator) return _arrayAggregator;
  	hasRequired_arrayAggregator = 1;
  	function arrayAggregator(array, setter, iteratee, accumulator) {
  	  var index = -1,
  	      length = array == null ? 0 : array.length;

  	  while (++index < length) {
  	    var value = array[index];
  	    setter(accumulator, value, iteratee(value), array);
  	  }
  	  return accumulator;
  	}

  	_arrayAggregator = arrayAggregator;
  	return _arrayAggregator;
  }

  /**
   * Creates a base function for methods like `_.forIn` and `_.forOwn`.
   *
   * @private
   * @param {boolean} [fromRight] Specify iterating from right to left.
   * @returns {Function} Returns the new base function.
   */

  var _createBaseFor;
  var hasRequired_createBaseFor;

  function require_createBaseFor () {
  	if (hasRequired_createBaseFor) return _createBaseFor;
  	hasRequired_createBaseFor = 1;
  	function createBaseFor(fromRight) {
  	  return function(object, iteratee, keysFunc) {
  	    var index = -1,
  	        iterable = Object(object),
  	        props = keysFunc(object),
  	        length = props.length;

  	    while (length--) {
  	      var key = props[fromRight ? length : ++index];
  	      if (iteratee(iterable[key], key, iterable) === false) {
  	        break;
  	      }
  	    }
  	    return object;
  	  };
  	}

  	_createBaseFor = createBaseFor;
  	return _createBaseFor;
  }

  var _baseFor;
  var hasRequired_baseFor;

  function require_baseFor () {
  	if (hasRequired_baseFor) return _baseFor;
  	hasRequired_baseFor = 1;
  	var createBaseFor = require_createBaseFor();

  	/**
  	 * The base implementation of `baseForOwn` which iterates over `object`
  	 * properties returned by `keysFunc` and invokes `iteratee` for each property.
  	 * Iteratee functions may exit iteration early by explicitly returning `false`.
  	 *
  	 * @private
  	 * @param {Object} object The object to iterate over.
  	 * @param {Function} iteratee The function invoked per iteration.
  	 * @param {Function} keysFunc The function to get the keys of `object`.
  	 * @returns {Object} Returns `object`.
  	 */
  	var baseFor = createBaseFor();

  	_baseFor = baseFor;
  	return _baseFor;
  }

  var _baseForOwn;
  var hasRequired_baseForOwn;

  function require_baseForOwn () {
  	if (hasRequired_baseForOwn) return _baseForOwn;
  	hasRequired_baseForOwn = 1;
  	var baseFor = require_baseFor(),
  	    keys = requireKeys();

  	/**
  	 * The base implementation of `_.forOwn` without support for iteratee shorthands.
  	 *
  	 * @private
  	 * @param {Object} object The object to iterate over.
  	 * @param {Function} iteratee The function invoked per iteration.
  	 * @returns {Object} Returns `object`.
  	 */
  	function baseForOwn(object, iteratee) {
  	  return object && baseFor(object, iteratee, keys);
  	}

  	_baseForOwn = baseForOwn;
  	return _baseForOwn;
  }

  var _createBaseEach;
  var hasRequired_createBaseEach;

  function require_createBaseEach () {
  	if (hasRequired_createBaseEach) return _createBaseEach;
  	hasRequired_createBaseEach = 1;
  	var isArrayLike = requireIsArrayLike();

  	/**
  	 * Creates a `baseEach` or `baseEachRight` function.
  	 *
  	 * @private
  	 * @param {Function} eachFunc The function to iterate over a collection.
  	 * @param {boolean} [fromRight] Specify iterating from right to left.
  	 * @returns {Function} Returns the new base function.
  	 */
  	function createBaseEach(eachFunc, fromRight) {
  	  return function(collection, iteratee) {
  	    if (collection == null) {
  	      return collection;
  	    }
  	    if (!isArrayLike(collection)) {
  	      return eachFunc(collection, iteratee);
  	    }
  	    var length = collection.length,
  	        index = fromRight ? length : -1,
  	        iterable = Object(collection);

  	    while ((fromRight ? index-- : ++index < length)) {
  	      if (iteratee(iterable[index], index, iterable) === false) {
  	        break;
  	      }
  	    }
  	    return collection;
  	  };
  	}

  	_createBaseEach = createBaseEach;
  	return _createBaseEach;
  }

  var _baseEach;
  var hasRequired_baseEach;

  function require_baseEach () {
  	if (hasRequired_baseEach) return _baseEach;
  	hasRequired_baseEach = 1;
  	var baseForOwn = require_baseForOwn(),
  	    createBaseEach = require_createBaseEach();

  	/**
  	 * The base implementation of `_.forEach` without support for iteratee shorthands.
  	 *
  	 * @private
  	 * @param {Array|Object} collection The collection to iterate over.
  	 * @param {Function} iteratee The function invoked per iteration.
  	 * @returns {Array|Object} Returns `collection`.
  	 */
  	var baseEach = createBaseEach(baseForOwn);

  	_baseEach = baseEach;
  	return _baseEach;
  }

  var _baseAggregator;
  var hasRequired_baseAggregator;

  function require_baseAggregator () {
  	if (hasRequired_baseAggregator) return _baseAggregator;
  	hasRequired_baseAggregator = 1;
  	var baseEach = require_baseEach();

  	/**
  	 * Aggregates elements of `collection` on `accumulator` with keys transformed
  	 * by `iteratee` and values set by `setter`.
  	 *
  	 * @private
  	 * @param {Array|Object} collection The collection to iterate over.
  	 * @param {Function} setter The function to set `accumulator` values.
  	 * @param {Function} iteratee The iteratee to transform keys.
  	 * @param {Object} accumulator The initial aggregated object.
  	 * @returns {Function} Returns `accumulator`.
  	 */
  	function baseAggregator(collection, setter, iteratee, accumulator) {
  	  baseEach(collection, function(value, key, collection) {
  	    setter(accumulator, value, iteratee(value), collection);
  	  });
  	  return accumulator;
  	}

  	_baseAggregator = baseAggregator;
  	return _baseAggregator;
  }

  var _createAggregator;
  var hasRequired_createAggregator;

  function require_createAggregator () {
  	if (hasRequired_createAggregator) return _createAggregator;
  	hasRequired_createAggregator = 1;
  	var arrayAggregator = require_arrayAggregator(),
  	    baseAggregator = require_baseAggregator(),
  	    baseIteratee = require_baseIteratee(),
  	    isArray = requireIsArray();

  	/**
  	 * Creates a function like `_.groupBy`.
  	 *
  	 * @private
  	 * @param {Function} setter The function to set accumulator values.
  	 * @param {Function} [initializer] The accumulator object initializer.
  	 * @returns {Function} Returns the new aggregator function.
  	 */
  	function createAggregator(setter, initializer) {
  	  return function(collection, iteratee) {
  	    var func = isArray(collection) ? arrayAggregator : baseAggregator,
  	        accumulator = initializer ? initializer() : {};

  	    return func(collection, setter, baseIteratee(iteratee, 2), accumulator);
  	  };
  	}

  	_createAggregator = createAggregator;
  	return _createAggregator;
  }

  var groupBy_1;
  var hasRequiredGroupBy;

  function requireGroupBy () {
  	if (hasRequiredGroupBy) return groupBy_1;
  	hasRequiredGroupBy = 1;
  	var baseAssignValue = require_baseAssignValue(),
  	    createAggregator = require_createAggregator();

  	/** Used for built-in method references. */
  	var objectProto = Object.prototype;

  	/** Used to check objects for own properties. */
  	var hasOwnProperty = objectProto.hasOwnProperty;

  	/**
  	 * Creates an object composed of keys generated from the results of running
  	 * each element of `collection` thru `iteratee`. The order of grouped values
  	 * is determined by the order they occur in `collection`. The corresponding
  	 * value of each key is an array of elements responsible for generating the
  	 * key. The iteratee is invoked with one argument: (value).
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 0.1.0
  	 * @category Collection
  	 * @param {Array|Object} collection The collection to iterate over.
  	 * @param {Function} [iteratee=_.identity] The iteratee to transform keys.
  	 * @returns {Object} Returns the composed aggregate object.
  	 * @example
  	 *
  	 * _.groupBy([6.1, 4.2, 6.3], Math.floor);
  	 * // => { '4': [4.2], '6': [6.1, 6.3] }
  	 *
  	 * // The `_.property` iteratee shorthand.
  	 * _.groupBy(['one', 'two', 'three'], 'length');
  	 * // => { '3': ['one', 'two'], '5': ['three'] }
  	 */
  	var groupBy = createAggregator(function(result, value, key) {
  	  if (hasOwnProperty.call(result, key)) {
  	    result[key].push(value);
  	  } else {
  	    baseAssignValue(result, key, [value]);
  	  }
  	});

  	groupBy_1 = groupBy;
  	return groupBy_1;
  }

  var groupByExports = requireGroupBy();
  var groupBy = /*@__PURE__*/getDefaultExportFromCjs(groupByExports);

  function groupByAsMap(arr, getter) {
    return arr.reduce(function (obj, item) {
      var groupKey = get$2(item, getter);
      if (!obj.has(groupKey)) {
        obj.set(groupKey, []);
      }
      obj.set(groupKey, obj.get(groupKey).concat([item]));
      return obj;
    }, new Map());
  }

  var mapValues_1;
  var hasRequiredMapValues;

  function requireMapValues () {
  	if (hasRequiredMapValues) return mapValues_1;
  	hasRequiredMapValues = 1;
  	var baseAssignValue = require_baseAssignValue(),
  	    baseForOwn = require_baseForOwn(),
  	    baseIteratee = require_baseIteratee();

  	/**
  	 * Creates an object with the same keys as `object` and values generated
  	 * by running each own enumerable string keyed property of `object` thru
  	 * `iteratee`. The iteratee is invoked with three arguments:
  	 * (value, key, object).
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 2.4.0
  	 * @category Object
  	 * @param {Object} object The object to iterate over.
  	 * @param {Function} [iteratee=_.identity] The function invoked per iteration.
  	 * @returns {Object} Returns the new mapped object.
  	 * @see _.mapKeys
  	 * @example
  	 *
  	 * var users = {
  	 *   'fred':    { 'user': 'fred',    'age': 40 },
  	 *   'pebbles': { 'user': 'pebbles', 'age': 1 }
  	 * };
  	 *
  	 * _.mapValues(users, function(o) { return o.age; });
  	 * // => { 'fred': 40, 'pebbles': 1 } (iteration order is not guaranteed)
  	 *
  	 * // The `_.property` iteratee shorthand.
  	 * _.mapValues(users, 'age');
  	 * // => { 'fred': 40, 'pebbles': 1 } (iteration order is not guaranteed)
  	 */
  	function mapValues(object, iteratee) {
  	  var result = {};
  	  iteratee = baseIteratee(iteratee, 3);

  	  baseForOwn(object, function(value, key, object) {
  	    baseAssignValue(result, key, iteratee(value, key, object));
  	  });
  	  return result;
  	}

  	mapValues_1 = mapValues;
  	return mapValues_1;
  }

  var mapValuesExports = requireMapValues();
  var mapValues = /*@__PURE__*/getDefaultExportFromCjs(mapValuesExports);

  var flatten_1;
  var hasRequiredFlatten;

  function requireFlatten () {
  	if (hasRequiredFlatten) return flatten_1;
  	hasRequiredFlatten = 1;
  	var baseFlatten = require_baseFlatten();

  	/**
  	 * Flattens `array` a single level deep.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 0.1.0
  	 * @category Array
  	 * @param {Array} array The array to flatten.
  	 * @returns {Array} Returns the new flattened array.
  	 * @example
  	 *
  	 * _.flatten([1, [2, [3, [4]], 5]]);
  	 * // => [1, 2, [3, [4]], 5]
  	 */
  	function flatten(array) {
  	  var length = array == null ? 0 : array.length;
  	  return length ? baseFlatten(array, 1) : [];
  	}

  	flatten_1 = flatten;
  	return flatten_1;
  }

  var flattenExports = requireFlatten();
  var flatten = /*@__PURE__*/getDefaultExportFromCjs(flattenExports);

  var keyBy_1;
  var hasRequiredKeyBy;

  function requireKeyBy () {
  	if (hasRequiredKeyBy) return keyBy_1;
  	hasRequiredKeyBy = 1;
  	var baseAssignValue = require_baseAssignValue(),
  	    createAggregator = require_createAggregator();

  	/**
  	 * Creates an object composed of keys generated from the results of running
  	 * each element of `collection` thru `iteratee`. The corresponding value of
  	 * each key is the last element responsible for generating the key. The
  	 * iteratee is invoked with one argument: (value).
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 4.0.0
  	 * @category Collection
  	 * @param {Array|Object} collection The collection to iterate over.
  	 * @param {Function} [iteratee=_.identity] The iteratee to transform keys.
  	 * @returns {Object} Returns the composed aggregate object.
  	 * @example
  	 *
  	 * var array = [
  	 *   { 'dir': 'left', 'code': 97 },
  	 *   { 'dir': 'right', 'code': 100 }
  	 * ];
  	 *
  	 * _.keyBy(array, function(o) {
  	 *   return String.fromCharCode(o.code);
  	 * });
  	 * // => { 'a': { 'dir': 'left', 'code': 97 }, 'd': { 'dir': 'right', 'code': 100 } }
  	 *
  	 * _.keyBy(array, 'dir');
  	 * // => { 'left': { 'dir': 'left', 'code': 97 }, 'right': { 'dir': 'right', 'code': 100 } }
  	 */
  	var keyBy = createAggregator(function(result, value, key) {
  	  baseAssignValue(result, key, value);
  	});

  	keyBy_1 = keyBy;
  	return keyBy_1;
  }

  var keyByExports = requireKeyBy();
  var keyBy = /*@__PURE__*/getDefaultExportFromCjs(keyByExports);

  /**
   * dimensions validator
   *
   * @param {array} dimensions
   */

  function validateMapperDefinition(dimensions) {
    if (!Array.isArray(dimensions)) {
      throw new RawGraphsError("dimesions must be an array");
    }
    if (dimensions.length === 0) {
      throw new RawGraphsError("empty dimensions");
    }
  }
  function validateDeclarativeMapperDefinition(dimensions) {
    if (dimensions.length === 0) {
      throw new RawGraphsError("empty dimensions");
    }
    var getters = dimensions.filter(function (d) {
      return d.operation === "get";
    });
    var grouperTypes = ["rollup", "rollups"];
    var grouperDimension = dimensions.filter(function (d) {
      return grouperTypes.indexOf(d.operation) !== -1;
    });
    if (grouperDimension.length > 1) {
      throw new RawGraphsError("only one operation among " + grouperTypes.join(",") + " is allowed");
    }
    if (getters.length === 0 && !grouperDimension.length) {
      throw new RawGraphsError("at least one get operation must be present in a dimension set, or an operation among " + grouperTypes.join(",") + " must be specified");
    }
    if (getters.length > 0 && grouperDimension.length) {
      throw new RawGraphsError("'" + grouperDimension[0].operation + "' operation was specified, you cannot define other get operations");
    }
  }

  /**
   * mapping validator
   *
   * @param {array} mapper definition
   * @param {object} mapping configuration
   * @param {object} types column datatypes
   *
   */

  function validateMapping(dimensions, _mapping, types) {
    //mapping values must be column names
    var mapping = mapValues(_mapping, function (v) {
      return _extends({}, v, {
        value: Array.isArray(v.value) ? v.value : isString(v.value) ? [v.value] : []
      });
    });
    var dimensionsById = keyBy(dimensions, "id");

    // validating that all required dimensions are provided to mapping
    var requiredDimensions = dimensions.filter(function (d) {
      return d.required;
    }).map(function (d) {
      return d.id;
    }).sort();
    var providedDimensions = Object.keys(mapping).filter(function (k) {
      return get$2(mapping[k], "value") && mapping[k].value.length > 0;
    }).sort();
    var missing = difference(requiredDimensions, providedDimensions);
    var errors = [];
    if (missing.length > 0) {
      var err = "Some required dimensions were not mapped. Missing ids are: " + missing.join(", ");
      errors.push(err);
    }

    // validating that provided dimensions are mapped to correct types ("validTypes" attibute of dimension)
    // validating multiple attribute
    providedDimensions.forEach(function (d) {
      var values = mapping[d].value || [];
      var dim = dimensionsById[d];
      var validTypes = get$2(dim, "validTypes");
      if (validTypes && types) {
        validTypes = Array.isArray(validTypes) ? validTypes : [validTypes];
        validTypes = validTypes.map(function (item) {
          return item.toLowerCase();
        });
        values.forEach(function (v) {
          var type = getTypeName(types[v]);
          if (validTypes && validTypes.indexOf(type.toLowerCase()) === -1) {
            errors.push("Invalid type: column " + v + " of type " + type + " cannot be used on dimension with id " + d + ", accepting " + validTypes.join(", "));
          }
        });
      }
      var multiple = get$2(dim, "multiple", false);
      if (!multiple && values && values.length > 1) {
        errors.push("dimension " + d + " does not support multiple columns in mapping");
      }
      var minValues = get$2(dim, "minValues");
      if (minValues !== undefined && (!values || values.length < minValues)) {
        errors.push("dimension " + d + " requires at least " + minValues + " columns in mappung");
      }
      var maxValues = get$2(dim, "maxValues");
      if (maxValues !== undefined && (!values || values.length > maxValues)) {
        errors.push("dimension " + d + " accepts at most " + maxValues + " columns in mappung");
      }
    });

    // #TODO: [future] if using registered functions check for existence
    // #TODO: [future] if using expressions check for existence
    // #TODO: check for multiple, minValues, maxValues

    if (errors.length) {
      throw new RawGraphsError(errors.join("\n"));
    }
  }
  function annotateMapping(dimensions, _mapping, types) {
    var dimensionsById = keyBy(dimensions, "id");
    var mapping = {};
    var dimensionsIds = Object.keys(dimensionsById);
    Object.keys(_mapping).forEach(function (id) {
      mapping[id] = _extends({}, _mapping[id]);
      var dim = dimensionsById[id];
      //dimension not mapped: set value to empty
      if (!mapping[id].value || mapping[id].value === undefined) {
        mapping[id].value = [];
      } else {
        //not-multiple values back to scalar
        if (!dim.multiple) {
          var v = Array.isArray(mapping[id].value) ? mapping[id].value[0] : mapping[id].value;
          mapping[id].value = v;
          if (dim.aggregation) {
            var aggregationConfig = get$2(mapping[id], "config.aggregation", []);
            var aggregationForDimension = Array.isArray(aggregationConfig) ? aggregationConfig[0] : aggregationConfig;
            mapping[id].config = _extends({}, mapping[id].config || {}, {
              aggregation: aggregationForDimension
            });
          }

          //setting data type
          mapping[id].dataType = get$2(types, v);
        } else {
          //setting data types for multiple dimensions
          mapping[id].dataType = mapping[id].value.map(function (v) {
            return get$2(types, v);
          });
        }
      }
    });
    dimensionsIds.forEach(function (dimId) {
      if (!mapping[dimId]) {
        mapping[dimId] = {
          value: dimensionsById[dimId].multiple ? [] : undefined
        };
      }
    });
    return mapping;
  }
  function hydrateProxies(dimensions, mapping) {
    var m = mapValues(mapping, function (v) {
      return _extends({}, v, {
        value: Array.isArray(v.value) ? v.value : [v.value]
      });
    });
    var proxiesDimensions = dimensions.filter(function (dim) {
      return dim.operation === "proxy";
    });
    proxiesDimensions.forEach(function (dimension) {
      var targets = get$2(dimension, "targets");
      if (!targets) {
        return;
      }
      var targetDimensions = Object.keys(targets);
      targetDimensions.forEach(function (targetDimensionId) {
        var targetsMap = targets[targetDimensionId];
        //should be an obj with keys as target expressions and values as source expressions
        Object.keys(targetsMap).forEach(function (targetExpression) {
          var sourceExpression = targetsMap[targetExpression];
          var value = get$2(mapping, "[" + dimension.id + "][" + sourceExpression + "]");
          if (!m[targetDimensionId]) {
            m[targetDimensionId] = {};
          }
          set$2(m[targetDimensionId], targetExpression, value);
        });
      });
    });
    return m;
  }
  function arrayGetter(names) {
    if (Array.isArray(names)) {
      return names.length === 1 ? function (item) {
        return get$2(item, names[0]);
      } : function (item) {
        return names.map(function (name) {
          return get$2(item, name);
        });
      };
    }
    return function (item) {
      return get$2(item, names);
    };
  }

  /**
   * mapper generator
   *
   * @param {array} dimensions mapper definition
   * @param {object} mapping mapping configuration
   * @param {types} types column types
   * @return {function} the mapper function
   */

  // #TODO: REFACTOR
  function makeMapper(dimensionsWithOperations, _mapping, types) {
    validateDeclarativeMapperDefinition(dimensionsWithOperations);
    var mapping = hydrateProxies(dimensionsWithOperations, _mapping);
    validateMapping(dimensionsWithOperations, mapping, types);
    mapping = mapValues(_mapping, function (v) {
      return _extends({}, v, {
        value: Array.isArray(v.value) ? v.value : isString(v.value) ? [v.value] : []
      });
    });
    var mappingValues = mapValues(mapping, function (v) {
      return v.value;
    });
    var mappingConfigs = mapValues(mapping, function (v) {
      return get$2(v, "config");
    });
    var getDimensions = dimensionsWithOperations.filter(function (d) {
      return d.operation === "get" && mappingValues[d.id] !== undefined;
    }).map(function (g) {
      return g.id;
    });
    var groupAggregateDimension = get$2(find$1(dimensionsWithOperations, function (d) {
      return d.operation === "groupAggregate" && mappingValues[d.id] !== undefined;
    }), "id");
    var groupByDimension = get$2(find$1(dimensionsWithOperations, function (d) {
      return d.operation === "groupBy" && mappingValues[d.id] !== undefined;
    }), "id");
    var groupDimension = get$2(find$1(dimensionsWithOperations, function (d) {
      return d.operation === "group" && mappingValues[d.id] !== undefined;
    }), "id");
    var groupsDimension = get$2(find$1(dimensionsWithOperations, function (d) {
      return d.operation === "groups" && mappingValues[d.id] !== undefined;
    }), "id");
    var rollupDimension = get$2(find$1(dimensionsWithOperations, function (d) {
      return d.operation === "rollup" && mappingValues[d.id] !== undefined;
    }), "id");
    var rollupsDimension = get$2(find$1(dimensionsWithOperations, function (d) {
      return d.operation === "rollups" && mappingValues[d.id] !== undefined;
    }), "id");
    var rollupLeafDimension = get$2(find$1(dimensionsWithOperations, function (d) {
      return d.operation === "rollupLeaf" && mappingValues[d.id] !== undefined;
    }), "id");

    //#TODO ... is this still needed?
    get$2(find$1(dimensionsWithOperations, function (d) {
      return d.operation === "hierarchy" && mappingValues[d.id] !== undefined;
    }), "id");

    //#TODO: TAKE IN ACCOUNT GROUP AGGREGATE DUE TO FORMATS
    getDimensions.filter(function (id) {
      return get$2(mappingConfigs[id], "format");
    });
    var candidateGroupers = [groupByDimension, groupDimension, groupsDimension, rollupDimension, rollupsDimension].filter(function (x) {
      return !!x;
    });
    if (candidateGroupers.length > 1) {
      throw new RawGraphsError("only one of these operations is allowed in a mapper definition: 'group', 'groups', 'groupBy', 'rollup', 'rollups'");
    }
    var grouperDimension;
    if (candidateGroupers.length) {
      grouperDimension = candidateGroupers[0];
    }
    var rollupGrouperDimension = rollupDimension || rollupsDimension;
    return function (data) {
      if (!data) {
        return;
      }
      var tabularData;

      //apply grouping operations if any
      if (groupAggregateDimension) {
        // #todo: this is complex. allow only strings in this case
        var identifiers = flatten([mappingValues[groupAggregateDimension]]);
        var dataGroups = groupBy(data, function (row) {
          var labelPieces = identifiers.map(function (x) {
            return get$2(row, x);
          });
          return JSON.stringify(labelPieces);
        });
        tabularData = Object.keys(dataGroups).map(function (label) {
          var item = {};
          var group = dataGroups[label];
          item[groupAggregateDimension] = JSON.parse(label);
          if (item[groupAggregateDimension].length === 1) {
            item[groupAggregateDimension] = item[groupAggregateDimension][0];
          }
          getDimensions.forEach(function (getter) {
            var getterColumn = mappingValues[getter];
            //#GET HERE
            var getterFunction = arrayGetter(getterColumn);
            var allData = group.map(function (d) {
              return getterFunction(d);
            });
            var getterInAggregator = identifiers.indexOf(getterColumn) !== -1;
            var aggregator = get$2(mappingConfigs[getter], "aggregation", getterInAggregator ? function (data) {
              return data[0];
            } : function (data) {
              return data.length;
            });
            var aggregatorFunction = Array.isArray(getterColumn) && getterColumn.length > 1 ? getAggregatorArray(aggregator, getterColumn.length) : getAggregator(aggregator);
            item[getter] = aggregatorFunction(allData);
          });
          if (groupDimension || groupsDimension) {
            if (Array.isArray(mappingValues[groupDimension])) {
              item[groupDimension] = mappingValues[groupDimension].map(function (v) {
                return get$2(group[0], v);
              });
            } else {
              item[groupDimension] = get$2(group[0], mappingValues[groupDimension]);
            }
          }
          return item;
        });
      } else {
        var getterFunctionsById = getDimensions.reduce(function (acc, id) {
          acc[id] = arrayGetter(mappingValues[id]);
          return acc;
        }, {});
        var itemFiller = function itemFiller(row) {
          return mapValues(getterFunctionsById, function (f) {
            return f(row);
          });
        };
        tabularData = data.map(function (row) {
          var item = itemFiller(row);
          if (grouperDimension && mappingValues[grouperDimension]) {
            if (Array.isArray(mappingValues[grouperDimension])) {
              item[grouperDimension] = mappingValues[grouperDimension].map(function (v) {
                return get$2(row, v);
              });
            } else {
              item[grouperDimension] = get$2(row, mappingValues[grouperDimension]);
            }
          }
          // getter for rollup aggregation
          // notice that the name __leaf is used only internally.
          if (rollupGrouperDimension && mappingConfigs[rollupGrouperDimension] || rollupLeafDimension) {
            var rollupConfigAggregationTarget;
            if (rollupLeafDimension) {
              rollupConfigAggregationTarget = get$2(mappingValues, rollupLeafDimension);
            } else {
              rollupConfigAggregationTarget = get$2(mappingConfigs, "[" + rollupGrouperDimension + "].leafAggregation[1]");
            }
            var getterFunction = arrayGetter(rollupConfigAggregationTarget);
            item["__leaf"] = getterFunction(row);
          }
          return item;
        });
      }

      //#TODO
      //apply hierarchy operation if any
      // if (hierarchyDimension) {
      //   // ...
      // }

      if (grouperDimension) {
        if (groupByDimension) {
          return groupByAsMap(tabularData, groupByDimension);
        }
        var grouperDims = Array.isArray(mappingValues[grouperDimension]) ? mappingValues[grouperDimension] : [mappingValues[grouperDimension]];
        var grouperGetters = range(grouperDims.length).map(function (idx) {
          return function (item) {
            return item[grouperDimension][idx];
          };
        });
        if (groupDimension) {
          return group.apply(void 0, [tabularData].concat(grouperGetters));
        }
        if (groupsDimension) {
          return groups.apply(void 0, [tabularData].concat(grouperGetters));
        }
        if (rollupGrouperDimension) {
          var rollupAggregation = function rollupAggregation(v) {
            return v.length;
          };
          var aggregatorFunction;
          if (rollupLeafDimension) {
            var _ref = [get$2(mappingConfigs, "[" + rollupLeafDimension + "].aggregation"), get$2(mappingValues, rollupLeafDimension)],
              aggName = _ref[0],
              targetColumn = _ref[1];
            aggregatorFunction = Array.isArray(targetColumn) && targetColumn.length > 1 ? getAggregatorArray(aggName, targetColumn.length) : getAggregator(aggName);
          } else {
            var rollupConfigAggregation = get$2(mappingConfigs, "[" + rollupGrouperDimension + "].leafAggregation");
            if (rollupConfigAggregation) {
              if (!Array.isArray(rollupConfigAggregation) || rollupConfigAggregation.length !== 2) {
                throw new RawGraphsError("Rollup aggregation should be an array with aggregation function and target column");
              }
              var _aggName = rollupConfigAggregation[0],
                _targetColumn = rollupConfigAggregation[1];
              aggregatorFunction = Array.isArray(_targetColumn) && _targetColumn.length > 1 ? getAggregatorArray(_aggName, _targetColumn.length) : getAggregator(_aggName);
            }
          }
          if (aggregatorFunction) {
            var leafGetter = arrayGetter("__leaf");
            var wrappedAggregatorFunction = function wrappedAggregatorFunction(items) {
              return aggregatorFunction(items.map(leafGetter));
            };
            rollupAggregation = wrappedAggregatorFunction;
          }
          var finalRollupFunction = rollupDimension ? rollup : rollups;
          return finalRollupFunction.apply(void 0, [tabularData, rollupAggregation].concat(grouperGetters));
        }
      }
      return tabularData;
    };
  }

  var _baseIsDate;
  var hasRequired_baseIsDate;

  function require_baseIsDate () {
  	if (hasRequired_baseIsDate) return _baseIsDate;
  	hasRequired_baseIsDate = 1;
  	var baseGetTag = require_baseGetTag(),
  	    isObjectLike = requireIsObjectLike();

  	/** `Object#toString` result references. */
  	var dateTag = '[object Date]';

  	/**
  	 * The base implementation of `_.isDate` without Node.js optimizations.
  	 *
  	 * @private
  	 * @param {*} value The value to check.
  	 * @returns {boolean} Returns `true` if `value` is a date object, else `false`.
  	 */
  	function baseIsDate(value) {
  	  return isObjectLike(value) && baseGetTag(value) == dateTag;
  	}

  	_baseIsDate = baseIsDate;
  	return _baseIsDate;
  }

  var isDate_1;
  var hasRequiredIsDate;

  function requireIsDate () {
  	if (hasRequiredIsDate) return isDate_1;
  	hasRequiredIsDate = 1;
  	var baseIsDate = require_baseIsDate(),
  	    baseUnary = require_baseUnary(),
  	    nodeUtil = require_nodeUtil();

  	/* Node.js helper references. */
  	var nodeIsDate = nodeUtil && nodeUtil.isDate;

  	/**
  	 * Checks if `value` is classified as a `Date` object.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 0.1.0
  	 * @category Lang
  	 * @param {*} value The value to check.
  	 * @returns {boolean} Returns `true` if `value` is a date object, else `false`.
  	 * @example
  	 *
  	 * _.isDate(new Date);
  	 * // => true
  	 *
  	 * _.isDate('Mon April 23 2012');
  	 * // => false
  	 */
  	var isDate = nodeIsDate ? baseUnary(nodeIsDate) : baseIsDate;

  	isDate_1 = isDate;
  	return isDate_1;
  }

  var isDateExports = requireIsDate();
  var isDate = /*@__PURE__*/getDefaultExportFromCjs(isDateExports);

  var _isNaN;
  var hasRequired_isNaN;

  function require_isNaN () {
  	if (hasRequired_isNaN) return _isNaN;
  	hasRequired_isNaN = 1;
  	var isNumber = requireIsNumber();

  	/**
  	 * Checks if `value` is `NaN`.
  	 *
  	 * **Note:** This method is based on
  	 * [`Number.isNaN`](https://mdn.io/Number/isNaN) and is not the same as
  	 * global [`isNaN`](https://mdn.io/isNaN) which returns `true` for
  	 * `undefined` and other non-number values.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 0.1.0
  	 * @category Lang
  	 * @param {*} value The value to check.
  	 * @returns {boolean} Returns `true` if `value` is `NaN`, else `false`.
  	 * @example
  	 *
  	 * _.isNaN(NaN);
  	 * // => true
  	 *
  	 * _.isNaN(new Number(NaN));
  	 * // => true
  	 *
  	 * isNaN(undefined);
  	 * // => true
  	 *
  	 * _.isNaN(undefined);
  	 * // => false
  	 */
  	function isNaN(value) {
  	  // An `NaN` primitive is the only value that is not equal to itself.
  	  // Perform the `toStringTag` check first to avoid errors with some
  	  // ActiveX objects in IE.
  	  return isNumber(value) && value != +value;
  	}

  	_isNaN = isNaN;
  	return _isNaN;
  }

  var _isNaNExports = require_isNaN();
  var isNaN$1 = /*@__PURE__*/getDefaultExportFromCjs(_isNaNExports);

  var maxBy_1;
  var hasRequiredMaxBy;

  function requireMaxBy () {
  	if (hasRequiredMaxBy) return maxBy_1;
  	hasRequiredMaxBy = 1;
  	var baseExtremum = require_baseExtremum(),
  	    baseGt = require_baseGt(),
  	    baseIteratee = require_baseIteratee();

  	/**
  	 * This method is like `_.max` except that it accepts `iteratee` which is
  	 * invoked for each element in `array` to generate the criterion by which
  	 * the value is ranked. The iteratee is invoked with one argument: (value).
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 4.0.0
  	 * @category Math
  	 * @param {Array} array The array to iterate over.
  	 * @param {Function} [iteratee=_.identity] The iteratee invoked per element.
  	 * @returns {*} Returns the maximum value.
  	 * @example
  	 *
  	 * var objects = [{ 'n': 1 }, { 'n': 2 }];
  	 *
  	 * _.maxBy(objects, function(o) { return o.n; });
  	 * // => { 'n': 2 }
  	 *
  	 * // The `_.property` iteratee shorthand.
  	 * _.maxBy(objects, 'n');
  	 * // => { 'n': 2 }
  	 */
  	function maxBy(array, iteratee) {
  	  return (array && array.length)
  	    ? baseExtremum(array, baseIteratee(iteratee, 2), baseGt)
  	    : undefined;
  	}

  	maxBy_1 = maxBy;
  	return maxBy_1;
  }

  var maxByExports = requireMaxBy();
  var maxBy = /*@__PURE__*/getDefaultExportFromCjs(maxByExports);

  const t0 = new Date, t1 = new Date;

  function timeInterval(floori, offseti, count, field) {

    function interval(date) {
      return floori(date = arguments.length === 0 ? new Date : new Date(+date)), date;
    }

    interval.floor = (date) => {
      return floori(date = new Date(+date)), date;
    };

    interval.ceil = (date) => {
      return floori(date = new Date(date - 1)), offseti(date, 1), floori(date), date;
    };

    interval.round = (date) => {
      const d0 = interval(date), d1 = interval.ceil(date);
      return date - d0 < d1 - date ? d0 : d1;
    };

    interval.offset = (date, step) => {
      return offseti(date = new Date(+date), step == null ? 1 : Math.floor(step)), date;
    };

    interval.range = (start, stop, step) => {
      const range = [];
      start = interval.ceil(start);
      step = step == null ? 1 : Math.floor(step);
      if (!(start < stop) || !(step > 0)) return range; // also handles Invalid Date
      let previous;
      do range.push(previous = new Date(+start)), offseti(start, step), floori(start);
      while (previous < start && start < stop);
      return range;
    };

    interval.filter = (test) => {
      return timeInterval((date) => {
        if (date >= date) while (floori(date), !test(date)) date.setTime(date - 1);
      }, (date, step) => {
        if (date >= date) {
          if (step < 0) while (++step <= 0) {
            while (offseti(date, -1), !test(date)) {} // eslint-disable-line no-empty
          } else while (--step >= 0) {
            while (offseti(date, 1), !test(date)) {} // eslint-disable-line no-empty
          }
        }
      });
    };

    if (count) {
      interval.count = (start, end) => {
        t0.setTime(+start), t1.setTime(+end);
        floori(t0), floori(t1);
        return Math.floor(count(t0, t1));
      };

      interval.every = (step) => {
        step = Math.floor(step);
        return !isFinite(step) || !(step > 0) ? null
            : !(step > 1) ? interval
            : interval.filter(field
                ? (d) => field(d) % step === 0
                : (d) => interval.count(0, d) % step === 0);
      };
    }

    return interval;
  }

  const durationSecond = 1000;
  const durationMinute = durationSecond * 60;
  const durationHour = durationMinute * 60;
  const durationDay = durationHour * 24;
  const durationWeek = durationDay * 7;

  const timeDay = timeInterval(
    date => date.setHours(0, 0, 0, 0),
    (date, step) => date.setDate(date.getDate() + step),
    (start, end) => (end - start - (end.getTimezoneOffset() - start.getTimezoneOffset()) * durationMinute) / durationDay,
    date => date.getDate() - 1
  );

  timeDay.range;

  const utcDay = timeInterval((date) => {
    date.setUTCHours(0, 0, 0, 0);
  }, (date, step) => {
    date.setUTCDate(date.getUTCDate() + step);
  }, (start, end) => {
    return (end - start) / durationDay;
  }, (date) => {
    return date.getUTCDate() - 1;
  });

  utcDay.range;

  const unixDay = timeInterval((date) => {
    date.setUTCHours(0, 0, 0, 0);
  }, (date, step) => {
    date.setUTCDate(date.getUTCDate() + step);
  }, (start, end) => {
    return (end - start) / durationDay;
  }, (date) => {
    return Math.floor(date / durationDay);
  });

  unixDay.range;

  function timeWeekday(i) {
    return timeInterval((date) => {
      date.setDate(date.getDate() - (date.getDay() + 7 - i) % 7);
      date.setHours(0, 0, 0, 0);
    }, (date, step) => {
      date.setDate(date.getDate() + step * 7);
    }, (start, end) => {
      return (end - start - (end.getTimezoneOffset() - start.getTimezoneOffset()) * durationMinute) / durationWeek;
    });
  }

  const timeSunday = timeWeekday(0);
  const timeMonday = timeWeekday(1);
  const timeTuesday = timeWeekday(2);
  const timeWednesday = timeWeekday(3);
  const timeThursday = timeWeekday(4);
  const timeFriday = timeWeekday(5);
  const timeSaturday = timeWeekday(6);

  timeSunday.range;
  timeMonday.range;
  timeTuesday.range;
  timeWednesday.range;
  timeThursday.range;
  timeFriday.range;
  timeSaturday.range;

  function utcWeekday(i) {
    return timeInterval((date) => {
      date.setUTCDate(date.getUTCDate() - (date.getUTCDay() + 7 - i) % 7);
      date.setUTCHours(0, 0, 0, 0);
    }, (date, step) => {
      date.setUTCDate(date.getUTCDate() + step * 7);
    }, (start, end) => {
      return (end - start) / durationWeek;
    });
  }

  const utcSunday = utcWeekday(0);
  const utcMonday = utcWeekday(1);
  const utcTuesday = utcWeekday(2);
  const utcWednesday = utcWeekday(3);
  const utcThursday = utcWeekday(4);
  const utcFriday = utcWeekday(5);
  const utcSaturday = utcWeekday(6);

  utcSunday.range;
  utcMonday.range;
  utcTuesday.range;
  utcWednesday.range;
  utcThursday.range;
  utcFriday.range;
  utcSaturday.range;

  const timeYear = timeInterval((date) => {
    date.setMonth(0, 1);
    date.setHours(0, 0, 0, 0);
  }, (date, step) => {
    date.setFullYear(date.getFullYear() + step);
  }, (start, end) => {
    return end.getFullYear() - start.getFullYear();
  }, (date) => {
    return date.getFullYear();
  });

  // An optimized implementation for this simple case.
  timeYear.every = (k) => {
    return !isFinite(k = Math.floor(k)) || !(k > 0) ? null : timeInterval((date) => {
      date.setFullYear(Math.floor(date.getFullYear() / k) * k);
      date.setMonth(0, 1);
      date.setHours(0, 0, 0, 0);
    }, (date, step) => {
      date.setFullYear(date.getFullYear() + step * k);
    });
  };

  timeYear.range;

  const utcYear = timeInterval((date) => {
    date.setUTCMonth(0, 1);
    date.setUTCHours(0, 0, 0, 0);
  }, (date, step) => {
    date.setUTCFullYear(date.getUTCFullYear() + step);
  }, (start, end) => {
    return end.getUTCFullYear() - start.getUTCFullYear();
  }, (date) => {
    return date.getUTCFullYear();
  });

  // An optimized implementation for this simple case.
  utcYear.every = (k) => {
    return !isFinite(k = Math.floor(k)) || !(k > 0) ? null : timeInterval((date) => {
      date.setUTCFullYear(Math.floor(date.getUTCFullYear() / k) * k);
      date.setUTCMonth(0, 1);
      date.setUTCHours(0, 0, 0, 0);
    }, (date, step) => {
      date.setUTCFullYear(date.getUTCFullYear() + step * k);
    });
  };

  utcYear.range;

  function localDate(d) {
    if (0 <= d.y && d.y < 100) {
      var date = new Date(-1, d.m, d.d, d.H, d.M, d.S, d.L);
      date.setFullYear(d.y);
      return date;
    }
    return new Date(d.y, d.m, d.d, d.H, d.M, d.S, d.L);
  }

  function utcDate(d) {
    if (0 <= d.y && d.y < 100) {
      var date = new Date(Date.UTC(-1, d.m, d.d, d.H, d.M, d.S, d.L));
      date.setUTCFullYear(d.y);
      return date;
    }
    return new Date(Date.UTC(d.y, d.m, d.d, d.H, d.M, d.S, d.L));
  }

  function newDate(y, m, d) {
    return {y: y, m: m, d: d, H: 0, M: 0, S: 0, L: 0};
  }

  function formatLocale$1(locale) {
    var locale_dateTime = locale.dateTime,
        locale_date = locale.date,
        locale_time = locale.time,
        locale_periods = locale.periods,
        locale_weekdays = locale.days,
        locale_shortWeekdays = locale.shortDays,
        locale_months = locale.months,
        locale_shortMonths = locale.shortMonths;

    var periodRe = formatRe(locale_periods),
        periodLookup = formatLookup(locale_periods),
        weekdayRe = formatRe(locale_weekdays),
        weekdayLookup = formatLookup(locale_weekdays),
        shortWeekdayRe = formatRe(locale_shortWeekdays),
        shortWeekdayLookup = formatLookup(locale_shortWeekdays),
        monthRe = formatRe(locale_months),
        monthLookup = formatLookup(locale_months),
        shortMonthRe = formatRe(locale_shortMonths),
        shortMonthLookup = formatLookup(locale_shortMonths);

    var formats = {
      "a": formatShortWeekday,
      "A": formatWeekday,
      "b": formatShortMonth,
      "B": formatMonth,
      "c": null,
      "d": formatDayOfMonth,
      "e": formatDayOfMonth,
      "f": formatMicroseconds,
      "g": formatYearISO,
      "G": formatFullYearISO,
      "H": formatHour24,
      "I": formatHour12,
      "j": formatDayOfYear,
      "L": formatMilliseconds,
      "m": formatMonthNumber,
      "M": formatMinutes,
      "p": formatPeriod,
      "q": formatQuarter,
      "Q": formatUnixTimestamp,
      "s": formatUnixTimestampSeconds,
      "S": formatSeconds,
      "u": formatWeekdayNumberMonday,
      "U": formatWeekNumberSunday,
      "V": formatWeekNumberISO,
      "w": formatWeekdayNumberSunday,
      "W": formatWeekNumberMonday,
      "x": null,
      "X": null,
      "y": formatYear,
      "Y": formatFullYear,
      "Z": formatZone,
      "%": formatLiteralPercent
    };

    var utcFormats = {
      "a": formatUTCShortWeekday,
      "A": formatUTCWeekday,
      "b": formatUTCShortMonth,
      "B": formatUTCMonth,
      "c": null,
      "d": formatUTCDayOfMonth,
      "e": formatUTCDayOfMonth,
      "f": formatUTCMicroseconds,
      "g": formatUTCYearISO,
      "G": formatUTCFullYearISO,
      "H": formatUTCHour24,
      "I": formatUTCHour12,
      "j": formatUTCDayOfYear,
      "L": formatUTCMilliseconds,
      "m": formatUTCMonthNumber,
      "M": formatUTCMinutes,
      "p": formatUTCPeriod,
      "q": formatUTCQuarter,
      "Q": formatUnixTimestamp,
      "s": formatUnixTimestampSeconds,
      "S": formatUTCSeconds,
      "u": formatUTCWeekdayNumberMonday,
      "U": formatUTCWeekNumberSunday,
      "V": formatUTCWeekNumberISO,
      "w": formatUTCWeekdayNumberSunday,
      "W": formatUTCWeekNumberMonday,
      "x": null,
      "X": null,
      "y": formatUTCYear,
      "Y": formatUTCFullYear,
      "Z": formatUTCZone,
      "%": formatLiteralPercent
    };

    var parses = {
      "a": parseShortWeekday,
      "A": parseWeekday,
      "b": parseShortMonth,
      "B": parseMonth,
      "c": parseLocaleDateTime,
      "d": parseDayOfMonth,
      "e": parseDayOfMonth,
      "f": parseMicroseconds,
      "g": parseYear,
      "G": parseFullYear,
      "H": parseHour24,
      "I": parseHour24,
      "j": parseDayOfYear,
      "L": parseMilliseconds,
      "m": parseMonthNumber,
      "M": parseMinutes,
      "p": parsePeriod,
      "q": parseQuarter,
      "Q": parseUnixTimestamp,
      "s": parseUnixTimestampSeconds,
      "S": parseSeconds,
      "u": parseWeekdayNumberMonday,
      "U": parseWeekNumberSunday,
      "V": parseWeekNumberISO,
      "w": parseWeekdayNumberSunday,
      "W": parseWeekNumberMonday,
      "x": parseLocaleDate,
      "X": parseLocaleTime,
      "y": parseYear,
      "Y": parseFullYear,
      "Z": parseZone,
      "%": parseLiteralPercent
    };

    // These recursive directive definitions must be deferred.
    formats.x = newFormat(locale_date, formats);
    formats.X = newFormat(locale_time, formats);
    formats.c = newFormat(locale_dateTime, formats);
    utcFormats.x = newFormat(locale_date, utcFormats);
    utcFormats.X = newFormat(locale_time, utcFormats);
    utcFormats.c = newFormat(locale_dateTime, utcFormats);

    function newFormat(specifier, formats) {
      return function(date) {
        var string = [],
            i = -1,
            j = 0,
            n = specifier.length,
            c,
            pad,
            format;

        if (!(date instanceof Date)) date = new Date(+date);

        while (++i < n) {
          if (specifier.charCodeAt(i) === 37) {
            string.push(specifier.slice(j, i));
            if ((pad = pads[c = specifier.charAt(++i)]) != null) c = specifier.charAt(++i);
            else pad = c === "e" ? " " : "0";
            if (format = formats[c]) c = format(date, pad);
            string.push(c);
            j = i + 1;
          }
        }

        string.push(specifier.slice(j, i));
        return string.join("");
      };
    }

    function newParse(specifier, Z) {
      return function(string) {
        var d = newDate(1900, undefined, 1),
            i = parseSpecifier(d, specifier, string += "", 0),
            week, day;
        if (i != string.length) return null;

        // If a UNIX timestamp is specified, return it.
        if ("Q" in d) return new Date(d.Q);
        if ("s" in d) return new Date(d.s * 1000 + ("L" in d ? d.L : 0));

        // If this is utcParse, never use the local timezone.
        if (Z && !("Z" in d)) d.Z = 0;

        // The am-pm flag is 0 for AM, and 1 for PM.
        if ("p" in d) d.H = d.H % 12 + d.p * 12;

        // If the month was not specified, inherit from the quarter.
        if (d.m === undefined) d.m = "q" in d ? d.q : 0;

        // Convert day-of-week and week-of-year to day-of-year.
        if ("V" in d) {
          if (d.V < 1 || d.V > 53) return null;
          if (!("w" in d)) d.w = 1;
          if ("Z" in d) {
            week = utcDate(newDate(d.y, 0, 1)), day = week.getUTCDay();
            week = day > 4 || day === 0 ? utcMonday.ceil(week) : utcMonday(week);
            week = utcDay.offset(week, (d.V - 1) * 7);
            d.y = week.getUTCFullYear();
            d.m = week.getUTCMonth();
            d.d = week.getUTCDate() + (d.w + 6) % 7;
          } else {
            week = localDate(newDate(d.y, 0, 1)), day = week.getDay();
            week = day > 4 || day === 0 ? timeMonday.ceil(week) : timeMonday(week);
            week = timeDay.offset(week, (d.V - 1) * 7);
            d.y = week.getFullYear();
            d.m = week.getMonth();
            d.d = week.getDate() + (d.w + 6) % 7;
          }
        } else if ("W" in d || "U" in d) {
          if (!("w" in d)) d.w = "u" in d ? d.u % 7 : "W" in d ? 1 : 0;
          day = "Z" in d ? utcDate(newDate(d.y, 0, 1)).getUTCDay() : localDate(newDate(d.y, 0, 1)).getDay();
          d.m = 0;
          d.d = "W" in d ? (d.w + 6) % 7 + d.W * 7 - (day + 5) % 7 : d.w + d.U * 7 - (day + 6) % 7;
        }

        // If a time zone is specified, all fields are interpreted as UTC and then
        // offset according to the specified time zone.
        if ("Z" in d) {
          d.H += d.Z / 100 | 0;
          d.M += d.Z % 100;
          return utcDate(d);
        }

        // Otherwise, all fields are in local time.
        return localDate(d);
      };
    }

    function parseSpecifier(d, specifier, string, j) {
      var i = 0,
          n = specifier.length,
          m = string.length,
          c,
          parse;

      while (i < n) {
        if (j >= m) return -1;
        c = specifier.charCodeAt(i++);
        if (c === 37) {
          c = specifier.charAt(i++);
          parse = parses[c in pads ? specifier.charAt(i++) : c];
          if (!parse || ((j = parse(d, string, j)) < 0)) return -1;
        } else if (c != string.charCodeAt(j++)) {
          return -1;
        }
      }

      return j;
    }

    function parsePeriod(d, string, i) {
      var n = periodRe.exec(string.slice(i));
      return n ? (d.p = periodLookup.get(n[0].toLowerCase()), i + n[0].length) : -1;
    }

    function parseShortWeekday(d, string, i) {
      var n = shortWeekdayRe.exec(string.slice(i));
      return n ? (d.w = shortWeekdayLookup.get(n[0].toLowerCase()), i + n[0].length) : -1;
    }

    function parseWeekday(d, string, i) {
      var n = weekdayRe.exec(string.slice(i));
      return n ? (d.w = weekdayLookup.get(n[0].toLowerCase()), i + n[0].length) : -1;
    }

    function parseShortMonth(d, string, i) {
      var n = shortMonthRe.exec(string.slice(i));
      return n ? (d.m = shortMonthLookup.get(n[0].toLowerCase()), i + n[0].length) : -1;
    }

    function parseMonth(d, string, i) {
      var n = monthRe.exec(string.slice(i));
      return n ? (d.m = monthLookup.get(n[0].toLowerCase()), i + n[0].length) : -1;
    }

    function parseLocaleDateTime(d, string, i) {
      return parseSpecifier(d, locale_dateTime, string, i);
    }

    function parseLocaleDate(d, string, i) {
      return parseSpecifier(d, locale_date, string, i);
    }

    function parseLocaleTime(d, string, i) {
      return parseSpecifier(d, locale_time, string, i);
    }

    function formatShortWeekday(d) {
      return locale_shortWeekdays[d.getDay()];
    }

    function formatWeekday(d) {
      return locale_weekdays[d.getDay()];
    }

    function formatShortMonth(d) {
      return locale_shortMonths[d.getMonth()];
    }

    function formatMonth(d) {
      return locale_months[d.getMonth()];
    }

    function formatPeriod(d) {
      return locale_periods[+(d.getHours() >= 12)];
    }

    function formatQuarter(d) {
      return 1 + ~~(d.getMonth() / 3);
    }

    function formatUTCShortWeekday(d) {
      return locale_shortWeekdays[d.getUTCDay()];
    }

    function formatUTCWeekday(d) {
      return locale_weekdays[d.getUTCDay()];
    }

    function formatUTCShortMonth(d) {
      return locale_shortMonths[d.getUTCMonth()];
    }

    function formatUTCMonth(d) {
      return locale_months[d.getUTCMonth()];
    }

    function formatUTCPeriod(d) {
      return locale_periods[+(d.getUTCHours() >= 12)];
    }

    function formatUTCQuarter(d) {
      return 1 + ~~(d.getUTCMonth() / 3);
    }

    return {
      format: function(specifier) {
        var f = newFormat(specifier += "", formats);
        f.toString = function() { return specifier; };
        return f;
      },
      parse: function(specifier) {
        var p = newParse(specifier += "", false);
        p.toString = function() { return specifier; };
        return p;
      },
      utcFormat: function(specifier) {
        var f = newFormat(specifier += "", utcFormats);
        f.toString = function() { return specifier; };
        return f;
      },
      utcParse: function(specifier) {
        var p = newParse(specifier += "", true);
        p.toString = function() { return specifier; };
        return p;
      }
    };
  }

  var pads = {"-": "", "_": " ", "0": "0"},
      numberRe = /^\s*\d+/, // note: ignores next directive
      percentRe = /^%/,
      requoteRe = /[\\^$*+?|[\]().{}]/g;

  function pad(value, fill, width) {
    var sign = value < 0 ? "-" : "",
        string = (sign ? -value : value) + "",
        length = string.length;
    return sign + (length < width ? new Array(width - length + 1).join(fill) + string : string);
  }

  function requote(s) {
    return s.replace(requoteRe, "\\$&");
  }

  function formatRe(names) {
    return new RegExp("^(?:" + names.map(requote).join("|") + ")", "i");
  }

  function formatLookup(names) {
    return new Map(names.map((name, i) => [name.toLowerCase(), i]));
  }

  function parseWeekdayNumberSunday(d, string, i) {
    var n = numberRe.exec(string.slice(i, i + 1));
    return n ? (d.w = +n[0], i + n[0].length) : -1;
  }

  function parseWeekdayNumberMonday(d, string, i) {
    var n = numberRe.exec(string.slice(i, i + 1));
    return n ? (d.u = +n[0], i + n[0].length) : -1;
  }

  function parseWeekNumberSunday(d, string, i) {
    var n = numberRe.exec(string.slice(i, i + 2));
    return n ? (d.U = +n[0], i + n[0].length) : -1;
  }

  function parseWeekNumberISO(d, string, i) {
    var n = numberRe.exec(string.slice(i, i + 2));
    return n ? (d.V = +n[0], i + n[0].length) : -1;
  }

  function parseWeekNumberMonday(d, string, i) {
    var n = numberRe.exec(string.slice(i, i + 2));
    return n ? (d.W = +n[0], i + n[0].length) : -1;
  }

  function parseFullYear(d, string, i) {
    var n = numberRe.exec(string.slice(i, i + 4));
    return n ? (d.y = +n[0], i + n[0].length) : -1;
  }

  function parseYear(d, string, i) {
    var n = numberRe.exec(string.slice(i, i + 2));
    return n ? (d.y = +n[0] + (+n[0] > 68 ? 1900 : 2000), i + n[0].length) : -1;
  }

  function parseZone(d, string, i) {
    var n = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(string.slice(i, i + 6));
    return n ? (d.Z = n[1] ? 0 : -(n[2] + (n[3] || "00")), i + n[0].length) : -1;
  }

  function parseQuarter(d, string, i) {
    var n = numberRe.exec(string.slice(i, i + 1));
    return n ? (d.q = n[0] * 3 - 3, i + n[0].length) : -1;
  }

  function parseMonthNumber(d, string, i) {
    var n = numberRe.exec(string.slice(i, i + 2));
    return n ? (d.m = n[0] - 1, i + n[0].length) : -1;
  }

  function parseDayOfMonth(d, string, i) {
    var n = numberRe.exec(string.slice(i, i + 2));
    return n ? (d.d = +n[0], i + n[0].length) : -1;
  }

  function parseDayOfYear(d, string, i) {
    var n = numberRe.exec(string.slice(i, i + 3));
    return n ? (d.m = 0, d.d = +n[0], i + n[0].length) : -1;
  }

  function parseHour24(d, string, i) {
    var n = numberRe.exec(string.slice(i, i + 2));
    return n ? (d.H = +n[0], i + n[0].length) : -1;
  }

  function parseMinutes(d, string, i) {
    var n = numberRe.exec(string.slice(i, i + 2));
    return n ? (d.M = +n[0], i + n[0].length) : -1;
  }

  function parseSeconds(d, string, i) {
    var n = numberRe.exec(string.slice(i, i + 2));
    return n ? (d.S = +n[0], i + n[0].length) : -1;
  }

  function parseMilliseconds(d, string, i) {
    var n = numberRe.exec(string.slice(i, i + 3));
    return n ? (d.L = +n[0], i + n[0].length) : -1;
  }

  function parseMicroseconds(d, string, i) {
    var n = numberRe.exec(string.slice(i, i + 6));
    return n ? (d.L = Math.floor(n[0] / 1000), i + n[0].length) : -1;
  }

  function parseLiteralPercent(d, string, i) {
    var n = percentRe.exec(string.slice(i, i + 1));
    return n ? i + n[0].length : -1;
  }

  function parseUnixTimestamp(d, string, i) {
    var n = numberRe.exec(string.slice(i));
    return n ? (d.Q = +n[0], i + n[0].length) : -1;
  }

  function parseUnixTimestampSeconds(d, string, i) {
    var n = numberRe.exec(string.slice(i));
    return n ? (d.s = +n[0], i + n[0].length) : -1;
  }

  function formatDayOfMonth(d, p) {
    return pad(d.getDate(), p, 2);
  }

  function formatHour24(d, p) {
    return pad(d.getHours(), p, 2);
  }

  function formatHour12(d, p) {
    return pad(d.getHours() % 12 || 12, p, 2);
  }

  function formatDayOfYear(d, p) {
    return pad(1 + timeDay.count(timeYear(d), d), p, 3);
  }

  function formatMilliseconds(d, p) {
    return pad(d.getMilliseconds(), p, 3);
  }

  function formatMicroseconds(d, p) {
    return formatMilliseconds(d, p) + "000";
  }

  function formatMonthNumber(d, p) {
    return pad(d.getMonth() + 1, p, 2);
  }

  function formatMinutes(d, p) {
    return pad(d.getMinutes(), p, 2);
  }

  function formatSeconds(d, p) {
    return pad(d.getSeconds(), p, 2);
  }

  function formatWeekdayNumberMonday(d) {
    var day = d.getDay();
    return day === 0 ? 7 : day;
  }

  function formatWeekNumberSunday(d, p) {
    return pad(timeSunday.count(timeYear(d) - 1, d), p, 2);
  }

  function dISO(d) {
    var day = d.getDay();
    return (day >= 4 || day === 0) ? timeThursday(d) : timeThursday.ceil(d);
  }

  function formatWeekNumberISO(d, p) {
    d = dISO(d);
    return pad(timeThursday.count(timeYear(d), d) + (timeYear(d).getDay() === 4), p, 2);
  }

  function formatWeekdayNumberSunday(d) {
    return d.getDay();
  }

  function formatWeekNumberMonday(d, p) {
    return pad(timeMonday.count(timeYear(d) - 1, d), p, 2);
  }

  function formatYear(d, p) {
    return pad(d.getFullYear() % 100, p, 2);
  }

  function formatYearISO(d, p) {
    d = dISO(d);
    return pad(d.getFullYear() % 100, p, 2);
  }

  function formatFullYear(d, p) {
    return pad(d.getFullYear() % 10000, p, 4);
  }

  function formatFullYearISO(d, p) {
    var day = d.getDay();
    d = (day >= 4 || day === 0) ? timeThursday(d) : timeThursday.ceil(d);
    return pad(d.getFullYear() % 10000, p, 4);
  }

  function formatZone(d) {
    var z = d.getTimezoneOffset();
    return (z > 0 ? "-" : (z *= -1, "+"))
        + pad(z / 60 | 0, "0", 2)
        + pad(z % 60, "0", 2);
  }

  function formatUTCDayOfMonth(d, p) {
    return pad(d.getUTCDate(), p, 2);
  }

  function formatUTCHour24(d, p) {
    return pad(d.getUTCHours(), p, 2);
  }

  function formatUTCHour12(d, p) {
    return pad(d.getUTCHours() % 12 || 12, p, 2);
  }

  function formatUTCDayOfYear(d, p) {
    return pad(1 + utcDay.count(utcYear(d), d), p, 3);
  }

  function formatUTCMilliseconds(d, p) {
    return pad(d.getUTCMilliseconds(), p, 3);
  }

  function formatUTCMicroseconds(d, p) {
    return formatUTCMilliseconds(d, p) + "000";
  }

  function formatUTCMonthNumber(d, p) {
    return pad(d.getUTCMonth() + 1, p, 2);
  }

  function formatUTCMinutes(d, p) {
    return pad(d.getUTCMinutes(), p, 2);
  }

  function formatUTCSeconds(d, p) {
    return pad(d.getUTCSeconds(), p, 2);
  }

  function formatUTCWeekdayNumberMonday(d) {
    var dow = d.getUTCDay();
    return dow === 0 ? 7 : dow;
  }

  function formatUTCWeekNumberSunday(d, p) {
    return pad(utcSunday.count(utcYear(d) - 1, d), p, 2);
  }

  function UTCdISO(d) {
    var day = d.getUTCDay();
    return (day >= 4 || day === 0) ? utcThursday(d) : utcThursday.ceil(d);
  }

  function formatUTCWeekNumberISO(d, p) {
    d = UTCdISO(d);
    return pad(utcThursday.count(utcYear(d), d) + (utcYear(d).getUTCDay() === 4), p, 2);
  }

  function formatUTCWeekdayNumberSunday(d) {
    return d.getUTCDay();
  }

  function formatUTCWeekNumberMonday(d, p) {
    return pad(utcMonday.count(utcYear(d) - 1, d), p, 2);
  }

  function formatUTCYear(d, p) {
    return pad(d.getUTCFullYear() % 100, p, 2);
  }

  function formatUTCYearISO(d, p) {
    d = UTCdISO(d);
    return pad(d.getUTCFullYear() % 100, p, 2);
  }

  function formatUTCFullYear(d, p) {
    return pad(d.getUTCFullYear() % 10000, p, 4);
  }

  function formatUTCFullYearISO(d, p) {
    var day = d.getUTCDay();
    d = (day >= 4 || day === 0) ? utcThursday(d) : utcThursday.ceil(d);
    return pad(d.getUTCFullYear() % 10000, p, 4);
  }

  function formatUTCZone() {
    return "+0000";
  }

  function formatLiteralPercent() {
    return "%";
  }

  function formatUnixTimestamp(d) {
    return +d;
  }

  function formatUnixTimestampSeconds(d) {
    return Math.floor(+d / 1000);
  }

  var locale$1;
  var timeParse;

  defaultLocale$1({
    dateTime: "%x, %X",
    date: "%-m/%-d/%Y",
    time: "%-I:%M:%S %p",
    periods: ["AM", "PM"],
    days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    shortDays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    shortMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
  });

  function defaultLocale$1(definition) {
    locale$1 = formatLocale$1(definition);
    locale$1.format;
    timeParse = locale$1.parse;
    locale$1.utcFormat;
    locale$1.utcParse;
    return locale$1;
  }

  //date formats mapping

  /*

  %a - abbreviated weekday name.*
  %A - full weekday name.*
  %b - abbreviated month name.*
  %B - full month name.*
  %c - the locale’s date and time, such as %x, %X.*
  %d - zero-padded day of the month as a decimal number [01,31].
  %e - space-padded day of the month as a decimal number [ 1,31]; equivalent to %_d.
  %f - microseconds as a decimal number [000000, 999999].
  %g - ISO 8601 week-based year without century as a decimal number [00,99].
  %G - ISO 8601 week-based year with century as a decimal number.
  %H - hour (24-hour clock) as a decimal number [00,23].
  %I - hour (12-hour clock) as a decimal number [01,12].
  %j - day of the year as a decimal number [001,366].
  %m - month as a decimal number [01,12].
  %M - minute as a decimal number [00,59].
  %L - milliseconds as a decimal number [000, 999].
  %p - either AM or PM.*
  %q - quarter of the year as a decimal number [1,4].
  %Q - milliseconds since UNIX epoch.
  %s - seconds since UNIX epoch.
  %S - second as a decimal number [00,61].
  %u - Monday-based (ISO 8601) weekday as a decimal number [1,7].
  %U - Sunday-based week of the year as a decimal number [00,53].
  %V - ISO 8601 week of the year as a decimal number [01, 53].
  %w - Sunday-based weekday as a decimal number [0,6].
  %W - Monday-based week of the year as a decimal number [00,53].
  %x - the locale’s date, such as %-m/%-d/%Y.*
  %X - the locale’s time, such as %-I:%M:%S %p.*
  %y - year without century as a decimal number [00,99].
  %Y - year with century as a decimal number, such as 1999.
  %Z - time zone offset, such as -0700, -07:00, -07, or Z.
  %% - a literal percent sign (%).

  */

  /* 

  Input	Example	Description
  YY	18	Two-digit year
  YYYY	2018	Four-digit year
  M	1-12	Month, beginning at 1
  MM	01-12	Month, 2-digits
  MMM	Jan-Dec	The abbreviated month name
  MMMM	January-December	The full month name
  D	1-31	Day of month
  DD	01-31	Day of month, 2-digits
  H	0-23	Hours
  HH	00-23	Hours, 2-digits
  h	1-12	Hours, 12-hour clock
  hh	01-12	Hours, 12-hour clock, 2-digits
  m	0-59	Minutes
  mm	00-59	Minutes, 2-digits
  s	0-59	Seconds
  ss	00-59	Seconds, 2-digits
  S	0-9	Hundreds of milliseconds, 1-digit
  SS	00-99	Tens of milliseconds, 2-digits
  SSS	000-999	Milliseconds, 3-digits
  Z	-05:00	Offset from UTC
  ZZ	-0500	Compact offset from UTC, 2-digits
  A	AM PM	Post or ante meridiem, upper-case
  a	am pm	Post or ante meridiem, lower-case
  Do	1st... 31st	Day of Month with ordinal

  */

  //#TODO: HANDLE DATEFORMATS WITH REGISTRATION APPROACH + DEFAULT

  var dateTokensMap = {
    YYYY: "%Y",
    MM: "%m",
    DD: "%d",
    YY: "%y",
    Month: "%B",
    HH: "%H",
    mm: "%M",
    ss: "%S"
  };
  var translateDateFormat = function translateDateFormat(df) {
    var out = new String(df);
    Object.keys(dateTokensMap).forEach(function (token) {
      var reg = new RegExp(token, "g");
      out = out.replace(reg, dateTokensMap[token]);
    });
    return out;
  };

  // actual dateFormats export
  var formatsLabels = ["YYYY-MM-DD", "DD/MM/YYYY", "YYYY-MM", "YY-MM", "MM/YY", "MM/YYYY", "DD Month YYYY", "YYYY", "YYYY-MM-DD HH:mm:ss", "YYYY-MM-DDTHH:mm:ss"];
  var dateFormats = {};
  formatsLabels.forEach(function (label) {
    dateFormats[label] = translateDateFormat(label);
  });

  var EMPTY_DATE_MARKER = "__||_||_||__";
  function getFormatter(dataType, parsingOptions) {
    if (parsingOptions === void 0) {
      parsingOptions = {};
    }
    if (!isPlainObject(dataType)) {
      //we have no format, just trying to parse the date with Date.
      if (getType(dataType) === Date) {
        return function (value) {
          if (!value) {
            return EMPTY_DATE_MARKER;
          }
          return new Date(value);
        };
      }
    }
    if (isFunction(dataType.decode)) {
      return dataType.decode;
    }

    //as our date parsers return 'null' when failing parsing we need another marker. see https://github.com/d3/d3-time-format
    if (getType(dataType) === Date) {
      if (isString(dataType.dateFormat) && !!dateFormats[dataType.dateFormat]) {
        var mappedFormat = dateFormats[dataType.dateFormat];
        var parser = parsingOptions.dateLocale ? formatLocale$1(parsingOptions.dateLocale).parse(mappedFormat) : timeParse(mappedFormat);
        return function (value) {
          if (!value) {
            return EMPTY_DATE_MARKER;
          }
          var parsedValue = parser(value);
          return parsedValue;
        };
      }
    }
    if (getType(dataType) === Number) {
      var _parsingOptions = parsingOptions,
        locale = _parsingOptions.locale,
        decimal = _parsingOptions.decimal,
        group = _parsingOptions.group,
        numerals = _parsingOptions.numerals;
      if (locale || decimal || group || numerals) {
        var numberParser = new NumberParser({
          locale: locale,
          decimal: decimal,
          group: group,
          numerals: numerals
        });
        return function (value) {
          return value !== "" ? numberParser.parse(value) : null;
        };
      }
    }
    return undefined;
  }
  function getValueType(value, options) {
    if (options === void 0) {
      options = {};
    }
    var _options = options,
      strict = _options.strict,
      locale = _options.locale,
      numberParser = _options.numberParser,
      dateParser = _options.dateParser;
    var jsonValue = value;
    if (!strict) {
      try {
        jsonValue = JSON.parse(value);
      } catch (err) {}
    }
    if (numberParser) {
      var numberFromParser = numberParser.parse(jsonValue);
      if (isNumber(numberFromParser) && !isNaN$1(numberFromParser)) {
        return {
          type: "number",
          locale: locale,
          decimal: numberParser.decimal,
          group: numberParser.group,
          numerals: numberParser.numerals
        };
      }
    }
    if (isNumber(jsonValue)) {
      return "number";
    }

    // #TODO: understand if we should handle boolean type
    // if (isBoolean(jsonValue)) {
    //   return {
    //     type: 'string',
    //     formatBoolean: true,
    //   }
    // }

    if (isDate(value)) {
      return "date";
    }

    //testing "YYYY-MM-DD" date format
    if (dateParser) {
      var dateFormatTest = dateFormats["YYYY-MM-DD"];
      var testDateWithFormat = dateParser(dateFormatTest)(value);
      if (testDateWithFormat !== null) {
        return {
          type: "date",
          dateFormat: "YYYY-MM-DD"
        };
      }
    }

    //testing "YYYY-MM-DDTHH:mm:ss" date format
    if (dateParser) {
      var _dateFormatTest = dateFormats["YYYY-MM-DDTHH:mm:ss"];
      var _testDateWithFormat = dateParser(_dateFormatTest)(value);
      if (_testDateWithFormat !== null) {
        return {
          type: "date",
          dateFormat: "YYYY-MM-DDTHH:mm:ss"
        };
      }
    }
    return "string";
  }
  function castTypeToString(type) {
    return type.name ? type.name.toLowerCase() : type;
  }

  /**
   * Types guessing
   *
   * @param {array} data data to be parsed (list of objects)
   * @param {parsingOptions} parsingOptions 
   * @return {DataTypes} the types guessed (object with column names as keys and value type as value)
   */
  function inferTypes(data, parsingOptions) {
    if (parsingOptions === void 0) {
      parsingOptions = {};
    }
    var candidateTypes = {};
    if (!Array.isArray(data)) {
      return candidateTypes;
    }
    var _parsingOptions2 = parsingOptions,
      strict = _parsingOptions2.strict,
      locale = _parsingOptions2.locale,
      decimal = _parsingOptions2.decimal,
      group = _parsingOptions2.group,
      numerals = _parsingOptions2.numerals,
      dateLocale = _parsingOptions2.dateLocale;
    var numberParser;
    if (locale || decimal || group || numerals) {
      numberParser = new NumberParser({
        locale: locale,
        decimal: decimal,
        group: group,
        numerals: numerals
      });
    }
    var dateParser;
    if (dateLocale) {
      dateParser = formatLocale$1(dateLocale).parse;
    } else {
      dateParser = timeParse;
    }
    data.forEach(function (datum, rowIndex) {
      Object.keys(datum).forEach(function (key) {
        if (candidateTypes[key] === undefined) {
          candidateTypes[key] = [];
        }
        var inferredType = getValueType(datum[key], {
          strict: strict,
          numberParser: numberParser,
          locale: locale,
          dateParser: dateParser
        });
        candidateTypes[key].push(castTypeToString(inferredType));
      });
    });
    var inferredTypes = {};
    Object.keys(candidateTypes).map(function (k) {
      var counts = {};
      candidateTypes[k].forEach(function (type) {
        if (!counts[type]) {
          counts[type] = {
            count: 0,
            value: type
          };
        }
        counts[type].count += 1;
      });
      var mostFrequentTypeKey = maxBy(Object.keys(counts), function (t) {
        return counts[t].count;
      });
      inferredTypes[k] = counts[mostFrequentTypeKey].value;
    });
    return inferredTypes;
  }
  function basicGetter(rowValue, dataType) {
    if (rowValue === null || rowValue === undefined) {
      return null;
    }
    return dataType(rowValue);
  }
  function checkTypeAndGetFinalValue(value, type) {
    if (type === Number && value !== null && isNaN$1(value)) {
      throw new RawGraphsError("invalid type number for value " + value);
    }

    //as our date parsers return 'null' when failing parsing we need another marker. see https://github.com/d3/d3-time-format
    if (type === Date) {
      if (value === EMPTY_DATE_MARKER) {
        return null;
      } else {
        if (!(value instanceof Date)) {
          throw new RawGraphsError("invalid type date for value " + value);
        }
      }
    }
    return value;
  }

  // builds a parser function
  function rowParser(types, parsingOptions, onError) {
    if (parsingOptions === void 0) {
      parsingOptions = {};
    }
    var propGetters = {};
    Object.keys(types).forEach(function (k) {
      var dataType = types[k];
      var type = getType(dataType);
      var formatter = getFormatter(dataType, parsingOptions);
      propGetters[k] = function (row) {
        var rowValue = get$2(row, k);
        var formattedValue = formatter ? formatter(rowValue) : rowValue;
        var out = basicGetter(formattedValue, formatter ? function (x) {
          return x;
        } : type);
        out = checkTypeAndGetFinalValue(out, type);
        return out;
      };
    });
    return function (row, i) {
      var error = {};
      var out = {};
      Object.keys(propGetters).forEach(function (k) {
        var getter = propGetters[k];
        try {
          out[k] = getter(row);
        } catch (err) {
          out[k] = undefined;
          error[k] = err.toString();
        }
      });
      if (Object.keys(error).length) {
        onError && onError(error, i);
      }
      return out;
    };
  }
  function filterEmpty(row) {
    return Object.values(row).filter(function (x) {
      return x !== null && x !== "";
    }).length > 0;
  }
  function parseRows(data, dataTypes, parsingOptions) {
    //#TODO: eventually add a sentinel to stop parsing
    var errors = [];
    var parser = rowParser(dataTypes, parsingOptions, function (error, i) {
      errors.push({
        row: i,
        error: error
      });
    });
    var dataset = data.map(parser).filter(filterEmpty);
    return [dataset, errors];
  }

  /**
   * Dataset parser
   *
   * @param {array} data data to be parsed (list of objects)
   * @param {DataTypes} [types] optional column types
   * @param {ParsingOptions} [parsingOptions] optional parsing options
   * @return {ParserResult} dataset, dataTypes, errors
   */
  function parseDataset(data, types, parsingOptions) {
    var dataTypes = types || inferTypes(data, parsingOptions);
    var _parseRows = parseRows(data, dataTypes, parsingOptions),
      dataset = _parseRows[0],
      errors = _parseRows[1];
    return {
      dataset: dataset,
      dataTypes: dataTypes,
      errors: errors
    };
  }

  function define(constructor, factory, prototype) {
    constructor.prototype = factory.prototype = prototype;
    prototype.constructor = constructor;
  }

  function extend(parent, definition) {
    var prototype = Object.create(parent.prototype);
    for (var key in definition) prototype[key] = definition[key];
    return prototype;
  }

  function Color() {}

  var darker = 0.7;
  var brighter = 1 / darker;

  var reI = "\\s*([+-]?\\d+)\\s*",
      reN = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      reP = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      reHex = /^#([0-9a-f]{3,8})$/,
      reRgbInteger = new RegExp(`^rgb\\(${reI},${reI},${reI}\\)$`),
      reRgbPercent = new RegExp(`^rgb\\(${reP},${reP},${reP}\\)$`),
      reRgbaInteger = new RegExp(`^rgba\\(${reI},${reI},${reI},${reN}\\)$`),
      reRgbaPercent = new RegExp(`^rgba\\(${reP},${reP},${reP},${reN}\\)$`),
      reHslPercent = new RegExp(`^hsl\\(${reN},${reP},${reP}\\)$`),
      reHslaPercent = new RegExp(`^hsla\\(${reN},${reP},${reP},${reN}\\)$`);

  var named = {
    aliceblue: 0xf0f8ff,
    antiquewhite: 0xfaebd7,
    aqua: 0x00ffff,
    aquamarine: 0x7fffd4,
    azure: 0xf0ffff,
    beige: 0xf5f5dc,
    bisque: 0xffe4c4,
    black: 0x000000,
    blanchedalmond: 0xffebcd,
    blue: 0x0000ff,
    blueviolet: 0x8a2be2,
    brown: 0xa52a2a,
    burlywood: 0xdeb887,
    cadetblue: 0x5f9ea0,
    chartreuse: 0x7fff00,
    chocolate: 0xd2691e,
    coral: 0xff7f50,
    cornflowerblue: 0x6495ed,
    cornsilk: 0xfff8dc,
    crimson: 0xdc143c,
    cyan: 0x00ffff,
    darkblue: 0x00008b,
    darkcyan: 0x008b8b,
    darkgoldenrod: 0xb8860b,
    darkgray: 0xa9a9a9,
    darkgreen: 0x006400,
    darkgrey: 0xa9a9a9,
    darkkhaki: 0xbdb76b,
    darkmagenta: 0x8b008b,
    darkolivegreen: 0x556b2f,
    darkorange: 0xff8c00,
    darkorchid: 0x9932cc,
    darkred: 0x8b0000,
    darksalmon: 0xe9967a,
    darkseagreen: 0x8fbc8f,
    darkslateblue: 0x483d8b,
    darkslategray: 0x2f4f4f,
    darkslategrey: 0x2f4f4f,
    darkturquoise: 0x00ced1,
    darkviolet: 0x9400d3,
    deeppink: 0xff1493,
    deepskyblue: 0x00bfff,
    dimgray: 0x696969,
    dimgrey: 0x696969,
    dodgerblue: 0x1e90ff,
    firebrick: 0xb22222,
    floralwhite: 0xfffaf0,
    forestgreen: 0x228b22,
    fuchsia: 0xff00ff,
    gainsboro: 0xdcdcdc,
    ghostwhite: 0xf8f8ff,
    gold: 0xffd700,
    goldenrod: 0xdaa520,
    gray: 0x808080,
    green: 0x008000,
    greenyellow: 0xadff2f,
    grey: 0x808080,
    honeydew: 0xf0fff0,
    hotpink: 0xff69b4,
    indianred: 0xcd5c5c,
    indigo: 0x4b0082,
    ivory: 0xfffff0,
    khaki: 0xf0e68c,
    lavender: 0xe6e6fa,
    lavenderblush: 0xfff0f5,
    lawngreen: 0x7cfc00,
    lemonchiffon: 0xfffacd,
    lightblue: 0xadd8e6,
    lightcoral: 0xf08080,
    lightcyan: 0xe0ffff,
    lightgoldenrodyellow: 0xfafad2,
    lightgray: 0xd3d3d3,
    lightgreen: 0x90ee90,
    lightgrey: 0xd3d3d3,
    lightpink: 0xffb6c1,
    lightsalmon: 0xffa07a,
    lightseagreen: 0x20b2aa,
    lightskyblue: 0x87cefa,
    lightslategray: 0x778899,
    lightslategrey: 0x778899,
    lightsteelblue: 0xb0c4de,
    lightyellow: 0xffffe0,
    lime: 0x00ff00,
    limegreen: 0x32cd32,
    linen: 0xfaf0e6,
    magenta: 0xff00ff,
    maroon: 0x800000,
    mediumaquamarine: 0x66cdaa,
    mediumblue: 0x0000cd,
    mediumorchid: 0xba55d3,
    mediumpurple: 0x9370db,
    mediumseagreen: 0x3cb371,
    mediumslateblue: 0x7b68ee,
    mediumspringgreen: 0x00fa9a,
    mediumturquoise: 0x48d1cc,
    mediumvioletred: 0xc71585,
    midnightblue: 0x191970,
    mintcream: 0xf5fffa,
    mistyrose: 0xffe4e1,
    moccasin: 0xffe4b5,
    navajowhite: 0xffdead,
    navy: 0x000080,
    oldlace: 0xfdf5e6,
    olive: 0x808000,
    olivedrab: 0x6b8e23,
    orange: 0xffa500,
    orangered: 0xff4500,
    orchid: 0xda70d6,
    palegoldenrod: 0xeee8aa,
    palegreen: 0x98fb98,
    paleturquoise: 0xafeeee,
    palevioletred: 0xdb7093,
    papayawhip: 0xffefd5,
    peachpuff: 0xffdab9,
    peru: 0xcd853f,
    pink: 0xffc0cb,
    plum: 0xdda0dd,
    powderblue: 0xb0e0e6,
    purple: 0x800080,
    rebeccapurple: 0x663399,
    red: 0xff0000,
    rosybrown: 0xbc8f8f,
    royalblue: 0x4169e1,
    saddlebrown: 0x8b4513,
    salmon: 0xfa8072,
    sandybrown: 0xf4a460,
    seagreen: 0x2e8b57,
    seashell: 0xfff5ee,
    sienna: 0xa0522d,
    silver: 0xc0c0c0,
    skyblue: 0x87ceeb,
    slateblue: 0x6a5acd,
    slategray: 0x708090,
    slategrey: 0x708090,
    snow: 0xfffafa,
    springgreen: 0x00ff7f,
    steelblue: 0x4682b4,
    tan: 0xd2b48c,
    teal: 0x008080,
    thistle: 0xd8bfd8,
    tomato: 0xff6347,
    turquoise: 0x40e0d0,
    violet: 0xee82ee,
    wheat: 0xf5deb3,
    white: 0xffffff,
    whitesmoke: 0xf5f5f5,
    yellow: 0xffff00,
    yellowgreen: 0x9acd32
  };

  define(Color, color$1, {
    copy(channels) {
      return Object.assign(new this.constructor, this, channels);
    },
    displayable() {
      return this.rgb().displayable();
    },
    hex: color_formatHex, // Deprecated! Use color.formatHex.
    formatHex: color_formatHex,
    formatHex8: color_formatHex8,
    formatHsl: color_formatHsl,
    formatRgb: color_formatRgb,
    toString: color_formatRgb
  });

  function color_formatHex() {
    return this.rgb().formatHex();
  }

  function color_formatHex8() {
    return this.rgb().formatHex8();
  }

  function color_formatHsl() {
    return hslConvert(this).formatHsl();
  }

  function color_formatRgb() {
    return this.rgb().formatRgb();
  }

  function color$1(format) {
    var m, l;
    format = (format + "").trim().toLowerCase();
    return (m = reHex.exec(format)) ? (l = m[1].length, m = parseInt(m[1], 16), l === 6 ? rgbn(m) // #ff0000
        : l === 3 ? new Rgb((m >> 8 & 0xf) | (m >> 4 & 0xf0), (m >> 4 & 0xf) | (m & 0xf0), ((m & 0xf) << 4) | (m & 0xf), 1) // #f00
        : l === 8 ? rgba(m >> 24 & 0xff, m >> 16 & 0xff, m >> 8 & 0xff, (m & 0xff) / 0xff) // #ff000000
        : l === 4 ? rgba((m >> 12 & 0xf) | (m >> 8 & 0xf0), (m >> 8 & 0xf) | (m >> 4 & 0xf0), (m >> 4 & 0xf) | (m & 0xf0), (((m & 0xf) << 4) | (m & 0xf)) / 0xff) // #f000
        : null) // invalid hex
        : (m = reRgbInteger.exec(format)) ? new Rgb(m[1], m[2], m[3], 1) // rgb(255, 0, 0)
        : (m = reRgbPercent.exec(format)) ? new Rgb(m[1] * 255 / 100, m[2] * 255 / 100, m[3] * 255 / 100, 1) // rgb(100%, 0%, 0%)
        : (m = reRgbaInteger.exec(format)) ? rgba(m[1], m[2], m[3], m[4]) // rgba(255, 0, 0, 1)
        : (m = reRgbaPercent.exec(format)) ? rgba(m[1] * 255 / 100, m[2] * 255 / 100, m[3] * 255 / 100, m[4]) // rgb(100%, 0%, 0%, 1)
        : (m = reHslPercent.exec(format)) ? hsla(m[1], m[2] / 100, m[3] / 100, 1) // hsl(120, 50%, 50%)
        : (m = reHslaPercent.exec(format)) ? hsla(m[1], m[2] / 100, m[3] / 100, m[4]) // hsla(120, 50%, 50%, 1)
        : named.hasOwnProperty(format) ? rgbn(named[format]) // eslint-disable-line no-prototype-builtins
        : format === "transparent" ? new Rgb(NaN, NaN, NaN, 0)
        : null;
  }

  function rgbn(n) {
    return new Rgb(n >> 16 & 0xff, n >> 8 & 0xff, n & 0xff, 1);
  }

  function rgba(r, g, b, a) {
    if (a <= 0) r = g = b = NaN;
    return new Rgb(r, g, b, a);
  }

  function rgbConvert(o) {
    if (!(o instanceof Color)) o = color$1(o);
    if (!o) return new Rgb;
    o = o.rgb();
    return new Rgb(o.r, o.g, o.b, o.opacity);
  }

  function rgb$1(r, g, b, opacity) {
    return arguments.length === 1 ? rgbConvert(r) : new Rgb(r, g, b, opacity == null ? 1 : opacity);
  }

  function Rgb(r, g, b, opacity) {
    this.r = +r;
    this.g = +g;
    this.b = +b;
    this.opacity = +opacity;
  }

  define(Rgb, rgb$1, extend(Color, {
    brighter(k) {
      k = k == null ? brighter : Math.pow(brighter, k);
      return new Rgb(this.r * k, this.g * k, this.b * k, this.opacity);
    },
    darker(k) {
      k = k == null ? darker : Math.pow(darker, k);
      return new Rgb(this.r * k, this.g * k, this.b * k, this.opacity);
    },
    rgb() {
      return this;
    },
    clamp() {
      return new Rgb(clampi(this.r), clampi(this.g), clampi(this.b), clampa(this.opacity));
    },
    displayable() {
      return (-0.5 <= this.r && this.r < 255.5)
          && (-0.5 <= this.g && this.g < 255.5)
          && (-0.5 <= this.b && this.b < 255.5)
          && (0 <= this.opacity && this.opacity <= 1);
    },
    hex: rgb_formatHex, // Deprecated! Use color.formatHex.
    formatHex: rgb_formatHex,
    formatHex8: rgb_formatHex8,
    formatRgb: rgb_formatRgb,
    toString: rgb_formatRgb
  }));

  function rgb_formatHex() {
    return `#${hex(this.r)}${hex(this.g)}${hex(this.b)}`;
  }

  function rgb_formatHex8() {
    return `#${hex(this.r)}${hex(this.g)}${hex(this.b)}${hex((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
  }

  function rgb_formatRgb() {
    const a = clampa(this.opacity);
    return `${a === 1 ? "rgb(" : "rgba("}${clampi(this.r)}, ${clampi(this.g)}, ${clampi(this.b)}${a === 1 ? ")" : `, ${a})`}`;
  }

  function clampa(opacity) {
    return isNaN(opacity) ? 1 : Math.max(0, Math.min(1, opacity));
  }

  function clampi(value) {
    return Math.max(0, Math.min(255, Math.round(value) || 0));
  }

  function hex(value) {
    value = clampi(value);
    return (value < 16 ? "0" : "") + value.toString(16);
  }

  function hsla(h, s, l, a) {
    if (a <= 0) h = s = l = NaN;
    else if (l <= 0 || l >= 1) h = s = NaN;
    else if (s <= 0) h = NaN;
    return new Hsl(h, s, l, a);
  }

  function hslConvert(o) {
    if (o instanceof Hsl) return new Hsl(o.h, o.s, o.l, o.opacity);
    if (!(o instanceof Color)) o = color$1(o);
    if (!o) return new Hsl;
    if (o instanceof Hsl) return o;
    o = o.rgb();
    var r = o.r / 255,
        g = o.g / 255,
        b = o.b / 255,
        min = Math.min(r, g, b),
        max = Math.max(r, g, b),
        h = NaN,
        s = max - min,
        l = (max + min) / 2;
    if (s) {
      if (r === max) h = (g - b) / s + (g < b) * 6;
      else if (g === max) h = (b - r) / s + 2;
      else h = (r - g) / s + 4;
      s /= l < 0.5 ? max + min : 2 - max - min;
      h *= 60;
    } else {
      s = l > 0 && l < 1 ? 0 : h;
    }
    return new Hsl(h, s, l, o.opacity);
  }

  function hsl(h, s, l, opacity) {
    return arguments.length === 1 ? hslConvert(h) : new Hsl(h, s, l, opacity == null ? 1 : opacity);
  }

  function Hsl(h, s, l, opacity) {
    this.h = +h;
    this.s = +s;
    this.l = +l;
    this.opacity = +opacity;
  }

  define(Hsl, hsl, extend(Color, {
    brighter(k) {
      k = k == null ? brighter : Math.pow(brighter, k);
      return new Hsl(this.h, this.s, this.l * k, this.opacity);
    },
    darker(k) {
      k = k == null ? darker : Math.pow(darker, k);
      return new Hsl(this.h, this.s, this.l * k, this.opacity);
    },
    rgb() {
      var h = this.h % 360 + (this.h < 0) * 360,
          s = isNaN(h) || isNaN(this.s) ? 0 : this.s,
          l = this.l,
          m2 = l + (l < 0.5 ? l : 1 - l) * s,
          m1 = 2 * l - m2;
      return new Rgb(
        hsl2rgb(h >= 240 ? h - 240 : h + 120, m1, m2),
        hsl2rgb(h, m1, m2),
        hsl2rgb(h < 120 ? h + 240 : h - 120, m1, m2),
        this.opacity
      );
    },
    clamp() {
      return new Hsl(clamph(this.h), clampt(this.s), clampt(this.l), clampa(this.opacity));
    },
    displayable() {
      return (0 <= this.s && this.s <= 1 || isNaN(this.s))
          && (0 <= this.l && this.l <= 1)
          && (0 <= this.opacity && this.opacity <= 1);
    },
    formatHsl() {
      const a = clampa(this.opacity);
      return `${a === 1 ? "hsl(" : "hsla("}${clamph(this.h)}, ${clampt(this.s) * 100}%, ${clampt(this.l) * 100}%${a === 1 ? ")" : `, ${a})`}`;
    }
  }));

  function clamph(value) {
    value = (value || 0) % 360;
    return value < 0 ? value + 360 : value;
  }

  function clampt(value) {
    return Math.max(0, Math.min(1, value || 0));
  }

  /* From FvD 13.37, CSS Color Module Level 3 */
  function hsl2rgb(h, m1, m2) {
    return (h < 60 ? m1 + (m2 - m1) * h / 60
        : h < 180 ? m2
        : h < 240 ? m1 + (m2 - m1) * (240 - h) / 60
        : m1) * 255;
  }

  const radians = Math.PI / 180;
  const degrees$1 = 180 / Math.PI;

  var A = -0.14861,
      B = 1.78277,
      C = -0.29227,
      D = -0.90649,
      E = 1.97294,
      ED = E * D,
      EB = E * B,
      BC_DA = B * C - D * A;

  function cubehelixConvert(o) {
    if (o instanceof Cubehelix) return new Cubehelix(o.h, o.s, o.l, o.opacity);
    if (!(o instanceof Rgb)) o = rgbConvert(o);
    var r = o.r / 255,
        g = o.g / 255,
        b = o.b / 255,
        l = (BC_DA * b + ED * r - EB * g) / (BC_DA + ED - EB),
        bl = b - l,
        k = (E * (g - l) - C * bl) / D,
        s = Math.sqrt(k * k + bl * bl) / (E * l * (1 - l)), // NaN if l=0 or l=1
        h = s ? Math.atan2(k, bl) * degrees$1 - 120 : NaN;
    return new Cubehelix(h < 0 ? h + 360 : h, s, l, o.opacity);
  }

  function cubehelix$1(h, s, l, opacity) {
    return arguments.length === 1 ? cubehelixConvert(h) : new Cubehelix(h, s, l, opacity == null ? 1 : opacity);
  }

  function Cubehelix(h, s, l, opacity) {
    this.h = +h;
    this.s = +s;
    this.l = +l;
    this.opacity = +opacity;
  }

  define(Cubehelix, cubehelix$1, extend(Color, {
    brighter(k) {
      k = k == null ? brighter : Math.pow(brighter, k);
      return new Cubehelix(this.h, this.s, this.l * k, this.opacity);
    },
    darker(k) {
      k = k == null ? darker : Math.pow(darker, k);
      return new Cubehelix(this.h, this.s, this.l * k, this.opacity);
    },
    rgb() {
      var h = isNaN(this.h) ? 0 : (this.h + 120) * radians,
          l = +this.l,
          a = isNaN(this.s) ? 0 : this.s * l * (1 - l),
          cosh = Math.cos(h),
          sinh = Math.sin(h);
      return new Rgb(
        255 * (l + a * (A * cosh + B * sinh)),
        255 * (l + a * (C * cosh + D * sinh)),
        255 * (l + a * (E * cosh)),
        this.opacity
      );
    }
  }));

  function colors$1(specifier) {
    var n = specifier.length / 6 | 0, colors = new Array(n), i = 0;
    while (i < n) colors[i] = "#" + specifier.slice(i * 6, ++i * 6);
    return colors;
  }

  var category10 = colors$1("1f77b4ff7f0e2ca02cd627289467bd8c564be377c27f7f7fbcbd2217becf");

  function basis(t1, v0, v1, v2, v3) {
    var t2 = t1 * t1, t3 = t2 * t1;
    return ((1 - 3 * t1 + 3 * t2 - t3) * v0
        + (4 - 6 * t2 + 3 * t3) * v1
        + (1 + 3 * t1 + 3 * t2 - 3 * t3) * v2
        + t3 * v3) / 6;
  }

  function basis$1(values) {
    var n = values.length - 1;
    return function(t) {
      var i = t <= 0 ? (t = 0) : t >= 1 ? (t = 1, n - 1) : Math.floor(t * n),
          v1 = values[i],
          v2 = values[i + 1],
          v0 = i > 0 ? values[i - 1] : 2 * v1 - v2,
          v3 = i < n - 1 ? values[i + 2] : 2 * v2 - v1;
      return basis((t - i / n) * n, v0, v1, v2, v3);
    };
  }

  var constant$3 = x => () => x;

  function linear$2(a, d) {
    return function(t) {
      return a + t * d;
    };
  }

  function exponential$1(a, b, y) {
    return a = Math.pow(a, y), b = Math.pow(b, y) - a, y = 1 / y, function(t) {
      return Math.pow(a + t * b, y);
    };
  }

  function gamma$1(y) {
    return (y = +y) === 1 ? nogamma$1 : function(a, b) {
      return b - a ? exponential$1(a, b, y) : constant$3(isNaN(a) ? b : a);
    };
  }

  function nogamma$1(a, b) {
    var d = b - a;
    return d ? linear$2(a, d) : constant$3(isNaN(a) ? b : a);
  }

  var interpolateRgb = (function rgbGamma(y) {
    var color = gamma$1(y);

    function rgb(start, end) {
      var r = color((start = rgb$1(start)).r, (end = rgb$1(end)).r),
          g = color(start.g, end.g),
          b = color(start.b, end.b),
          opacity = nogamma$1(start.opacity, end.opacity);
      return function(t) {
        start.r = r(t);
        start.g = g(t);
        start.b = b(t);
        start.opacity = opacity(t);
        return start + "";
      };
    }

    rgb.gamma = rgbGamma;

    return rgb;
  })(1);

  function rgbSpline(spline) {
    return function(colors) {
      var n = colors.length,
          r = new Array(n),
          g = new Array(n),
          b = new Array(n),
          i, color;
      for (i = 0; i < n; ++i) {
        color = rgb$1(colors[i]);
        r[i] = color.r || 0;
        g[i] = color.g || 0;
        b[i] = color.b || 0;
      }
      r = spline(r);
      g = spline(g);
      b = spline(b);
      color.opacity = 1;
      return function(t) {
        color.r = r(t);
        color.g = g(t);
        color.b = b(t);
        return color + "";
      };
    };
  }

  var rgbBasis = rgbSpline(basis$1);

  function numberArray$1(a, b) {
    if (!b) b = [];
    var n = a ? Math.min(b.length, a.length) : 0,
        c = b.slice(),
        i;
    return function(t) {
      for (i = 0; i < n; ++i) c[i] = a[i] * (1 - t) + b[i] * t;
      return c;
    };
  }

  function isNumberArray$1(x) {
    return ArrayBuffer.isView(x) && !(x instanceof DataView);
  }

  function genericArray$1(a, b) {
    var nb = b ? b.length : 0,
        na = a ? Math.min(nb, a.length) : 0,
        x = new Array(na),
        c = new Array(nb),
        i;

    for (i = 0; i < na; ++i) x[i] = interpolate$1(a[i], b[i]);
    for (; i < nb; ++i) c[i] = b[i];

    return function(t) {
      for (i = 0; i < na; ++i) c[i] = x[i](t);
      return c;
    };
  }

  function date$1(a, b) {
    var d = new Date;
    return a = +a, b = +b, function(t) {
      return d.setTime(a * (1 - t) + b * t), d;
    };
  }

  function interpolateNumber(a, b) {
    return a = +a, b = +b, function(t) {
      return a * (1 - t) + b * t;
    };
  }

  function object$1(a, b) {
    var i = {},
        c = {},
        k;

    if (a === null || typeof a !== "object") a = {};
    if (b === null || typeof b !== "object") b = {};

    for (k in b) {
      if (k in a) {
        i[k] = interpolate$1(a[k], b[k]);
      } else {
        c[k] = b[k];
      }
    }

    return function(t) {
      for (k in i) c[k] = i[k](t);
      return c;
    };
  }

  var reA$1 = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      reB$1 = new RegExp(reA$1.source, "g");

  function zero$1(b) {
    return function() {
      return b;
    };
  }

  function one$1(b) {
    return function(t) {
      return b(t) + "";
    };
  }

  function interpolateString(a, b) {
    var bi = reA$1.lastIndex = reB$1.lastIndex = 0, // scan index for next number in b
        am, // current match in a
        bm, // current match in b
        bs, // string preceding current number in b, if any
        i = -1, // index in s
        s = [], // string constants and placeholders
        q = []; // number interpolators

    // Coerce inputs to strings.
    a = a + "", b = b + "";

    // Interpolate pairs of numbers in a & b.
    while ((am = reA$1.exec(a))
        && (bm = reB$1.exec(b))) {
      if ((bs = bm.index) > bi) { // a string precedes the next number in b
        bs = b.slice(bi, bs);
        if (s[i]) s[i] += bs; // coalesce with previous string
        else s[++i] = bs;
      }
      if ((am = am[0]) === (bm = bm[0])) { // numbers in a & b match
        if (s[i]) s[i] += bm; // coalesce with previous string
        else s[++i] = bm;
      } else { // interpolate non-matching numbers
        s[++i] = null;
        q.push({i: i, x: interpolateNumber(am, bm)});
      }
      bi = reB$1.lastIndex;
    }

    // Add remains of b.
    if (bi < b.length) {
      bs = b.slice(bi);
      if (s[i]) s[i] += bs; // coalesce with previous string
      else s[++i] = bs;
    }

    // Special optimization for only a single match.
    // Otherwise, interpolate each of the numbers and rejoin the string.
    return s.length < 2 ? (q[0]
        ? one$1(q[0].x)
        : zero$1(b))
        : (b = q.length, function(t) {
            for (var i = 0, o; i < b; ++i) s[(o = q[i]).i] = o.x(t);
            return s.join("");
          });
  }

  function interpolate$1(a, b) {
    var t = typeof b, c;
    return b == null || t === "boolean" ? constant$3(b)
        : (t === "number" ? interpolateNumber
        : t === "string" ? ((c = color$1(b)) ? (b = c, interpolateRgb) : interpolateString)
        : b instanceof color$1 ? interpolateRgb
        : b instanceof Date ? date$1
        : isNumberArray$1(b) ? numberArray$1
        : Array.isArray(b) ? genericArray$1
        : typeof b.valueOf !== "function" && typeof b.toString !== "function" || isNaN(b) ? object$1
        : interpolateNumber)(a, b);
  }

  function interpolateRound$1(a, b) {
    return a = +a, b = +b, function(t) {
      return Math.round(a * (1 - t) + b * t);
    };
  }

  var degrees = 180 / Math.PI;

  var identity$2 = {
    translateX: 0,
    translateY: 0,
    rotate: 0,
    skewX: 0,
    scaleX: 1,
    scaleY: 1
  };

  function decompose(a, b, c, d, e, f) {
    var scaleX, scaleY, skewX;
    if (scaleX = Math.sqrt(a * a + b * b)) a /= scaleX, b /= scaleX;
    if (skewX = a * c + b * d) c -= a * skewX, d -= b * skewX;
    if (scaleY = Math.sqrt(c * c + d * d)) c /= scaleY, d /= scaleY, skewX /= scaleY;
    if (a * d < b * c) a = -a, b = -b, skewX = -skewX, scaleX = -scaleX;
    return {
      translateX: e,
      translateY: f,
      rotate: Math.atan2(b, a) * degrees,
      skewX: Math.atan(skewX) * degrees,
      scaleX: scaleX,
      scaleY: scaleY
    };
  }

  var svgNode;

  /* eslint-disable no-undef */
  function parseCss(value) {
    const m = new (typeof DOMMatrix === "function" ? DOMMatrix : WebKitCSSMatrix)(value + "");
    return m.isIdentity ? identity$2 : decompose(m.a, m.b, m.c, m.d, m.e, m.f);
  }

  function parseSvg(value) {
    if (value == null) return identity$2;
    if (!svgNode) svgNode = document.createElementNS("http://www.w3.org/2000/svg", "g");
    svgNode.setAttribute("transform", value);
    if (!(value = svgNode.transform.baseVal.consolidate())) return identity$2;
    value = value.matrix;
    return decompose(value.a, value.b, value.c, value.d, value.e, value.f);
  }

  function interpolateTransform(parse, pxComma, pxParen, degParen) {

    function pop(s) {
      return s.length ? s.pop() + " " : "";
    }

    function translate(xa, ya, xb, yb, s, q) {
      if (xa !== xb || ya !== yb) {
        var i = s.push("translate(", null, pxComma, null, pxParen);
        q.push({i: i - 4, x: interpolateNumber(xa, xb)}, {i: i - 2, x: interpolateNumber(ya, yb)});
      } else if (xb || yb) {
        s.push("translate(" + xb + pxComma + yb + pxParen);
      }
    }

    function rotate(a, b, s, q) {
      if (a !== b) {
        if (a - b > 180) b += 360; else if (b - a > 180) a += 360; // shortest path
        q.push({i: s.push(pop(s) + "rotate(", null, degParen) - 2, x: interpolateNumber(a, b)});
      } else if (b) {
        s.push(pop(s) + "rotate(" + b + degParen);
      }
    }

    function skewX(a, b, s, q) {
      if (a !== b) {
        q.push({i: s.push(pop(s) + "skewX(", null, degParen) - 2, x: interpolateNumber(a, b)});
      } else if (b) {
        s.push(pop(s) + "skewX(" + b + degParen);
      }
    }

    function scale(xa, ya, xb, yb, s, q) {
      if (xa !== xb || ya !== yb) {
        var i = s.push(pop(s) + "scale(", null, ",", null, ")");
        q.push({i: i - 4, x: interpolateNumber(xa, xb)}, {i: i - 2, x: interpolateNumber(ya, yb)});
      } else if (xb !== 1 || yb !== 1) {
        s.push(pop(s) + "scale(" + xb + "," + yb + ")");
      }
    }

    return function(a, b) {
      var s = [], // string constants and placeholders
          q = []; // number interpolators
      a = parse(a), b = parse(b);
      translate(a.translateX, a.translateY, b.translateX, b.translateY, s, q);
      rotate(a.rotate, b.rotate, s, q);
      skewX(a.skewX, b.skewX, s, q);
      scale(a.scaleX, a.scaleY, b.scaleX, b.scaleY, s, q);
      a = b = null; // gc
      return function(t) {
        var i = -1, n = q.length, o;
        while (++i < n) s[(o = q[i]).i] = o.x(t);
        return s.join("");
      };
    };
  }

  var interpolateTransformCss = interpolateTransform(parseCss, "px, ", "px)", "deg)");
  var interpolateTransformSvg = interpolateTransform(parseSvg, ", ", ")", ")");

  function piecewise(interpolate, values) {
    if (values === undefined) values = interpolate, interpolate = interpolate$1;
    var i = 0, n = values.length - 1, v = values[0], I = new Array(n < 0 ? 0 : n);
    while (i < n) I[i] = interpolate(v, v = values[++i]);
    return function(t) {
      var i = Math.max(0, Math.min(n - 1, Math.floor(t *= n)));
      return I[i](t - i);
    };
  }

  function quantize(interpolator, n) {
    var samples = new Array(n);
    for (var i = 0; i < n; ++i) samples[i] = interpolator(i / (n - 1));
    return samples;
  }

  var ramp$1 = scheme => rgbBasis(scheme[scheme.length - 1]);

  var scheme$6 = new Array(3).concat(
    "d8b365f5f5f55ab4ac",
    "a6611adfc27d80cdc1018571",
    "a6611adfc27df5f5f580cdc1018571",
    "8c510ad8b365f6e8c3c7eae55ab4ac01665e",
    "8c510ad8b365f6e8c3f5f5f5c7eae55ab4ac01665e",
    "8c510abf812ddfc27df6e8c3c7eae580cdc135978f01665e",
    "8c510abf812ddfc27df6e8c3f5f5f5c7eae580cdc135978f01665e",
    "5430058c510abf812ddfc27df6e8c3c7eae580cdc135978f01665e003c30",
    "5430058c510abf812ddfc27df6e8c3f5f5f5c7eae580cdc135978f01665e003c30"
  ).map(colors$1);

  var BrBG = ramp$1(scheme$6);

  var scheme$5 = new Array(3).concat(
    "e9a3c9f7f7f7a1d76a",
    "d01c8bf1b6dab8e1864dac26",
    "d01c8bf1b6daf7f7f7b8e1864dac26",
    "c51b7de9a3c9fde0efe6f5d0a1d76a4d9221",
    "c51b7de9a3c9fde0eff7f7f7e6f5d0a1d76a4d9221",
    "c51b7dde77aef1b6dafde0efe6f5d0b8e1867fbc414d9221",
    "c51b7dde77aef1b6dafde0eff7f7f7e6f5d0b8e1867fbc414d9221",
    "8e0152c51b7dde77aef1b6dafde0efe6f5d0b8e1867fbc414d9221276419",
    "8e0152c51b7dde77aef1b6dafde0eff7f7f7e6f5d0b8e1867fbc414d9221276419"
  ).map(colors$1);

  var PiYG = ramp$1(scheme$5);

  var scheme$4 = new Array(3).concat(
    "ef8a62f7f7f767a9cf",
    "ca0020f4a58292c5de0571b0",
    "ca0020f4a582f7f7f792c5de0571b0",
    "b2182bef8a62fddbc7d1e5f067a9cf2166ac",
    "b2182bef8a62fddbc7f7f7f7d1e5f067a9cf2166ac",
    "b2182bd6604df4a582fddbc7d1e5f092c5de4393c32166ac",
    "b2182bd6604df4a582fddbc7f7f7f7d1e5f092c5de4393c32166ac",
    "67001fb2182bd6604df4a582fddbc7d1e5f092c5de4393c32166ac053061",
    "67001fb2182bd6604df4a582fddbc7f7f7f7d1e5f092c5de4393c32166ac053061"
  ).map(colors$1);

  var RdBu = ramp$1(scheme$4);

  var scheme$3 = new Array(3).concat(
    "fc8d59ffffbf99d594",
    "d7191cfdae61abdda42b83ba",
    "d7191cfdae61ffffbfabdda42b83ba",
    "d53e4ffc8d59fee08be6f59899d5943288bd",
    "d53e4ffc8d59fee08bffffbfe6f59899d5943288bd",
    "d53e4ff46d43fdae61fee08be6f598abdda466c2a53288bd",
    "d53e4ff46d43fdae61fee08bffffbfe6f598abdda466c2a53288bd",
    "9e0142d53e4ff46d43fdae61fee08be6f598abdda466c2a53288bd5e4fa2",
    "9e0142d53e4ff46d43fdae61fee08bffffbfe6f598abdda466c2a53288bd5e4fa2"
  ).map(colors$1);

  var Spectral = ramp$1(scheme$3);

  var scheme$2 = new Array(3).concat(
    "deebf79ecae13182bd",
    "eff3ffbdd7e76baed62171b5",
    "eff3ffbdd7e76baed63182bd08519c",
    "eff3ffc6dbef9ecae16baed63182bd08519c",
    "eff3ffc6dbef9ecae16baed64292c62171b5084594",
    "f7fbffdeebf7c6dbef9ecae16baed64292c62171b5084594",
    "f7fbffdeebf7c6dbef9ecae16baed64292c62171b508519c08306b"
  ).map(colors$1);

  var Blues = ramp$1(scheme$2);

  var scheme$1 = new Array(3).concat(
    "e5f5e0a1d99b31a354",
    "edf8e9bae4b374c476238b45",
    "edf8e9bae4b374c47631a354006d2c",
    "edf8e9c7e9c0a1d99b74c47631a354006d2c",
    "edf8e9c7e9c0a1d99b74c47641ab5d238b45005a32",
    "f7fcf5e5f5e0c7e9c0a1d99b74c47641ab5d238b45005a32",
    "f7fcf5e5f5e0c7e9c0a1d99b74c47641ab5d238b45006d2c00441b"
  ).map(colors$1);

  var Greens = ramp$1(scheme$1);

  var scheme = new Array(3).concat(
    "fee0d2fc9272de2d26",
    "fee5d9fcae91fb6a4acb181d",
    "fee5d9fcae91fb6a4ade2d26a50f15",
    "fee5d9fcbba1fc9272fb6a4ade2d26a50f15",
    "fee5d9fcbba1fc9272fb6a4aef3b2ccb181d99000d",
    "fff5f0fee0d2fcbba1fc9272fb6a4aef3b2ccb181d99000d",
    "fff5f0fee0d2fcbba1fc9272fb6a4aef3b2ccb181da50f1567000d"
  ).map(colors$1);

  var Reds = ramp$1(scheme);

  function turbo(t) {
    t = Math.max(0, Math.min(1, t));
    return "rgb("
        + Math.max(0, Math.min(255, Math.round(34.61 + t * (1172.33 - t * (10793.56 - t * (33300.12 - t * (38394.49 - t * 14825.05))))))) + ", "
        + Math.max(0, Math.min(255, Math.round(23.31 + t * (557.33 + t * (1225.33 - t * (3574.96 - t * (1073.77 + t * 707.56))))))) + ", "
        + Math.max(0, Math.min(255, Math.round(27.2 + t * (3211.1 - t * (15327.97 - t * (27814 - t * (22569.18 - t * 6838.66)))))))
        + ")";
  }

  function initRange(domain, range) {
    switch (arguments.length) {
      case 0: break;
      case 1: this.range(domain); break;
      default: this.range(range).domain(domain); break;
    }
    return this;
  }

  function initInterpolator(domain, interpolator) {
    switch (arguments.length) {
      case 0: break;
      case 1: {
        if (typeof domain === "function") this.interpolator(domain);
        else this.range(domain);
        break;
      }
      default: {
        this.domain(domain);
        if (typeof interpolator === "function") this.interpolator(interpolator);
        else this.range(interpolator);
        break;
      }
    }
    return this;
  }

  const implicit = Symbol("implicit");

  function ordinal$1() {
    var index = new InternMap(),
        domain = [],
        range = [],
        unknown = implicit;

    function scale(d) {
      let i = index.get(d);
      if (i === undefined) {
        if (unknown !== implicit) return unknown;
        index.set(d, i = domain.push(d) - 1);
      }
      return range[i % range.length];
    }

    scale.domain = function(_) {
      if (!arguments.length) return domain.slice();
      domain = [], index = new InternMap();
      for (const value of _) {
        if (index.has(value)) continue;
        index.set(value, domain.push(value) - 1);
      }
      return scale;
    };

    scale.range = function(_) {
      return arguments.length ? (range = Array.from(_), scale) : range.slice();
    };

    scale.unknown = function(_) {
      return arguments.length ? (unknown = _, scale) : unknown;
    };

    scale.copy = function() {
      return ordinal$1(domain, range).unknown(unknown);
    };

    initRange.apply(scale, arguments);

    return scale;
  }

  function identity$1(x) {
    return x;
  }

  function tickFormat$1(start, stop, count, specifier) {
    var step = tickStep$1(start, stop, count),
        precision;
    specifier = formatSpecifier$1(specifier == null ? ",f" : specifier);
    switch (specifier.type) {
      case "s": {
        var value = Math.max(Math.abs(start), Math.abs(stop));
        if (specifier.precision == null && !isNaN(precision = precisionPrefix$1(step, value))) specifier.precision = precision;
        return formatPrefix$1(specifier, value);
      }
      case "":
      case "e":
      case "g":
      case "p":
      case "r": {
        if (specifier.precision == null && !isNaN(precision = precisionRound$1(step, Math.max(Math.abs(start), Math.abs(stop))))) specifier.precision = precision - (specifier.type === "e");
        break;
      }
      case "f":
      case "%": {
        if (specifier.precision == null && !isNaN(precision = precisionFixed$1(step))) specifier.precision = precision - (specifier.type === "%") * 2;
        break;
      }
    }
    return format$1(specifier);
  }

  function linearish$1(scale) {
    var domain = scale.domain;

    scale.ticks = function(count) {
      var d = domain();
      return ticks$1(d[0], d[d.length - 1], count == null ? 10 : count);
    };

    scale.tickFormat = function(count, specifier) {
      var d = domain();
      return tickFormat$1(d[0], d[d.length - 1], count == null ? 10 : count, specifier);
    };

    scale.nice = function(count) {
      if (count == null) count = 10;

      var d = domain();
      var i0 = 0;
      var i1 = d.length - 1;
      var start = d[i0];
      var stop = d[i1];
      var prestep;
      var step;
      var maxIter = 10;

      if (stop < start) {
        step = start, start = stop, stop = step;
        step = i0, i0 = i1, i1 = step;
      }
      
      while (maxIter-- > 0) {
        step = tickIncrement(start, stop, count);
        if (step === prestep) {
          d[i0] = start;
          d[i1] = stop;
          return domain(d);
        } else if (step > 0) {
          start = Math.floor(start / step) * step;
          stop = Math.ceil(stop / step) * step;
        } else if (step < 0) {
          start = Math.ceil(start * step) / step;
          stop = Math.floor(stop * step) / step;
        } else {
          break;
        }
        prestep = step;
      }

      return scale;
    };

    return scale;
  }

  function transformer$1() {
    var x0 = 0,
        x1 = 1,
        t0,
        t1,
        k10,
        transform,
        interpolator = identity$1,
        clamp = false,
        unknown;

    function scale(x) {
      return x == null || isNaN(x = +x) ? unknown : interpolator(k10 === 0 ? 0.5 : (x = (transform(x) - t0) * k10, clamp ? Math.max(0, Math.min(1, x)) : x));
    }

    scale.domain = function(_) {
      return arguments.length ? ([x0, x1] = _, t0 = transform(x0 = +x0), t1 = transform(x1 = +x1), k10 = t0 === t1 ? 0 : 1 / (t1 - t0), scale) : [x0, x1];
    };

    scale.clamp = function(_) {
      return arguments.length ? (clamp = !!_, scale) : clamp;
    };

    scale.interpolator = function(_) {
      return arguments.length ? (interpolator = _, scale) : interpolator;
    };

    function range(interpolate) {
      return function(_) {
        var r0, r1;
        return arguments.length ? ([r0, r1] = _, interpolator = interpolate(r0, r1), scale) : [interpolator(0), interpolator(1)];
      };
    }

    scale.range = range(interpolate$1);

    scale.rangeRound = range(interpolateRound$1);

    scale.unknown = function(_) {
      return arguments.length ? (unknown = _, scale) : unknown;
    };

    return function(t) {
      transform = t, t0 = t(x0), t1 = t(x1), k10 = t0 === t1 ? 0 : 1 / (t1 - t0);
      return scale;
    };
  }

  function copy$1(source, target) {
    return target
        .domain(source.domain())
        .interpolator(source.interpolator())
        .clamp(source.clamp())
        .unknown(source.unknown());
  }

  function sequential$1() {
    var scale = linearish$1(transformer$1()(identity$1));

    scale.copy = function() {
      return copy$1(scale, sequential$1());
    };

    return initInterpolator.apply(scale, arguments);
  }

  function transformer() {
    var x0 = 0,
        x1 = 0.5,
        x2 = 1,
        s = 1,
        t0,
        t1,
        t2,
        k10,
        k21,
        interpolator = identity$1,
        transform,
        clamp = false,
        unknown;

    function scale(x) {
      return isNaN(x = +x) ? unknown : (x = 0.5 + ((x = +transform(x)) - t1) * (s * x < s * t1 ? k10 : k21), interpolator(clamp ? Math.max(0, Math.min(1, x)) : x));
    }

    scale.domain = function(_) {
      return arguments.length ? ([x0, x1, x2] = _, t0 = transform(x0 = +x0), t1 = transform(x1 = +x1), t2 = transform(x2 = +x2), k10 = t0 === t1 ? 0 : 0.5 / (t1 - t0), k21 = t1 === t2 ? 0 : 0.5 / (t2 - t1), s = t1 < t0 ? -1 : 1, scale) : [x0, x1, x2];
    };

    scale.clamp = function(_) {
      return arguments.length ? (clamp = !!_, scale) : clamp;
    };

    scale.interpolator = function(_) {
      return arguments.length ? (interpolator = _, scale) : interpolator;
    };

    function range(interpolate) {
      return function(_) {
        var r0, r1, r2;
        return arguments.length ? ([r0, r1, r2] = _, interpolator = piecewise(interpolate, [r0, r1, r2]), scale) : [interpolator(0), interpolator(0.5), interpolator(1)];
      };
    }

    scale.range = range(interpolate$1);

    scale.rangeRound = range(interpolateRound$1);

    scale.unknown = function(_) {
      return arguments.length ? (unknown = _, scale) : unknown;
    };

    return function(t) {
      transform = t, t0 = t(x0), t1 = t(x1), t2 = t(x2), k10 = t0 === t1 ? 0 : 0.5 / (t1 - t0), k21 = t1 === t2 ? 0 : 0.5 / (t2 - t1), s = t1 < t0 ? -1 : 1;
      return scale;
    };
  }

  function diverging$1() {
    var scale = linearish$1(transformer()(identity$1));

    scale.copy = function() {
      return copy$1(scale, diverging$1());
    };

    return initInterpolator.apply(scale, arguments);
  }

  var isEqual_1;
  var hasRequiredIsEqual;

  function requireIsEqual () {
  	if (hasRequiredIsEqual) return isEqual_1;
  	hasRequiredIsEqual = 1;
  	var baseIsEqual = require_baseIsEqual();

  	/**
  	 * Performs a deep comparison between two values to determine if they are
  	 * equivalent.
  	 *
  	 * **Note:** This method supports comparing arrays, array buffers, booleans,
  	 * date objects, error objects, maps, numbers, `Object` objects, regexes,
  	 * sets, strings, symbols, and typed arrays. `Object` objects are compared
  	 * by their own, not inherited, enumerable properties. Functions and DOM
  	 * nodes are compared by strict equality, i.e. `===`.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 0.1.0
  	 * @category Lang
  	 * @param {*} value The value to compare.
  	 * @param {*} other The other value to compare.
  	 * @returns {boolean} Returns `true` if the values are equivalent, else `false`.
  	 * @example
  	 *
  	 * var object = { 'a': 1 };
  	 * var other = { 'a': 1 };
  	 *
  	 * _.isEqual(object, other);
  	 * // => true
  	 *
  	 * object === other;
  	 * // => false
  	 */
  	function isEqual(value, other) {
  	  return baseIsEqual(value, other);
  	}

  	isEqual_1 = isEqual;
  	return isEqual_1;
  }

  var isEqualExports = requireIsEqual();
  var isEqual = /*@__PURE__*/getDefaultExportFromCjs(isEqualExports);

  var uniqBy_1;
  var hasRequiredUniqBy;

  function requireUniqBy () {
  	if (hasRequiredUniqBy) return uniqBy_1;
  	hasRequiredUniqBy = 1;
  	var baseIteratee = require_baseIteratee(),
  	    baseUniq = require_baseUniq();

  	/**
  	 * This method is like `_.uniq` except that it accepts `iteratee` which is
  	 * invoked for each element in `array` to generate the criterion by which
  	 * uniqueness is computed. The order of result values is determined by the
  	 * order they occur in the array. The iteratee is invoked with one argument:
  	 * (value).
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 4.0.0
  	 * @category Array
  	 * @param {Array} array The array to inspect.
  	 * @param {Function} [iteratee=_.identity] The iteratee invoked per element.
  	 * @returns {Array} Returns the new duplicate free array.
  	 * @example
  	 *
  	 * _.uniqBy([2.1, 1.2, 2.3], Math.floor);
  	 * // => [2.1, 1.2]
  	 *
  	 * // The `_.property` iteratee shorthand.
  	 * _.uniqBy([{ 'x': 1 }, { 'x': 2 }, { 'x': 1 }], 'x');
  	 * // => [{ 'x': 1 }, { 'x': 2 }]
  	 */
  	function uniqBy(array, iteratee) {
  	  return (array && array.length) ? baseUniq(array, baseIteratee(iteratee, 2)) : [];
  	}

  	uniqBy_1 = uniqBy;
  	return uniqBy_1;
  }

  var uniqByExports = requireUniqBy();
  var uniqBy = /*@__PURE__*/getDefaultExportFromCjs(uniqByExports);

  var NO_COLOR = "#cccccc";
  var sequential = {
    interpolateBlues: {
      value: Blues,
      label: "Blues (sequential)"
    },
    interpolateGreens: {
      value: Greens,
      label: "Greens (sequential)"
    },
    interpolateReds: {
      value: Reds,
      label: "Reds (sequential)"
    }
  };
  var diverging = {
    interpolateRdBu: {
      value: RdBu,
      label: "RdBu (diverging)"
    },
    interpolateBrBG: {
      value: BrBG,
      label: "BrBG (diverging)"
    },
    interpolatePiYG: {
      value: PiYG,
      label: "PiYG (diverging)"
    }
  };
  var ordinal = {
    schemeCategory10: {
      value: category10,
      label: "Category10 (ordinal)"
    },
    interpolateTurbo: {
      value: turbo,
      label: "Interpolate Turbo (ordinal)"
    },
    interpolateSpectral: {
      value: Spectral,
      label: "Interpolate Spectral (ordinal)"
    }
  };
  /**
   * @constant
   * @description Color presets objects
   */
  var colorPresets = {
    sequential: sequential,
    diverging: diverging,
    ordinal: ordinal
  };

  /**
   * @constant
   * @description Scale types (names)
   */
  var scaleTypes = Object.keys(colorPresets);

  /**
   *
   * @param {*} scaleType
   * @param {*} domain
   * @param {*} interpolator
   * @returns {function} a d3 scale
   */
  function getPresetScale(scaleType, domain, interpolator) {
    if (scaleType === "sequential") {
      if (!colorPresets.sequential[interpolator]) {
        throw new RawGraphsError("interpolator " + interpolator + " not valid for sequential scaletype");
      }
      return sequential$1(colorPresets.sequential[interpolator].value).domain(domain).unknown(NO_COLOR).clamp(true);
    } else if (scaleType === "diverging") {
      if (!colorPresets.diverging[interpolator]) {
        throw new RawGraphsError("interpolator " + interpolator + " not valid for diverging scaletype");
      }
      return diverging$1(colorPresets.diverging[interpolator].value).domain(domain).unknown(NO_COLOR).clamp(true);
    } else {
      if (!colorPresets.ordinal[interpolator]) {
        throw new RawGraphsError("interpolator " + interpolator + " not valid for ordinal scaletype");
      }
      var interpolatorValue = colorPresets.ordinal[interpolator].value;
      var scaleRange = Array.isArray(interpolatorValue) ? interpolatorValue : quantize(interpolatorValue, domain.length);
      var finalDomain = domain;
      if (scaleRange.length < domain.length) {
        finalDomain = domain.slice(0, scaleRange.length);
      }
      return ordinal$1().domain(finalDomain).range(scaleRange).unknown(NO_COLOR);
    }
  }

  /**
   * Extracts the color domain, given a color dataset, a color data type and a scale type
   * for sequential scales will return 2 points domain (min and max values)
   * for diverging scales will have 3 points domain (min value, mid value and max value)
   * for ordinal scales the domain consists of all unique values found in the color dataset
   * @param {*} colorDataset
   * @param {*} colorDataType
   * @param {*} scaleType
   * @returns {Array}
   */
  function getColorDomain(colorDataset, colorDataType, scaleType) {
    var sample = get$2(colorDataset, "[0]");
    var sampleDataType = sample !== undefined ? getValueType(sample) : colorDataType;
    if (sampleDataType === "string" || scaleType === "ordinal") {
      return uniqBy([].concat(colorDataset), function (item) {
        return item && item.toString();
      }).sort();
    } else {
      var typedDataset = colorDataset;
      if (scaleType === "diverging") {
        var minValue = min(typedDataset);
        var maxValue = max$1(typedDataset);
        var midValue = 0;
        if (sampleDataType === "date") {
          midValue = new Date((minValue.getTime() + maxValue.getTime()) / 2);
        } else {
          midValue = (minValue + maxValue) / 2;
        }
        return [minValue, midValue, maxValue];
      } else {
        return extent(typedDataset);
      }
    }
  }
  function finalizeScale(inputScale, userScaleValuesMapped, scaleType) {
    if (inputScale.range && isEqual(inputScale.range().map(function (d) {
      return color$1(d).formatHex();
    }), userScaleValuesMapped.range)) {
      return inputScale.copy().domain(userScaleValuesMapped.domain);
    } else {
      if (scaleType === "ordinal") {
        return inputScale.copy().domain(userScaleValuesMapped.domain).range(userScaleValuesMapped.range);
      } else {
        return inputScale.copy().domain(userScaleValuesMapped.domain).interpolator(rgbBasis(userScaleValuesMapped.range));
      }
    }
  }
  function getUserScaleValuesMapped(userScaleValues) {
    return {
      range: userScaleValues.map(function (item) {
        return item.range;
      }),
      domain: userScaleValues.map(function (item) {
        return item.domain;
      })
    };
  }

  /**
   * Compute the initial ranges and domains, given a domain, a scale type and an interpolator. Used to initialize the values that can be overridden by the user
   * @param {*} domain
   * @param {*} scaleType
   * @param {*} interpolator
   * @returns {Array.<Object>}
   */
  function getInitialScaleValues(domain, scaleType, interpolator) {
    var inputScale = getPresetScale(scaleType, domain, interpolator);
    return domain.map(function (d, i) {
      return {
        domain: d,
        range: color$1(inputScale(d)).formatHex(),
        index: i
      };
    });
  }

  /**
   *
   * @param {Array} colorDataset the array of values of the dataset mapped on the color dimension
   * @param {'number'|'string'|'date'|DataTypeObject} colorDataType the type of the
   * @param {string} scaleType the name of the scale type used
   * @param {string} interpolator the name of the interpolator used (must be compatible with scaleType)
   * @param {Array.<Object>} userScaleValues overrides of ranges/domains points provided by the user
   * @returns {function} The d3 color scale
   */
  function getColorScale(colorDataset, colorDataType, scaleType, interpolator, userScaleValues) {
    if (!colorDataset || !colorDataset.length || !colorDataType) {
      return getDefaultColorScale(NO_COLOR);
    }
    var domain = getColorDomain(colorDataset, colorDataType, scaleType);
    var presetScale = getPresetScale(scaleType, domain, interpolator);
    var scaleValues = userScaleValues || getInitialScaleValues(domain, scaleType, interpolator);
    var scaleValuesMapped = getUserScaleValuesMapped(scaleValues);
    var finalScale = finalizeScale(presetScale, scaleValuesMapped, scaleType);
    return finalScale;
  }

  /**
   * @param {*} defaultColor
   * @returns A d3 scale that map any value to the default color.
   */
  function getDefaultColorScale(defaultColor) {
    return ordinal$1().unknown(defaultColor);
  }

  /**
   * @description gets the array of names of available scale types, given the color data type and color dataset
   * @param {*} colorDataType
   * @param {*} colorDataset
   * @returns {Array.<string>}
   */
  function getAvailableScaleTypes(colorDataType, colorDataset) {
    if (!colorDataset || !Array.isArray(colorDataset) || !colorDataset.length) {
      return ["ordinal"];
    }
    if (colorDataType === "number" || colorDataType === "date") {
      var sample = colorDataset[0];
      var valueType = getValueType(sample);
      if (valueType === "number" || valueType === "date") {
        return scaleTypes;
      }
    }
    return ["ordinal"];
  }

  /** Error message constants. */

  var negate_1;
  var hasRequiredNegate;

  function requireNegate () {
  	if (hasRequiredNegate) return negate_1;
  	hasRequiredNegate = 1;
  	var FUNC_ERROR_TEXT = 'Expected a function';

  	/**
  	 * Creates a function that negates the result of the predicate `func`. The
  	 * `func` predicate is invoked with the `this` binding and arguments of the
  	 * created function.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 3.0.0
  	 * @category Function
  	 * @param {Function} predicate The predicate to negate.
  	 * @returns {Function} Returns the new negated function.
  	 * @example
  	 *
  	 * function isEven(n) {
  	 *   return n % 2 == 0;
  	 * }
  	 *
  	 * _.filter([1, 2, 3, 4, 5, 6], _.negate(isEven));
  	 * // => [1, 3, 5]
  	 */
  	function negate(predicate) {
  	  if (typeof predicate != 'function') {
  	    throw new TypeError(FUNC_ERROR_TEXT);
  	  }
  	  return function() {
  	    var args = arguments;
  	    switch (args.length) {
  	      case 0: return !predicate.call(this);
  	      case 1: return !predicate.call(this, args[0]);
  	      case 2: return !predicate.call(this, args[0], args[1]);
  	      case 3: return !predicate.call(this, args[0], args[1], args[2]);
  	    }
  	    return !predicate.apply(this, args);
  	  };
  	}

  	negate_1 = negate;
  	return negate_1;
  }

  var _basePickBy;
  var hasRequired_basePickBy;

  function require_basePickBy () {
  	if (hasRequired_basePickBy) return _basePickBy;
  	hasRequired_basePickBy = 1;
  	var baseGet = require_baseGet(),
  	    baseSet = require_baseSet(),
  	    castPath = require_castPath();

  	/**
  	 * The base implementation of  `_.pickBy` without support for iteratee shorthands.
  	 *
  	 * @private
  	 * @param {Object} object The source object.
  	 * @param {string[]} paths The property paths to pick.
  	 * @param {Function} predicate The function invoked per property.
  	 * @returns {Object} Returns the new object.
  	 */
  	function basePickBy(object, paths, predicate) {
  	  var index = -1,
  	      length = paths.length,
  	      result = {};

  	  while (++index < length) {
  	    var path = paths[index],
  	        value = baseGet(object, path);

  	    if (predicate(value, path)) {
  	      baseSet(result, castPath(path, object), value);
  	    }
  	  }
  	  return result;
  	}

  	_basePickBy = basePickBy;
  	return _basePickBy;
  }

  var _getSymbolsIn;
  var hasRequired_getSymbolsIn;

  function require_getSymbolsIn () {
  	if (hasRequired_getSymbolsIn) return _getSymbolsIn;
  	hasRequired_getSymbolsIn = 1;
  	var arrayPush = require_arrayPush(),
  	    getPrototype = require_getPrototype(),
  	    getSymbols = require_getSymbols(),
  	    stubArray = requireStubArray();

  	/* Built-in method references for those with the same name as other `lodash` methods. */
  	var nativeGetSymbols = Object.getOwnPropertySymbols;

  	/**
  	 * Creates an array of the own and inherited enumerable symbols of `object`.
  	 *
  	 * @private
  	 * @param {Object} object The object to query.
  	 * @returns {Array} Returns the array of symbols.
  	 */
  	var getSymbolsIn = !nativeGetSymbols ? stubArray : function(object) {
  	  var result = [];
  	  while (object) {
  	    arrayPush(result, getSymbols(object));
  	    object = getPrototype(object);
  	  }
  	  return result;
  	};

  	_getSymbolsIn = getSymbolsIn;
  	return _getSymbolsIn;
  }

  /**
   * This function is like
   * [`Object.keys`](http://ecma-international.org/ecma-262/7.0/#sec-object.keys)
   * except that it includes inherited enumerable properties.
   *
   * @private
   * @param {Object} object The object to query.
   * @returns {Array} Returns the array of property names.
   */

  var _nativeKeysIn;
  var hasRequired_nativeKeysIn;

  function require_nativeKeysIn () {
  	if (hasRequired_nativeKeysIn) return _nativeKeysIn;
  	hasRequired_nativeKeysIn = 1;
  	function nativeKeysIn(object) {
  	  var result = [];
  	  if (object != null) {
  	    for (var key in Object(object)) {
  	      result.push(key);
  	    }
  	  }
  	  return result;
  	}

  	_nativeKeysIn = nativeKeysIn;
  	return _nativeKeysIn;
  }

  var _baseKeysIn;
  var hasRequired_baseKeysIn;

  function require_baseKeysIn () {
  	if (hasRequired_baseKeysIn) return _baseKeysIn;
  	hasRequired_baseKeysIn = 1;
  	var isObject = requireIsObject(),
  	    isPrototype = require_isPrototype(),
  	    nativeKeysIn = require_nativeKeysIn();

  	/** Used for built-in method references. */
  	var objectProto = Object.prototype;

  	/** Used to check objects for own properties. */
  	var hasOwnProperty = objectProto.hasOwnProperty;

  	/**
  	 * The base implementation of `_.keysIn` which doesn't treat sparse arrays as dense.
  	 *
  	 * @private
  	 * @param {Object} object The object to query.
  	 * @returns {Array} Returns the array of property names.
  	 */
  	function baseKeysIn(object) {
  	  if (!isObject(object)) {
  	    return nativeKeysIn(object);
  	  }
  	  var isProto = isPrototype(object),
  	      result = [];

  	  for (var key in object) {
  	    if (!(key == 'constructor' && (isProto || !hasOwnProperty.call(object, key)))) {
  	      result.push(key);
  	    }
  	  }
  	  return result;
  	}

  	_baseKeysIn = baseKeysIn;
  	return _baseKeysIn;
  }

  var keysIn_1;
  var hasRequiredKeysIn;

  function requireKeysIn () {
  	if (hasRequiredKeysIn) return keysIn_1;
  	hasRequiredKeysIn = 1;
  	var arrayLikeKeys = require_arrayLikeKeys(),
  	    baseKeysIn = require_baseKeysIn(),
  	    isArrayLike = requireIsArrayLike();

  	/**
  	 * Creates an array of the own and inherited enumerable property names of `object`.
  	 *
  	 * **Note:** Non-object values are coerced to objects.
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 3.0.0
  	 * @category Object
  	 * @param {Object} object The object to query.
  	 * @returns {Array} Returns the array of property names.
  	 * @example
  	 *
  	 * function Foo() {
  	 *   this.a = 1;
  	 *   this.b = 2;
  	 * }
  	 *
  	 * Foo.prototype.c = 3;
  	 *
  	 * _.keysIn(new Foo);
  	 * // => ['a', 'b', 'c'] (iteration order is not guaranteed)
  	 */
  	function keysIn(object) {
  	  return isArrayLike(object) ? arrayLikeKeys(object, true) : baseKeysIn(object);
  	}

  	keysIn_1 = keysIn;
  	return keysIn_1;
  }

  var _getAllKeysIn;
  var hasRequired_getAllKeysIn;

  function require_getAllKeysIn () {
  	if (hasRequired_getAllKeysIn) return _getAllKeysIn;
  	hasRequired_getAllKeysIn = 1;
  	var baseGetAllKeys = require_baseGetAllKeys(),
  	    getSymbolsIn = require_getSymbolsIn(),
  	    keysIn = requireKeysIn();

  	/**
  	 * Creates an array of own and inherited enumerable property names and
  	 * symbols of `object`.
  	 *
  	 * @private
  	 * @param {Object} object The object to query.
  	 * @returns {Array} Returns the array of property names and symbols.
  	 */
  	function getAllKeysIn(object) {
  	  return baseGetAllKeys(object, keysIn, getSymbolsIn);
  	}

  	_getAllKeysIn = getAllKeysIn;
  	return _getAllKeysIn;
  }

  var pickBy_1;
  var hasRequiredPickBy;

  function requirePickBy () {
  	if (hasRequiredPickBy) return pickBy_1;
  	hasRequiredPickBy = 1;
  	var arrayMap = require_arrayMap(),
  	    baseIteratee = require_baseIteratee(),
  	    basePickBy = require_basePickBy(),
  	    getAllKeysIn = require_getAllKeysIn();

  	/**
  	 * Creates an object composed of the `object` properties `predicate` returns
  	 * truthy for. The predicate is invoked with two arguments: (value, key).
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 4.0.0
  	 * @category Object
  	 * @param {Object} object The source object.
  	 * @param {Function} [predicate=_.identity] The function invoked per property.
  	 * @returns {Object} Returns the new object.
  	 * @example
  	 *
  	 * var object = { 'a': 1, 'b': '2', 'c': 3 };
  	 *
  	 * _.pickBy(object, _.isNumber);
  	 * // => { 'a': 1, 'c': 3 }
  	 */
  	function pickBy(object, predicate) {
  	  if (object == null) {
  	    return {};
  	  }
  	  var props = arrayMap(getAllKeysIn(object), function(prop) {
  	    return [prop];
  	  });
  	  predicate = baseIteratee(predicate);
  	  return basePickBy(object, props, function(value, path) {
  	    return predicate(value, path[0]);
  	  });
  	}

  	pickBy_1 = pickBy;
  	return pickBy_1;
  }

  var omitBy_1;
  var hasRequiredOmitBy;

  function requireOmitBy () {
  	if (hasRequiredOmitBy) return omitBy_1;
  	hasRequiredOmitBy = 1;
  	var baseIteratee = require_baseIteratee(),
  	    negate = requireNegate(),
  	    pickBy = requirePickBy();

  	/**
  	 * The opposite of `_.pickBy`; this method creates an object composed of
  	 * the own and inherited enumerable string keyed properties of `object` that
  	 * `predicate` doesn't return truthy for. The predicate is invoked with two
  	 * arguments: (value, key).
  	 *
  	 * @static
  	 * @memberOf _
  	 * @since 4.0.0
  	 * @category Object
  	 * @param {Object} object The source object.
  	 * @param {Function} [predicate=_.identity] The function invoked per property.
  	 * @returns {Object} Returns the new object.
  	 * @example
  	 *
  	 * var object = { 'a': 1, 'b': '2', 'c': 3 };
  	 *
  	 * _.omitBy(object, _.isNumber);
  	 * // => { 'b': '2' }
  	 */
  	function omitBy(object, predicate) {
  	  return pickBy(object, negate(baseIteratee(predicate)));
  	}

  	omitBy_1 = omitBy;
  	return omitBy_1;
  }

  var omitByExports = requireOmitBy();
  var omitBy = /*@__PURE__*/getDefaultExportFromCjs(omitByExports);

  /**
   * @constant
   * @global
   * @description base options that are injected in all charts and extended by the visualOptions declared by the chart implementation
   * @type {Object}
   * @default
   */
  exports.baseOptions = {
    width: {
      type: "number",
      label: "Width (px)",
      "default": 805,
      container: "width",
      group: "artboard"
    },
    height: {
      type: "number",
      label: "Height (px)",
      "default": 600,
      container: "height",
      group: "artboard"
    },
    background: {
      type: "color",
      label: "Background",
      "default": "#FFFFFF",
      group: "artboard"
    }
  };

  /**
   *
   * @param {*} newOptions options that will be merged with baseOptions
   */

  function overrideBaseOptions(newOptions) {
    exports.baseOptions = _extends({}, exports.baseOptions, newOptions);
  }
  function getDefaultOptionsValues(definition, mapping) {
    //repeated options are empy at beginning
    return mapValues(definition, function (field) {
      if (!field.repeatFor) {
        return field["default"];
      }
      var mappingItem = get$2(mapping, field.repeatFor);
      var mappingValue = get$2(mappingItem, "value", []);
      var repeatDefault = get$2(field, repeatDefault);
      var getDefaultValue = function getDefaultValue(field, idx) {
        return field["default"];
      };
      if (Array.isArray(repeatDefault)) {
        getDefaultValue = function getDefaultValue(field, idx) {
          return get$2(repeatDefault, "[" + idx + "]", field["default"]);
        };
      }
      return mappingValue.map(function (v, i) {
        return getDefaultValue(field, i);
      });
    });
  }
  function getOptionsConfig(visualModelOptions) {
    return _extends({}, exports.baseOptions, visualModelOptions || {});
  }

  /**
   * Helper function for checking predicates, used in getEnabledOptions
   *
   * @param {*} conditionObject
   * @param {*} values
   */
  function checkPredicates(conditionObject, values) {
    var tests = Object.keys(conditionObject).map(function (key) {
      return values[key] === conditionObject[key];
    });
    if (tests.filter(function (x) {
      return !!x;
    }).length) {
      return false;
    } else {
      return true;
    }
  }
  function checkMapping(requiredDimensions, mapping, optionName) {
    if (!requiredDimensions) {
      return true;
    }
    if (requiredDimensions && !Array.isArray(requiredDimensions)) {
      throw new RawGraphsError("the property \"requiredDimensions\" on " + optionName + " option definition must be an array, if present");
    }
    var unmappedDimensions = requiredDimensions.map(function (r) {
      return get$2(mapping[r], "value", []);
    }).filter(function (x) {
      return !x.length;
    });
    return unmappedDimensions.length === 0;
  }
  function getEnabledOptions(definition, values, mapping) {
    var out = {};
    Object.keys(definition).forEach(function (optionName) {
      out[optionName] = true;
      if (isPlainObject(definition[optionName].disabled)) {
        out[optionName] = out[optionName] && checkPredicates(definition[optionName].disabled, values);
      }
      if (Array.isArray(definition[optionName].requiredDimensions)) {
        out[optionName] = out[optionName] && checkMapping(definition[optionName].requiredDimensions, mapping, optionName);
      }
    });
    return out;
  }
  function getContainerOptionValue(item, optionsConfig, optionsValues) {
    var currentConfig = optionsConfig[item];
    var modifier = optionsValues[item] || 0;
    if (isPlainObject(currentConfig.containerCondition)) {
      var tests = Object.keys(currentConfig.containerCondition).map(function (key) {
        return optionsValues[key] === currentConfig.containerCondition[key];
      });
      if (tests.filter(function (x) {
        return !!x;
      }).length) {
        return modifier;
      }
      return 0;
    } else {
      return modifier;
    }
  }
  function getContainerOptions(optionsConfig, optionsValues) {
    var widthOptions = Object.keys(optionsConfig).filter(function (name) {
      return get$2(optionsConfig[name], "container") === "width";
    });
    var heightOptions = Object.keys(optionsConfig).filter(function (name) {
      return get$2(optionsConfig[name], "container") === "height";
    });
    var backgroundOptions = Object.keys(optionsConfig).filter(function (name) {
      var container = get$2(optionsConfig[name], "container");
      return get$2(container, "style") === "background";
    });
    var width = widthOptions.reduce(function (acc, item) {
      var modifier = getContainerOptionValue(item, optionsConfig, optionsValues);
      return acc + modifier;
    }, 0);
    var height = heightOptions.reduce(function (acc, item) {
      var modifier = getContainerOptionValue(item, optionsConfig, optionsValues);
      return acc + modifier;
    }, 0);
    var style = {};
    if (backgroundOptions.length) {
      style["background"] = optionsValues[backgroundOptions[0]];
    }
    return {
      width: width,
      height: height,
      style: style
    };
  }
  function validateEnum(def, value) {
    var validValues = get$2(def, "options", []);
    if (validValues.length && validValues.indexOf(value) === -1) {
      throw new RawGraphsError(value + " is not a valid option");
    }
    return value;
  }
  function validateText(def, value) {
    if (!isString(value)) {
      throw new RawGraphsError("String expected");
    }
    validateEnum(value);
    var len = get$2(value, "length");
    var minLength = get$2(def, "minLength");
    if (minLength !== undefined && len < minLength) {
      throw new RawGraphsError("Min length is " + minLength);
    }
    var maxLength = get$2(def, "maxLength");
    if (maxLength !== undefined && len > maxLength) {
      throw new RawGraphsError("Max length is " + maxLength);
    }
    return value;
  }
  function validateNumber(def, value) {
    if (!isNumber(value)) {
      throw new RawGraphsError("Number expected");
    }
    validateEnum(value);
    return value;
  }
  function validateRange(def, value) {
    return value;
  }
  function validateColor(def, value) {
    validateEnum(value);
    return value;
  }
  function simplifyDataType(dataType) {
    return dataType ? dataType.type || dataType : dataType;
  }
  function validateColorScale(def, value, mapping, dataTypes, data, vizData, chartImplementation, visualOptions) {
    var colorDataset, colorDataType, mappingValue;
    var domainFunction = def.domain;
    if (domainFunction) {
      var annotatedMapping = annotateMapping(chartImplementation.dimensions, mapping, dataTypes);
      Object.keys(annotatedMapping).forEach(function (k) {
        if (Array.isArray(annotatedMapping[k].dataType)) {
          annotatedMapping[k].dataType = annotatedMapping[k].dataType.map(simplifyDataType);
        } else {
          annotatedMapping[k].dataType = simplifyDataType(annotatedMapping[k].dataType);
        }
      });
      var _chartImplementation$ = chartImplementation[domainFunction](vizData, annotatedMapping, visualOptions),
        domain = _chartImplementation$.domain,
        type = _chartImplementation$.type;
      colorDataset = domain;
      colorDataType = type;
    } else {
      var dimension = def.dimension;
      !!dataTypes[mappingValue];
      mappingValue = get$2(mapping, "[" + dimension + "].value");
      colorDataset = vizData.map(function (d) {
        return get$2(d, def.dimension);
      });
      colorDataType = dataTypes[mappingValue] ? getTypeName(dataTypes[mappingValue]) : "string";
    }
    var scaleType = value.scaleType,
      interpolator = value.interpolator,
      userScaleValues = value.userScaleValues,
      _value$defaultColor = value.defaultColor,
      defaultColor = _value$defaultColor === void 0 ? "#cccccc" : _value$defaultColor;
    if (!scaleType || !interpolator) {
      return getDefaultColorScale(defaultColor);
    }
    var typedUserScaleValues = colorDataType === "date" ? userScaleValues.map(function (x) {
      return {
        domain: new Date(x.domain),
        range: x.range
      };
    }) : userScaleValues;

    //#TODO CHECK condition
    var filledDataset = colorDataset ? colorDataset.filter(function (x) {
      return x !== undefined;
    }) : colorDataset;
    // const scaleCondition = ((!domainFunction && (!isDimension || (mappingValue && mappingValue.length > 0))) || (domainFunction && colorDataset.length > 0))
    var scaleCondition = colorDataType && filledDataset && filledDataset.length > 0;
    var scale = scaleCondition ? getColorScale(colorDataset, colorDataType, scaleType, interpolator, typedUserScaleValues) : getDefaultColorScale(defaultColor);
    return scale;
  }
  function validateBoolean(def, value) {
    return value;
  }

  /**
   * default validators.
   */
  var validators = {
    text: validateText,
    number: validateNumber,
    range: validateRange,
    color: validateColor,
    colorScale: validateColorScale,
    "boolean": validateBoolean
  };

  /**
   * options validation and deserialization
   *
   * @param {object} optionsConfig
   * @param {object} optionsValues
   */
  function validateOptions(optionsConfig, optionsValues, mapping, dataTypes, data, vizData, chartImplementation) {
    var validated = {};
    var errors = {};

    //validating not undefined values
    Object.keys(optionsValues).filter(function (k) {
      return optionsValues[k] !== undefined;
    }).map(function (name) {
      var optionConfig = optionsConfig[name];
      if (!optionConfig) {
        throw new ValidationError("Visual option " + name + " is not available");
      }
      var validator = get$2(validators, optionConfig.type);
      var repeatFor = get$2(optionConfig, "repeatFor");
      if (validator) {
        if (!repeatFor) {
          //simple case: options is not repeated
          try {
            validated[name] = validator(optionConfig, optionsValues[name], mapping, dataTypes, data, vizData, chartImplementation, optionsValues);
          } catch (err) {
            process.env.NODE_ENV === "development" && console.error(err);
            errors[name] = err.message;
          }
        } else {
          // repeated option case
          // to ease work of rawgraphs frontend, the validation step takes care of integrating missing repeated
          // values with defaults, taking in account `repeatDefault` property if available, `default` otherwise

          var repeatValuesMapping = get$2(mapping, repeatFor);
          var repeatValues = get$2(repeatValuesMapping, "value", []);
          validated[name] = repeatValues.map(function (value, idx) {
            try {
              var _extends2;
              var partialMapping = _extends({}, mapping, (_extends2 = {}, _extends2[repeatFor] = _extends({}, mapping[repeatFor], {
                value: [value]
              }), _extends2));
              var hasValue = Array.isArray(optionsValues[name]) && optionsValues[name][idx] !== undefined;
              var partialValue;
              if (hasValue) {
                partialValue = optionsValues[name][idx];
              } else {
                if (Array.isArray(optionConfig.repeatDefault)) {
                  partialValue = get$2(optionConfig.repeatDefault, "[" + idx + "]", optionConfig["default"]);
                } else {
                  partialValue = optionConfig["default"];
                }
              }
              return validator(optionConfig, partialValue, partialMapping, dataTypes, data, vizData);
            } catch (err) {
              process.env.NODE_ENV === "development" && console.error(err);
              errors[name + idx] = err.message;
              return optionsValues[name][idx];
            }
          });
        }
      } else {
        validated[name] = optionsValues[name];
      }
    });
    var errorNames = Object.keys(errors);
    if (errorNames.length) {
      // console.error("error in validation", errors)
      throw new ValidationError(errors);
    }
    return validated;
  }
  function getOptionsValues(definition, values, mapping, dataTypes, data, vizData, chartImplementation) {
    var opts = getDefaultOptionsValues(definition, mapping);
    var valuesClean = omitBy(values, function (v, k) {
      return v == undefined;
    });
    var allValues = _extends({}, opts, valuesClean);

    //removing disabled options
    var enabledOptions = getEnabledOptions(definition, allValues, mapping);
    var valuesCleanNoDisabled = omitBy(values, function (v, k) {
      return !enabledOptions[k];
    });
    var finalValues = _extends({}, opts, valuesCleanNoDisabled);
    return validateOptions(definition, finalValues, mapping, dataTypes, data, vizData, chartImplementation);
  }

  var isObjectExports = requireIsObject();
  var isObject = /*@__PURE__*/getDefaultExportFromCjs(isObjectExports);

  /**
   * @class
   * @description Internal class used to represent a visual model with its actual configuration of data, dataTypes, mapping, visualOptions and styles.
   */
  var Chart = /*#__PURE__*/function () {
    /**
     * @param {ChartImplementation} chartImplementation chart implementation
     * @param {Array.<Object>} data
     * @param {DataTypes} dataTypes
     * @param {Mapping} mapping
     * @param {VisualOptions} visualOptions
     * @param {Object} styles
     */
    function Chart(chartImplementation, data, dataTypes, mapping, visualOptions, styles) {
      this._chartImplementation = chartImplementation;
      this._data = data;
      if (data && (!dataTypes || typeof dataTypes === "object" && Object.keys(dataTypes).length === 0)) {
        this._dataTypes = inferTypes(data);
      } else {
        this._dataTypes = dataTypes;
      }
      this._mapping = mapping;
      this._visualOptions = visualOptions;
      this._styles = styles;
    }

    /**
     * @param {Array.<Object>} nextData
     * @returns {Chart}
     * @description Sets or updates new data and returns a new Chart instance.
     */
    var _proto = Chart.prototype;
    _proto.data = function data(nextData) {
      if (!arguments.length) {
        return this._data;
      }
      var dataTypes;
      if (!this._dataTypes || typeof this._dataType === "object" && Object.keys(this._dataTypes).length) {
        dataTypes = inferTypes(nextData);
      } else {
        dataTypes = this.dataTypes;
      }
      return new Chart(this._chartImplementation, nextData, dataTypes, this._mapping, this._visualOptions, this._styles);
    }

    /**
     * @param {DataTypes} nextDataTypes
     * @returns {Chart}
     * @description Sets or updates dataTypes and returns a new Chart instance.
     */;
    _proto.dataTypes = function dataTypes(nextDataTypes) {
      if (!arguments.length) {
        return this._dataTypes;
      }
      return new RAWChart(this._chartImplementation, this._data, nextDataTypes, this._mapping, this._visualOptions, this._styles);
    }

    /**
     * @param {Mapping} nextMapping
     * @returns {Chart}
     * @description Sets or updates mapping and returns a new Chart instance.
     */;
    _proto.mapping = function mapping(nextMapping) {
      if (!arguments.length) {
        return this._mapping;
      }
      return new RAWChart(this._chartImplementation, this._data, this._dataTypes, nextMapping, this._visualOptions, this._styles);
    }

    /**
     * @param {VisualOptions} nextVisualOptions
     * @returns {Chart}
     * @description Sets or updates visual options and returns a new Chart instance.
     */;
    _proto.visualOptions = function visualOptions(nextVisualOptions) {
      if (!arguments.length) {
        return this._visualOptions;
      }
      return new RAWChart(this._chartImplementation, this._data, this._dataTypes, this._mapping, nextVisualOptions, this._styles);
    }

    /**
     * @param {styles} Object
     * @returns {Chart}
     * @description Sets or updates styles and returns a new Chart instance.
     */;
    _proto.styles = function styles(_styles) {
      if (!arguments.length) {
        return this._styles;
      }
      return new RAWChart(this._chartImplementation, this._data, this._dataTypes, this._mapping, _visualOptions, _styles);
    }

    /**
     * @param {document} document
     * @param {containerType} string
     * @param {dataReady} (array|object)
     * @returns {Node}
     * @private
     * @description Creates the container node that will be passed to the actual chart implementation. In the current implementation, an svg node is always created.
     */;
    _proto.getContainer = function getContainer(document, containerType, dataReady) {
      var container;
      switch (containerType.toLowerCase()) {
        case "canvas":
          container = document.createElement("canvas");
          break;
        case "div":
          container = document.createElement("div");
          break;
        case "svg":
          container = document.createElementNS("http://www.w3.org/2000/svg", "svg");
          break;
        default:
          throw new RawGraphsError("Container of type " + containerType + " is not supported.");
      }
      var _this$_getOptions = this._getOptions(dataReady),
        optionsConfig = _this$_getOptions.optionsConfig,
        optionsValues = _this$_getOptions.optionsValues;
      var _getContainerOptions = getContainerOptions(optionsConfig, optionsValues),
        width = _getContainerOptions.width,
        height = _getContainerOptions.height,
        style = _getContainerOptions.style;
      if (width) {
        container.setAttribute("width", width);
      }
      if (height) {
        container.setAttribute("height", height);
      }
      if (style) {
        Object.keys(style).forEach(function (k) {
          container.style[k] = style[k];
        });
      }
      return container;
    };
    _proto.mapData = function mapData() {
      var _this = this;
      var dimensions = this._chartImplementation.dimensions;
      validateMapperDefinition(dimensions);
      validateMapping(dimensions, this._mapping, this._dataTypes);
      if (isFunction(this._chartImplementation.mapData)) {
        var annotatedMapping = annotateMapping(dimensions, this._mapping, this._dataTypes);
        return this._chartImplementation.mapData(this._data, annotatedMapping, this._dataTypes, dimensions);
      } else if (isObject(this._chartImplementation.mapData)) {
        var dimensionsWithOperations = dimensions.map(function (dim) {
          return _extends({}, dim, {
            operation: _this._chartImplementation.mapData[dim.id]
          });
        });
        var mapFunction = makeMapper(dimensionsWithOperations, this._mapping, this._dataTypes);
        return mapFunction(this._data);
      } else {
        throw new RawGraphsError("mapData property of chartImplementation should be a function or an object");
      }
    };
    _proto._getOptions = function _getOptions(dataReady) {
      var optionsConfig = getOptionsConfig(this._chartImplementation.visualOptions);
      var vizData = dataReady || this._getVizData();
      var optionsValues = getOptionsValues(optionsConfig, this._visualOptions, this._mapping, this._dataTypes, this._data, vizData, this._chartImplementation);
      return {
        optionsConfig: optionsConfig,
        optionsValues: optionsValues
      };
    };
    _proto._getVizData = function _getVizData() {
      return this._chartImplementation.skipMapping ? this._data : this.mapData();
    };
    _proto._getVizStyles = function _getVizStyles() {
      var styles = this._chartImplementation.styles || {};
      var localStyles = this._styles || {};
      var mergedStyles = mergeStyles(styles, localStyles);
      return mergedStyles;
    }

    /**
     * @param {Node} node
     * @param {dataReady} (array|object) mapped data if available
     * @returns {DOMChart}
     */;
    _proto.renderToDOM = function renderToDOM(node, dataReady) {
      if (!this._chartImplementation) {
        throw new RawGraphsError("cannot render: chartImplementation is not set");
      }
      var containerType = get$2(this._chartImplementation, "type", "svg");
      var container = this.getContainer(node.ownerDocument, containerType, dataReady);
      var vizData = dataReady || this._getVizData();
      var dimensions = this._chartImplementation.dimensions;
      var annotatedMapping = annotateMapping(dimensions, this._mapping, this._dataTypes);
      var styles = this._getVizStyles();
      var _this$_getOptions2 = this._getOptions(vizData);
        _this$_getOptions2.optionsConfig;
        var optionsValues = _this$_getOptions2.optionsValues;
      node.innerHTML = "";
      node.appendChild(container);
      this._chartImplementation.render(container, vizData, optionsValues, annotatedMapping, this._data, styles);
      return new DOMChart(node, this._chartImplementation, this._data, this._dataTypes, this._mapping, this._visualOptions, this._styles);
    }

    /**
     * @param {document} document HTML document context (optional if window is available)
     * @param {dataReady} (array|object) mapped data if available
     * @returns {string}
     */;
    _proto.renderToString = function renderToString(document, dataReady) {
      if (!this._chartImplementation) {
        throw new RawGraphsError("cannot render: chartImplementation is not set");
      }
      if (!document && window === undefined) {
        throw new RawGraphsError("Document must be passed or window available");
      }
      var containerType = get$2(this._chartImplementation, "type", "svg");
      var container = this.getContainer(document || window.document, containerType, dataReady);
      var vizData = dataReady || this._getVizData();
      var dimensions = this._chartImplementation.dimensions;
      var annotatedMapping = annotateMapping(dimensions, this._mapping, this._dataTypes);
      var styles = this._getVizStyles();
      var _this$_getOptions3 = this._getOptions(vizData);
        _this$_getOptions3.optionsConfig;
        var optionsValues = _this$_getOptions3.optionsValues;
      this._chartImplementation.render(container, vizData, optionsValues, annotatedMapping, this._data, styles);
      return container.outerHTML;
    };
    return Chart;
  }();
  /**
   * @class
   * @description Internal class used to represent a Chart instance rendered to a DOM node.
   * The class has no extra methods for now, but il could be used to provide an "update" functionality in the future.
   */
  var DOMChart = /*#__PURE__*/function (_Chart) {
    function DOMChart(node) {
      var _this2;
      for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
        args[_key - 1] = arguments[_key];
      }
      _this2 = _Chart.call.apply(_Chart, [this].concat(args)) || this;
      _this2._node = node;
      return _this2;
    }
    _inheritsLoose(DOMChart, _Chart);
    return DOMChart;
  }(Chart);
  /**
   * raw factory function
   * @description This is the entry point for creating a chart with raw. It will return an instance of the RAWChart class
   * @param {ChartImplementation} chartImplementation
   * @param {RawConfig} [config] Config object.
   * @returns {Chart}
   */
  function chart(chartImplementation, config) {
    if (config === void 0) {
      config = {};
    }
    var _config = config,
      data = _config.data,
      _config$dataTypes = _config.dataTypes,
      dataTypes = _config$dataTypes === void 0 ? {} : _config$dataTypes,
      mapping = _config.mapping,
      _config$visualOptions = _config.visualOptions,
      visualOptions = _config$visualOptions === void 0 ? {} : _config$visualOptions,
      _config$styles = _config.styles,
      styles = _config$styles === void 0 ? {} : _config$styles;
    return new Chart(chartImplementation, data, dataTypes, mapping, visualOptions, styles);
  }

  var xhtml = "http://www.w3.org/1999/xhtml";

  var namespaces = {
    svg: "http://www.w3.org/2000/svg",
    xhtml: xhtml,
    xlink: "http://www.w3.org/1999/xlink",
    xml: "http://www.w3.org/XML/1998/namespace",
    xmlns: "http://www.w3.org/2000/xmlns/"
  };

  function namespace(name) {
    var prefix = name += "", i = prefix.indexOf(":");
    if (i >= 0 && (prefix = name.slice(0, i)) !== "xmlns") name = name.slice(i + 1);
    return namespaces.hasOwnProperty(prefix) ? {space: namespaces[prefix], local: name} : name; // eslint-disable-line no-prototype-builtins
  }

  function creatorInherit(name) {
    return function() {
      var document = this.ownerDocument,
          uri = this.namespaceURI;
      return uri === xhtml && document.documentElement.namespaceURI === xhtml
          ? document.createElement(name)
          : document.createElementNS(uri, name);
    };
  }

  function creatorFixed(fullname) {
    return function() {
      return this.ownerDocument.createElementNS(fullname.space, fullname.local);
    };
  }

  function creator(name) {
    var fullname = namespace(name);
    return (fullname.local
        ? creatorFixed
        : creatorInherit)(fullname);
  }

  function none() {}

  function selector(selector) {
    return selector == null ? none : function() {
      return this.querySelector(selector);
    };
  }

  function selection_select(select) {
    if (typeof select !== "function") select = selector(select);

    for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) {
      for (var group = groups[j], n = group.length, subgroup = subgroups[j] = new Array(n), node, subnode, i = 0; i < n; ++i) {
        if ((node = group[i]) && (subnode = select.call(node, node.__data__, i, group))) {
          if ("__data__" in node) subnode.__data__ = node.__data__;
          subgroup[i] = subnode;
        }
      }
    }

    return new Selection$1(subgroups, this._parents);
  }

  // Given something array like (or null), returns something that is strictly an
  // array. This is used to ensure that array-like objects passed to d3.selectAll
  // or selection.selectAll are converted into proper arrays when creating a
  // selection; we don’t ever want to create a selection backed by a live
  // HTMLCollection or NodeList. However, note that selection.selectAll will use a
  // static NodeList as a group, since it safely derived from querySelectorAll.
  function array$1(x) {
    return x == null ? [] : Array.isArray(x) ? x : Array.from(x);
  }

  function empty() {
    return [];
  }

  function selectorAll(selector) {
    return selector == null ? empty : function() {
      return this.querySelectorAll(selector);
    };
  }

  function arrayAll(select) {
    return function() {
      return array$1(select.apply(this, arguments));
    };
  }

  function selection_selectAll(select) {
    if (typeof select === "function") select = arrayAll(select);
    else select = selectorAll(select);

    for (var groups = this._groups, m = groups.length, subgroups = [], parents = [], j = 0; j < m; ++j) {
      for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) {
        if (node = group[i]) {
          subgroups.push(select.call(node, node.__data__, i, group));
          parents.push(node);
        }
      }
    }

    return new Selection$1(subgroups, parents);
  }

  function matcher(selector) {
    return function() {
      return this.matches(selector);
    };
  }

  function childMatcher(selector) {
    return function(node) {
      return node.matches(selector);
    };
  }

  var find = Array.prototype.find;

  function childFind(match) {
    return function() {
      return find.call(this.children, match);
    };
  }

  function childFirst() {
    return this.firstElementChild;
  }

  function selection_selectChild(match) {
    return this.select(match == null ? childFirst
        : childFind(typeof match === "function" ? match : childMatcher(match)));
  }

  var filter = Array.prototype.filter;

  function children() {
    return Array.from(this.children);
  }

  function childrenFilter(match) {
    return function() {
      return filter.call(this.children, match);
    };
  }

  function selection_selectChildren(match) {
    return this.selectAll(match == null ? children
        : childrenFilter(typeof match === "function" ? match : childMatcher(match)));
  }

  function selection_filter(match) {
    if (typeof match !== "function") match = matcher(match);

    for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) {
      for (var group = groups[j], n = group.length, subgroup = subgroups[j] = [], node, i = 0; i < n; ++i) {
        if ((node = group[i]) && match.call(node, node.__data__, i, group)) {
          subgroup.push(node);
        }
      }
    }

    return new Selection$1(subgroups, this._parents);
  }

  function sparse(update) {
    return new Array(update.length);
  }

  function selection_enter() {
    return new Selection$1(this._enter || this._groups.map(sparse), this._parents);
  }

  function EnterNode(parent, datum) {
    this.ownerDocument = parent.ownerDocument;
    this.namespaceURI = parent.namespaceURI;
    this._next = null;
    this._parent = parent;
    this.__data__ = datum;
  }

  EnterNode.prototype = {
    constructor: EnterNode,
    appendChild: function(child) { return this._parent.insertBefore(child, this._next); },
    insertBefore: function(child, next) { return this._parent.insertBefore(child, next); },
    querySelector: function(selector) { return this._parent.querySelector(selector); },
    querySelectorAll: function(selector) { return this._parent.querySelectorAll(selector); }
  };

  function constant$2(x) {
    return function() {
      return x;
    };
  }

  function bindIndex(parent, group, enter, update, exit, data) {
    var i = 0,
        node,
        groupLength = group.length,
        dataLength = data.length;

    // Put any non-null nodes that fit into update.
    // Put any null nodes into enter.
    // Put any remaining data into enter.
    for (; i < dataLength; ++i) {
      if (node = group[i]) {
        node.__data__ = data[i];
        update[i] = node;
      } else {
        enter[i] = new EnterNode(parent, data[i]);
      }
    }

    // Put any non-null nodes that don’t fit into exit.
    for (; i < groupLength; ++i) {
      if (node = group[i]) {
        exit[i] = node;
      }
    }
  }

  function bindKey(parent, group, enter, update, exit, data, key) {
    var i,
        node,
        nodeByKeyValue = new Map,
        groupLength = group.length,
        dataLength = data.length,
        keyValues = new Array(groupLength),
        keyValue;

    // Compute the key for each node.
    // If multiple nodes have the same key, the duplicates are added to exit.
    for (i = 0; i < groupLength; ++i) {
      if (node = group[i]) {
        keyValues[i] = keyValue = key.call(node, node.__data__, i, group) + "";
        if (nodeByKeyValue.has(keyValue)) {
          exit[i] = node;
        } else {
          nodeByKeyValue.set(keyValue, node);
        }
      }
    }

    // Compute the key for each datum.
    // If there a node associated with this key, join and add it to update.
    // If there is not (or the key is a duplicate), add it to enter.
    for (i = 0; i < dataLength; ++i) {
      keyValue = key.call(parent, data[i], i, data) + "";
      if (node = nodeByKeyValue.get(keyValue)) {
        update[i] = node;
        node.__data__ = data[i];
        nodeByKeyValue.delete(keyValue);
      } else {
        enter[i] = new EnterNode(parent, data[i]);
      }
    }

    // Add any remaining nodes that were not bound to data to exit.
    for (i = 0; i < groupLength; ++i) {
      if ((node = group[i]) && (nodeByKeyValue.get(keyValues[i]) === node)) {
        exit[i] = node;
      }
    }
  }

  function datum(node) {
    return node.__data__;
  }

  function selection_data(value, key) {
    if (!arguments.length) return Array.from(this, datum);

    var bind = key ? bindKey : bindIndex,
        parents = this._parents,
        groups = this._groups;

    if (typeof value !== "function") value = constant$2(value);

    for (var m = groups.length, update = new Array(m), enter = new Array(m), exit = new Array(m), j = 0; j < m; ++j) {
      var parent = parents[j],
          group = groups[j],
          groupLength = group.length,
          data = arraylike(value.call(parent, parent && parent.__data__, j, parents)),
          dataLength = data.length,
          enterGroup = enter[j] = new Array(dataLength),
          updateGroup = update[j] = new Array(dataLength),
          exitGroup = exit[j] = new Array(groupLength);

      bind(parent, group, enterGroup, updateGroup, exitGroup, data, key);

      // Now connect the enter nodes to their following update node, such that
      // appendChild can insert the materialized enter node before this node,
      // rather than at the end of the parent node.
      for (var i0 = 0, i1 = 0, previous, next; i0 < dataLength; ++i0) {
        if (previous = enterGroup[i0]) {
          if (i0 >= i1) i1 = i0 + 1;
          while (!(next = updateGroup[i1]) && ++i1 < dataLength);
          previous._next = next || null;
        }
      }
    }

    update = new Selection$1(update, parents);
    update._enter = enter;
    update._exit = exit;
    return update;
  }

  // Given some data, this returns an array-like view of it: an object that
  // exposes a length property and allows numeric indexing. Note that unlike
  // selectAll, this isn’t worried about “live” collections because the resulting
  // array will only be used briefly while data is being bound. (It is possible to
  // cause the data to change while iterating by using a key function, but please
  // don’t; we’d rather avoid a gratuitous copy.)
  function arraylike(data) {
    return typeof data === "object" && "length" in data
      ? data // Array, TypedArray, NodeList, array-like
      : Array.from(data); // Map, Set, iterable, string, or anything else
  }

  function selection_exit() {
    return new Selection$1(this._exit || this._groups.map(sparse), this._parents);
  }

  function selection_join(onenter, onupdate, onexit) {
    var enter = this.enter(), update = this, exit = this.exit();
    if (typeof onenter === "function") {
      enter = onenter(enter);
      if (enter) enter = enter.selection();
    } else {
      enter = enter.append(onenter + "");
    }
    if (onupdate != null) {
      update = onupdate(update);
      if (update) update = update.selection();
    }
    if (onexit == null) exit.remove(); else onexit(exit);
    return enter && update ? enter.merge(update).order() : update;
  }

  function selection_merge(context) {
    var selection = context.selection ? context.selection() : context;

    for (var groups0 = this._groups, groups1 = selection._groups, m0 = groups0.length, m1 = groups1.length, m = Math.min(m0, m1), merges = new Array(m0), j = 0; j < m; ++j) {
      for (var group0 = groups0[j], group1 = groups1[j], n = group0.length, merge = merges[j] = new Array(n), node, i = 0; i < n; ++i) {
        if (node = group0[i] || group1[i]) {
          merge[i] = node;
        }
      }
    }

    for (; j < m0; ++j) {
      merges[j] = groups0[j];
    }

    return new Selection$1(merges, this._parents);
  }

  function selection_order() {

    for (var groups = this._groups, j = -1, m = groups.length; ++j < m;) {
      for (var group = groups[j], i = group.length - 1, next = group[i], node; --i >= 0;) {
        if (node = group[i]) {
          if (next && node.compareDocumentPosition(next) ^ 4) next.parentNode.insertBefore(node, next);
          next = node;
        }
      }
    }

    return this;
  }

  function selection_sort(compare) {
    if (!compare) compare = ascending$1;

    function compareNode(a, b) {
      return a && b ? compare(a.__data__, b.__data__) : !a - !b;
    }

    for (var groups = this._groups, m = groups.length, sortgroups = new Array(m), j = 0; j < m; ++j) {
      for (var group = groups[j], n = group.length, sortgroup = sortgroups[j] = new Array(n), node, i = 0; i < n; ++i) {
        if (node = group[i]) {
          sortgroup[i] = node;
        }
      }
      sortgroup.sort(compareNode);
    }

    return new Selection$1(sortgroups, this._parents).order();
  }

  function ascending$1(a, b) {
    return a < b ? -1 : a > b ? 1 : a >= b ? 0 : NaN;
  }

  function selection_call() {
    var callback = arguments[0];
    arguments[0] = this;
    callback.apply(null, arguments);
    return this;
  }

  function selection_nodes() {
    return Array.from(this);
  }

  function selection_node() {

    for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) {
      for (var group = groups[j], i = 0, n = group.length; i < n; ++i) {
        var node = group[i];
        if (node) return node;
      }
    }

    return null;
  }

  function selection_size() {
    let size = 0;
    for (const node of this) ++size; // eslint-disable-line no-unused-vars
    return size;
  }

  function selection_empty() {
    return !this.node();
  }

  function selection_each(callback) {

    for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) {
      for (var group = groups[j], i = 0, n = group.length, node; i < n; ++i) {
        if (node = group[i]) callback.call(node, node.__data__, i, group);
      }
    }

    return this;
  }

  function attrRemove$1(name) {
    return function() {
      this.removeAttribute(name);
    };
  }

  function attrRemoveNS$1(fullname) {
    return function() {
      this.removeAttributeNS(fullname.space, fullname.local);
    };
  }

  function attrConstant$1(name, value) {
    return function() {
      this.setAttribute(name, value);
    };
  }

  function attrConstantNS$1(fullname, value) {
    return function() {
      this.setAttributeNS(fullname.space, fullname.local, value);
    };
  }

  function attrFunction$1(name, value) {
    return function() {
      var v = value.apply(this, arguments);
      if (v == null) this.removeAttribute(name);
      else this.setAttribute(name, v);
    };
  }

  function attrFunctionNS$1(fullname, value) {
    return function() {
      var v = value.apply(this, arguments);
      if (v == null) this.removeAttributeNS(fullname.space, fullname.local);
      else this.setAttributeNS(fullname.space, fullname.local, v);
    };
  }

  function selection_attr(name, value) {
    var fullname = namespace(name);

    if (arguments.length < 2) {
      var node = this.node();
      return fullname.local
          ? node.getAttributeNS(fullname.space, fullname.local)
          : node.getAttribute(fullname);
    }

    return this.each((value == null
        ? (fullname.local ? attrRemoveNS$1 : attrRemove$1) : (typeof value === "function"
        ? (fullname.local ? attrFunctionNS$1 : attrFunction$1)
        : (fullname.local ? attrConstantNS$1 : attrConstant$1)))(fullname, value));
  }

  function defaultView(node) {
    return (node.ownerDocument && node.ownerDocument.defaultView) // node is a Node
        || (node.document && node) // node is a Window
        || node.defaultView; // node is a Document
  }

  function styleRemove$1(name) {
    return function() {
      this.style.removeProperty(name);
    };
  }

  function styleConstant$1(name, value, priority) {
    return function() {
      this.style.setProperty(name, value, priority);
    };
  }

  function styleFunction$1(name, value, priority) {
    return function() {
      var v = value.apply(this, arguments);
      if (v == null) this.style.removeProperty(name);
      else this.style.setProperty(name, v, priority);
    };
  }

  function selection_style(name, value, priority) {
    return arguments.length > 1
        ? this.each((value == null
              ? styleRemove$1 : typeof value === "function"
              ? styleFunction$1
              : styleConstant$1)(name, value, priority == null ? "" : priority))
        : styleValue(this.node(), name);
  }

  function styleValue(node, name) {
    return node.style.getPropertyValue(name)
        || defaultView(node).getComputedStyle(node, null).getPropertyValue(name);
  }

  function propertyRemove(name) {
    return function() {
      delete this[name];
    };
  }

  function propertyConstant(name, value) {
    return function() {
      this[name] = value;
    };
  }

  function propertyFunction(name, value) {
    return function() {
      var v = value.apply(this, arguments);
      if (v == null) delete this[name];
      else this[name] = v;
    };
  }

  function selection_property(name, value) {
    return arguments.length > 1
        ? this.each((value == null
            ? propertyRemove : typeof value === "function"
            ? propertyFunction
            : propertyConstant)(name, value))
        : this.node()[name];
  }

  function classArray(string) {
    return string.trim().split(/^|\s+/);
  }

  function classList(node) {
    return node.classList || new ClassList(node);
  }

  function ClassList(node) {
    this._node = node;
    this._names = classArray(node.getAttribute("class") || "");
  }

  ClassList.prototype = {
    add: function(name) {
      var i = this._names.indexOf(name);
      if (i < 0) {
        this._names.push(name);
        this._node.setAttribute("class", this._names.join(" "));
      }
    },
    remove: function(name) {
      var i = this._names.indexOf(name);
      if (i >= 0) {
        this._names.splice(i, 1);
        this._node.setAttribute("class", this._names.join(" "));
      }
    },
    contains: function(name) {
      return this._names.indexOf(name) >= 0;
    }
  };

  function classedAdd(node, names) {
    var list = classList(node), i = -1, n = names.length;
    while (++i < n) list.add(names[i]);
  }

  function classedRemove(node, names) {
    var list = classList(node), i = -1, n = names.length;
    while (++i < n) list.remove(names[i]);
  }

  function classedTrue(names) {
    return function() {
      classedAdd(this, names);
    };
  }

  function classedFalse(names) {
    return function() {
      classedRemove(this, names);
    };
  }

  function classedFunction(names, value) {
    return function() {
      (value.apply(this, arguments) ? classedAdd : classedRemove)(this, names);
    };
  }

  function selection_classed(name, value) {
    var names = classArray(name + "");

    if (arguments.length < 2) {
      var list = classList(this.node()), i = -1, n = names.length;
      while (++i < n) if (!list.contains(names[i])) return false;
      return true;
    }

    return this.each((typeof value === "function"
        ? classedFunction : value
        ? classedTrue
        : classedFalse)(names, value));
  }

  function textRemove() {
    this.textContent = "";
  }

  function textConstant$1(value) {
    return function() {
      this.textContent = value;
    };
  }

  function textFunction$1(value) {
    return function() {
      var v = value.apply(this, arguments);
      this.textContent = v == null ? "" : v;
    };
  }

  function selection_text(value) {
    return arguments.length
        ? this.each(value == null
            ? textRemove : (typeof value === "function"
            ? textFunction$1
            : textConstant$1)(value))
        : this.node().textContent;
  }

  function htmlRemove() {
    this.innerHTML = "";
  }

  function htmlConstant(value) {
    return function() {
      this.innerHTML = value;
    };
  }

  function htmlFunction(value) {
    return function() {
      var v = value.apply(this, arguments);
      this.innerHTML = v == null ? "" : v;
    };
  }

  function selection_html(value) {
    return arguments.length
        ? this.each(value == null
            ? htmlRemove : (typeof value === "function"
            ? htmlFunction
            : htmlConstant)(value))
        : this.node().innerHTML;
  }

  function raise() {
    if (this.nextSibling) this.parentNode.appendChild(this);
  }

  function selection_raise() {
    return this.each(raise);
  }

  function lower() {
    if (this.previousSibling) this.parentNode.insertBefore(this, this.parentNode.firstChild);
  }

  function selection_lower() {
    return this.each(lower);
  }

  function selection_append(name) {
    var create = typeof name === "function" ? name : creator(name);
    return this.select(function() {
      return this.appendChild(create.apply(this, arguments));
    });
  }

  function constantNull() {
    return null;
  }

  function selection_insert(name, before) {
    var create = typeof name === "function" ? name : creator(name),
        select = before == null ? constantNull : typeof before === "function" ? before : selector(before);
    return this.select(function() {
      return this.insertBefore(create.apply(this, arguments), select.apply(this, arguments) || null);
    });
  }

  function remove() {
    var parent = this.parentNode;
    if (parent) parent.removeChild(this);
  }

  function selection_remove() {
    return this.each(remove);
  }

  function selection_cloneShallow() {
    var clone = this.cloneNode(false), parent = this.parentNode;
    return parent ? parent.insertBefore(clone, this.nextSibling) : clone;
  }

  function selection_cloneDeep() {
    var clone = this.cloneNode(true), parent = this.parentNode;
    return parent ? parent.insertBefore(clone, this.nextSibling) : clone;
  }

  function selection_clone(deep) {
    return this.select(deep ? selection_cloneDeep : selection_cloneShallow);
  }

  function selection_datum(value) {
    return arguments.length
        ? this.property("__data__", value)
        : this.node().__data__;
  }

  function contextListener(listener) {
    return function(event) {
      listener.call(this, event, this.__data__);
    };
  }

  function parseTypenames$1(typenames) {
    return typenames.trim().split(/^|\s+/).map(function(t) {
      var name = "", i = t.indexOf(".");
      if (i >= 0) name = t.slice(i + 1), t = t.slice(0, i);
      return {type: t, name: name};
    });
  }

  function onRemove(typename) {
    return function() {
      var on = this.__on;
      if (!on) return;
      for (var j = 0, i = -1, m = on.length, o; j < m; ++j) {
        if (o = on[j], (!typename.type || o.type === typename.type) && o.name === typename.name) {
          this.removeEventListener(o.type, o.listener, o.options);
        } else {
          on[++i] = o;
        }
      }
      if (++i) on.length = i;
      else delete this.__on;
    };
  }

  function onAdd(typename, value, options) {
    return function() {
      var on = this.__on, o, listener = contextListener(value);
      if (on) for (var j = 0, m = on.length; j < m; ++j) {
        if ((o = on[j]).type === typename.type && o.name === typename.name) {
          this.removeEventListener(o.type, o.listener, o.options);
          this.addEventListener(o.type, o.listener = listener, o.options = options);
          o.value = value;
          return;
        }
      }
      this.addEventListener(typename.type, listener, options);
      o = {type: typename.type, name: typename.name, value: value, listener: listener, options: options};
      if (!on) this.__on = [o];
      else on.push(o);
    };
  }

  function selection_on(typename, value, options) {
    var typenames = parseTypenames$1(typename + ""), i, n = typenames.length, t;

    if (arguments.length < 2) {
      var on = this.node().__on;
      if (on) for (var j = 0, m = on.length, o; j < m; ++j) {
        for (i = 0, o = on[j]; i < n; ++i) {
          if ((t = typenames[i]).type === o.type && t.name === o.name) {
            return o.value;
          }
        }
      }
      return;
    }

    on = value ? onAdd : onRemove;
    for (i = 0; i < n; ++i) this.each(on(typenames[i], value, options));
    return this;
  }

  function dispatchEvent(node, type, params) {
    var window = defaultView(node),
        event = window.CustomEvent;

    if (typeof event === "function") {
      event = new event(type, params);
    } else {
      event = window.document.createEvent("Event");
      if (params) event.initEvent(type, params.bubbles, params.cancelable), event.detail = params.detail;
      else event.initEvent(type, false, false);
    }

    node.dispatchEvent(event);
  }

  function dispatchConstant(type, params) {
    return function() {
      return dispatchEvent(this, type, params);
    };
  }

  function dispatchFunction(type, params) {
    return function() {
      return dispatchEvent(this, type, params.apply(this, arguments));
    };
  }

  function selection_dispatch(type, params) {
    return this.each((typeof params === "function"
        ? dispatchFunction
        : dispatchConstant)(type, params));
  }

  function* selection_iterator() {
    for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) {
      for (var group = groups[j], i = 0, n = group.length, node; i < n; ++i) {
        if (node = group[i]) yield node;
      }
    }
  }

  var root = [null];

  function Selection$1(groups, parents) {
    this._groups = groups;
    this._parents = parents;
  }

  function selection() {
    return new Selection$1([[document.documentElement]], root);
  }

  function selection_selection() {
    return this;
  }

  Selection$1.prototype = selection.prototype = {
    constructor: Selection$1,
    select: selection_select,
    selectAll: selection_selectAll,
    selectChild: selection_selectChild,
    selectChildren: selection_selectChildren,
    filter: selection_filter,
    data: selection_data,
    enter: selection_enter,
    exit: selection_exit,
    join: selection_join,
    merge: selection_merge,
    selection: selection_selection,
    order: selection_order,
    sort: selection_sort,
    call: selection_call,
    nodes: selection_nodes,
    node: selection_node,
    size: selection_size,
    empty: selection_empty,
    each: selection_each,
    attr: selection_attr,
    style: selection_style,
    property: selection_property,
    classed: selection_classed,
    text: selection_text,
    html: selection_html,
    raise: selection_raise,
    lower: selection_lower,
    append: selection_append,
    insert: selection_insert,
    remove: selection_remove,
    clone: selection_clone,
    datum: selection_datum,
    on: selection_on,
    dispatch: selection_dispatch,
    [Symbol.iterator]: selection_iterator
  };

  function select(selector) {
    return typeof selector === "string"
        ? new Selection$1([[document.querySelector(selector)]], [document.documentElement])
        : new Selection$1([[selector]], root);
  }

  // Computes the decimal coefficient and exponent of the specified number x with
  // significant digits p, where x is positive and p is in [1, 21] or undefined.
  // For example, formatDecimal(1.23) returns ["123", 0].
  function formatDecimal(x, p) {
    if ((i = (x = p ? x.toExponential(p - 1) : x.toExponential()).indexOf("e")) < 0) return null; // NaN, ±Infinity
    var i, coefficient = x.slice(0, i);

    // The string returned by toExponential either has the form \d\.\d+e[-+]\d+
    // (e.g., 1.2e+3) or the form \de[-+]\d+ (e.g., 1e+3).
    return [
      coefficient.length > 1 ? coefficient[0] + coefficient.slice(2) : coefficient,
      +x.slice(i + 1)
    ];
  }

  function exponent(x) {
    return x = formatDecimal(Math.abs(x)), x ? x[1] : NaN;
  }

  function formatGroup(grouping, thousands) {
    return function(value, width) {
      var i = value.length,
          t = [],
          j = 0,
          g = grouping[0],
          length = 0;

      while (i > 0 && g > 0) {
        if (length + g + 1 > width) g = Math.max(1, width - length);
        t.push(value.substring(i -= g, i + g));
        if ((length += g + 1) > width) break;
        g = grouping[j = (j + 1) % grouping.length];
      }

      return t.reverse().join(thousands);
    };
  }

  function formatDefault(x, p) {
    x = x.toPrecision(p);

    out: for (var n = x.length, i = 1, i0 = -1, i1; i < n; ++i) {
      switch (x[i]) {
        case ".": i0 = i1 = i; break;
        case "0": if (i0 === 0) i0 = i; i1 = i; break;
        case "e": break out;
        default: if (i0 > 0) i0 = 0; break;
      }
    }

    return i0 > 0 ? x.slice(0, i0) + x.slice(i1 + 1) : x;
  }

  var prefixExponent;

  function formatPrefixAuto(x, p) {
    var d = formatDecimal(x, p);
    if (!d) return x + "";
    var coefficient = d[0],
        exponent = d[1],
        i = exponent - (prefixExponent = Math.max(-8, Math.min(8, Math.floor(exponent / 3))) * 3) + 1,
        n = coefficient.length;
    return i === n ? coefficient
        : i > n ? coefficient + new Array(i - n + 1).join("0")
        : i > 0 ? coefficient.slice(0, i) + "." + coefficient.slice(i)
        : "0." + new Array(1 - i).join("0") + formatDecimal(x, Math.max(0, p + i - 1))[0]; // less than 1y!
  }

  function formatRounded(x, p) {
    var d = formatDecimal(x, p);
    if (!d) return x + "";
    var coefficient = d[0],
        exponent = d[1];
    return exponent < 0 ? "0." + new Array(-exponent).join("0") + coefficient
        : coefficient.length > exponent + 1 ? coefficient.slice(0, exponent + 1) + "." + coefficient.slice(exponent + 1)
        : coefficient + new Array(exponent - coefficient.length + 2).join("0");
  }

  var formatTypes = {
    "": formatDefault,
    "%": function(x, p) { return (x * 100).toFixed(p); },
    "b": function(x) { return Math.round(x).toString(2); },
    "c": function(x) { return x + ""; },
    "d": function(x) { return Math.round(x).toString(10); },
    "e": function(x, p) { return x.toExponential(p); },
    "f": function(x, p) { return x.toFixed(p); },
    "g": function(x, p) { return x.toPrecision(p); },
    "o": function(x) { return Math.round(x).toString(8); },
    "p": function(x, p) { return formatRounded(x * 100, p); },
    "r": formatRounded,
    "s": formatPrefixAuto,
    "X": function(x) { return Math.round(x).toString(16).toUpperCase(); },
    "x": function(x) { return Math.round(x).toString(16); }
  };

  // [[fill]align][sign][symbol][0][width][,][.precision][type]
  var re = /^(?:(.)?([<>=^]))?([+\-\( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?([a-z%])?$/i;

  function formatSpecifier(specifier) {
    return new FormatSpecifier(specifier);
  }

  function FormatSpecifier(specifier) {
    if (!(match = re.exec(specifier))) throw new Error("invalid format: " + specifier);

    var match,
        fill = match[1] || " ",
        align = match[2] || ">",
        sign = match[3] || "-",
        symbol = match[4] || "",
        zero = !!match[5],
        width = match[6] && +match[6],
        comma = !!match[7],
        precision = match[8] && +match[8].slice(1),
        type = match[9] || "";

    // The "n" type is an alias for ",g".
    if (type === "n") comma = true, type = "g";

    // Map invalid types to the default format.
    else if (!formatTypes[type]) type = "";

    // If zero fill is specified, padding goes after sign and before digits.
    if (zero || (fill === "0" && align === "=")) zero = true, fill = "0", align = "=";

    this.fill = fill;
    this.align = align;
    this.sign = sign;
    this.symbol = symbol;
    this.zero = zero;
    this.width = width;
    this.comma = comma;
    this.precision = precision;
    this.type = type;
  }

  FormatSpecifier.prototype.toString = function() {
    return this.fill
        + this.align
        + this.sign
        + this.symbol
        + (this.zero ? "0" : "")
        + (this.width == null ? "" : Math.max(1, this.width | 0))
        + (this.comma ? "," : "")
        + (this.precision == null ? "" : "." + Math.max(0, this.precision | 0))
        + this.type;
  };

  var prefixes = ["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];

  function identity(x) {
    return x;
  }

  function formatLocale(locale) {
    var group = locale.grouping && locale.thousands ? formatGroup(locale.grouping, locale.thousands) : identity,
        currency = locale.currency,
        decimal = locale.decimal;

    function newFormat(specifier) {
      specifier = formatSpecifier(specifier);

      var fill = specifier.fill,
          align = specifier.align,
          sign = specifier.sign,
          symbol = specifier.symbol,
          zero = specifier.zero,
          width = specifier.width,
          comma = specifier.comma,
          precision = specifier.precision,
          type = specifier.type;

      // Compute the prefix and suffix.
      // For SI-prefix, the suffix is lazily computed.
      var prefix = symbol === "$" ? currency[0] : symbol === "#" && /[boxX]/.test(type) ? "0" + type.toLowerCase() : "",
          suffix = symbol === "$" ? currency[1] : /[%p]/.test(type) ? "%" : "";

      // What format function should we use?
      // Is this an integer type?
      // Can this type generate exponential notation?
      var formatType = formatTypes[type],
          maybeSuffix = !type || /[defgprs%]/.test(type);

      // Set the default precision if not specified,
      // or clamp the specified precision to the supported range.
      // For significant precision, it must be in [1, 21].
      // For fixed precision, it must be in [0, 20].
      precision = precision == null ? (type ? 6 : 12)
          : /[gprs]/.test(type) ? Math.max(1, Math.min(21, precision))
          : Math.max(0, Math.min(20, precision));

      function format(value) {
        var valuePrefix = prefix,
            valueSuffix = suffix,
            i, n, c;

        if (type === "c") {
          valueSuffix = formatType(value) + valueSuffix;
          value = "";
        } else {
          value = +value;

          // Convert negative to positive, and compute the prefix.
          // Note that -0 is not less than 0, but 1 / -0 is!
          var valueNegative = (value < 0 || 1 / value < 0) && (value *= -1, true);

          // Perform the initial formatting.
          value = formatType(value, precision);

          // If the original value was negative, it may be rounded to zero during
          // formatting; treat this as (positive) zero.
          if (valueNegative) {
            i = -1, n = value.length;
            valueNegative = false;
            while (++i < n) {
              if (c = value.charCodeAt(i), (48 < c && c < 58)
                  || (type === "x" && 96 < c && c < 103)
                  || (type === "X" && 64 < c && c < 71)) {
                valueNegative = true;
                break;
              }
            }
          }

          // Compute the prefix and suffix.
          valuePrefix = (valueNegative ? (sign === "(" ? sign : "-") : sign === "-" || sign === "(" ? "" : sign) + valuePrefix;
          valueSuffix = valueSuffix + (type === "s" ? prefixes[8 + prefixExponent / 3] : "") + (valueNegative && sign === "(" ? ")" : "");

          // Break the formatted value into the integer “value” part that can be
          // grouped, and fractional or exponential “suffix” part that is not.
          if (maybeSuffix) {
            i = -1, n = value.length;
            while (++i < n) {
              if (c = value.charCodeAt(i), 48 > c || c > 57) {
                valueSuffix = (c === 46 ? decimal + value.slice(i + 1) : value.slice(i)) + valueSuffix;
                value = value.slice(0, i);
                break;
              }
            }
          }
        }

        // If the fill character is not "0", grouping is applied before padding.
        if (comma && !zero) value = group(value, Infinity);

        // Compute the padding.
        var length = valuePrefix.length + value.length + valueSuffix.length,
            padding = length < width ? new Array(width - length + 1).join(fill) : "";

        // If the fill character is "0", grouping is applied after padding.
        if (comma && zero) value = group(padding + value, padding.length ? width - valueSuffix.length : Infinity), padding = "";

        // Reconstruct the final output based on the desired alignment.
        switch (align) {
          case "<": return valuePrefix + value + valueSuffix + padding;
          case "=": return valuePrefix + padding + value + valueSuffix;
          case "^": return padding.slice(0, length = padding.length >> 1) + valuePrefix + value + valueSuffix + padding.slice(length);
        }
        return padding + valuePrefix + value + valueSuffix;
      }

      format.toString = function() {
        return specifier + "";
      };

      return format;
    }

    function formatPrefix(specifier, value) {
      var f = newFormat((specifier = formatSpecifier(specifier), specifier.type = "f", specifier)),
          e = Math.max(-8, Math.min(8, Math.floor(exponent(value) / 3))) * 3,
          k = Math.pow(10, -e),
          prefix = prefixes[8 + e / 3];
      return function(value) {
        return f(k * value) + prefix;
      };
    }

    return {
      format: newFormat,
      formatPrefix: formatPrefix
    };
  }

  var locale;
  var format;
  var formatPrefix;

  defaultLocale({
    decimal: ".",
    thousands: ",",
    grouping: [3],
    currency: ["$", ""]
  });

  function defaultLocale(definition) {
    locale = formatLocale(definition);
    format = locale.format;
    formatPrefix = locale.formatPrefix;
    return locale;
  }

  function precisionFixed(step) {
    return Math.max(0, -exponent(Math.abs(step)));
  }

  function precisionPrefix(step, value) {
    return Math.max(0, Math.max(-8, Math.min(8, Math.floor(exponent(value) / 3))) * 3 - exponent(Math.abs(step)));
  }

  function precisionRound(step, max) {
    step = Math.abs(step), max = Math.abs(max) - step;
    return Math.max(0, exponent(max) - exponent(step)) + 1;
  }

  var noop = {value: function() {}};

  function dispatch() {
    for (var i = 0, n = arguments.length, _ = {}, t; i < n; ++i) {
      if (!(t = arguments[i] + "") || (t in _)) throw new Error("illegal type: " + t);
      _[t] = [];
    }
    return new Dispatch(_);
  }

  function Dispatch(_) {
    this._ = _;
  }

  function parseTypenames(typenames, types) {
    return typenames.trim().split(/^|\s+/).map(function(t) {
      var name = "", i = t.indexOf(".");
      if (i >= 0) name = t.slice(i + 1), t = t.slice(0, i);
      if (t && !types.hasOwnProperty(t)) throw new Error("unknown type: " + t);
      return {type: t, name: name};
    });
  }

  Dispatch.prototype = dispatch.prototype = {
    constructor: Dispatch,
    on: function(typename, callback) {
      var _ = this._,
          T = parseTypenames(typename + "", _),
          t,
          i = -1,
          n = T.length;

      // If no callback was specified, return the callback of the given type and name.
      if (arguments.length < 2) {
        while (++i < n) if ((t = (typename = T[i]).type) && (t = get$1(_[t], typename.name))) return t;
        return;
      }

      // If a type was specified, set the callback for the given type and name.
      // Otherwise, if a null callback was specified, remove callbacks of the given name.
      if (callback != null && typeof callback !== "function") throw new Error("invalid callback: " + callback);
      while (++i < n) {
        if (t = (typename = T[i]).type) _[t] = set$1(_[t], typename.name, callback);
        else if (callback == null) for (t in _) _[t] = set$1(_[t], typename.name, null);
      }

      return this;
    },
    copy: function() {
      var copy = {}, _ = this._;
      for (var t in _) copy[t] = _[t].slice();
      return new Dispatch(copy);
    },
    call: function(type, that) {
      if ((n = arguments.length - 2) > 0) for (var args = new Array(n), i = 0, n, t; i < n; ++i) args[i] = arguments[i + 2];
      if (!this._.hasOwnProperty(type)) throw new Error("unknown type: " + type);
      for (t = this._[type], i = 0, n = t.length; i < n; ++i) t[i].value.apply(that, args);
    },
    apply: function(type, that, args) {
      if (!this._.hasOwnProperty(type)) throw new Error("unknown type: " + type);
      for (var t = this._[type], i = 0, n = t.length; i < n; ++i) t[i].value.apply(that, args);
    }
  };

  function get$1(type, name) {
    for (var i = 0, n = type.length, c; i < n; ++i) {
      if ((c = type[i]).name === name) {
        return c.value;
      }
    }
  }

  function set$1(type, name, callback) {
    for (var i = 0, n = type.length; i < n; ++i) {
      if (type[i].name === name) {
        type[i] = noop, type = type.slice(0, i).concat(type.slice(i + 1));
        break;
      }
    }
    if (callback != null) type.push({name: name, value: callback});
    return type;
  }

  function ascending(a, b) {
    return a < b ? -1 : a > b ? 1 : a >= b ? 0 : NaN;
  }

  function bisector(compare) {
    if (compare.length === 1) compare = ascendingComparator(compare);
    return {
      left: function(a, x, lo, hi) {
        if (lo == null) lo = 0;
        if (hi == null) hi = a.length;
        while (lo < hi) {
          var mid = lo + hi >>> 1;
          if (compare(a[mid], x) < 0) lo = mid + 1;
          else hi = mid;
        }
        return lo;
      },
      right: function(a, x, lo, hi) {
        if (lo == null) lo = 0;
        if (hi == null) hi = a.length;
        while (lo < hi) {
          var mid = lo + hi >>> 1;
          if (compare(a[mid], x) > 0) hi = mid;
          else lo = mid + 1;
        }
        return lo;
      }
    };
  }

  function ascendingComparator(f) {
    return function(d, x) {
      return ascending(f(d), x);
    };
  }

  var ascendingBisect = bisector(ascending);
  var bisectRight = ascendingBisect.right;

  function sequence(start, stop, step) {
    start = +start, stop = +stop, step = (n = arguments.length) < 2 ? (stop = start, start = 0, 1) : n < 3 ? 1 : +step;

    var i = -1,
        n = Math.max(0, Math.ceil((stop - start) / step)) | 0,
        range = new Array(n);

    while (++i < n) {
      range[i] = start + i * step;
    }

    return range;
  }

  var e10 = Math.sqrt(50),
      e5 = Math.sqrt(10),
      e2 = Math.sqrt(2);

  function ticks(start, stop, count) {
    var step = tickStep(start, stop, count);
    return sequence(
      Math.ceil(start / step) * step,
      Math.floor(stop / step) * step + step / 2, // inclusive
      step
    );
  }

  function tickStep(start, stop, count) {
    var step0 = Math.abs(stop - start) / Math.max(0, count),
        step1 = Math.pow(10, Math.floor(Math.log(step0) / Math.LN10)),
        error = step0 / step1;
    if (error >= e10) step1 *= 10;
    else if (error >= e5) step1 *= 5;
    else if (error >= e2) step1 *= 2;
    return stop < start ? -step1 : step1;
  }

  function max(array, f) {
    var i = -1,
        n = array.length,
        a,
        b;

    if (f == null) {
      while (++i < n) if ((b = array[i]) != null && b >= b) { a = b; break; }
      while (++i < n) if ((b = array[i]) != null && b > a) a = b;
    }

    else {
      while (++i < n) if ((b = f(array[i], i, array)) != null && b >= b) { a = b; break; }
      while (++i < n) if ((b = f(array[i], i, array)) != null && b > a) a = b;
    }

    return a;
  }

  function sum(array, f) {
    var s = 0,
        n = array.length,
        a,
        i = -1;

    if (f == null) {
      while (++i < n) if (a = +array[i]) s += a; // Note: zero and null are equivalent.
    }

    else {
      while (++i < n) if (a = +f(array[i], i, array)) s += a;
    }

    return s;
  }

  var prefix = "$";

  function Map$1() {}

  Map$1.prototype = map$1.prototype = {
    constructor: Map$1,
    has: function(key) {
      return (prefix + key) in this;
    },
    get: function(key) {
      return this[prefix + key];
    },
    set: function(key, value) {
      this[prefix + key] = value;
      return this;
    },
    remove: function(key) {
      var property = prefix + key;
      return property in this && delete this[property];
    },
    clear: function() {
      for (var property in this) if (property[0] === prefix) delete this[property];
    },
    keys: function() {
      var keys = [];
      for (var property in this) if (property[0] === prefix) keys.push(property.slice(1));
      return keys;
    },
    values: function() {
      var values = [];
      for (var property in this) if (property[0] === prefix) values.push(this[property]);
      return values;
    },
    entries: function() {
      var entries = [];
      for (var property in this) if (property[0] === prefix) entries.push({key: property.slice(1), value: this[property]});
      return entries;
    },
    size: function() {
      var size = 0;
      for (var property in this) if (property[0] === prefix) ++size;
      return size;
    },
    empty: function() {
      for (var property in this) if (property[0] === prefix) return false;
      return true;
    },
    each: function(f) {
      for (var property in this) if (property[0] === prefix) f(this[property], property.slice(1), this);
    }
  };

  function map$1(object, f) {
    var map = new Map$1;

    // Copy constructor.
    if (object instanceof Map$1) object.each(function(value, key) { map.set(key, value); });

    // Index array by numeric index or specified key function.
    else if (Array.isArray(object)) {
      var i = -1,
          n = object.length,
          o;

      if (f == null) while (++i < n) map.set(i, object[i]);
      else while (++i < n) map.set(f(o = object[i], i, object), o);
    }

    // Convert object to map.
    else if (object) for (var key in object) map.set(key, object[key]);

    return map;
  }

  function Set() {}

  var proto = map$1.prototype;

  Set.prototype = {
    constructor: Set,
    has: proto.has,
    add: function(value) {
      value += "";
      this[prefix + value] = value;
      return this;
    },
    remove: proto.remove,
    clear: proto.clear,
    values: proto.keys,
    size: proto.size,
    empty: proto.empty,
    each: proto.each
  };

  var array = Array.prototype;

  var map = array.map;
  var slice = array.slice;

  function constant$1(x) {
    return function() {
      return x;
    };
  }

  function linear$1(a, d) {
    return function(t) {
      return a + t * d;
    };
  }

  function exponential(a, b, y) {
    return a = Math.pow(a, y), b = Math.pow(b, y) - a, y = 1 / y, function(t) {
      return Math.pow(a + t * b, y);
    };
  }

  function hue(a, b) {
    var d = b - a;
    return d ? linear$1(a, d > 180 || d < -180 ? d - 360 * Math.round(d / 360) : d) : constant$1(isNaN(a) ? b : a);
  }

  function gamma(y) {
    return (y = +y) === 1 ? nogamma : function(a, b) {
      return b - a ? exponential(a, b, y) : constant$1(isNaN(a) ? b : a);
    };
  }

  function nogamma(a, b) {
    var d = b - a;
    return d ? linear$1(a, d) : constant$1(isNaN(a) ? b : a);
  }

  var rgb = (function rgbGamma(y) {
    var color = gamma(y);

    function rgb(start, end) {
      var r = color((start = rgb$1(start)).r, (end = rgb$1(end)).r),
          g = color(start.g, end.g),
          b = color(start.b, end.b),
          opacity = nogamma(start.opacity, end.opacity);
      return function(t) {
        start.r = r(t);
        start.g = g(t);
        start.b = b(t);
        start.opacity = opacity(t);
        return start + "";
      };
    }

    rgb.gamma = rgbGamma;

    return rgb;
  })(1);

  function numberArray(a, b) {
    if (!b) b = [];
    var n = a ? Math.min(b.length, a.length) : 0,
        c = b.slice(),
        i;
    return function(t) {
      for (i = 0; i < n; ++i) c[i] = a[i] * (1 - t) + b[i] * t;
      return c;
    };
  }

  function isNumberArray(x) {
    return ArrayBuffer.isView(x) && !(x instanceof DataView);
  }

  function genericArray(a, b) {
    var nb = b ? b.length : 0,
        na = a ? Math.min(nb, a.length) : 0,
        x = new Array(na),
        c = new Array(nb),
        i;

    for (i = 0; i < na; ++i) x[i] = interpolateValue(a[i], b[i]);
    for (; i < nb; ++i) c[i] = b[i];

    return function(t) {
      for (i = 0; i < na; ++i) c[i] = x[i](t);
      return c;
    };
  }

  function date(a, b) {
    var d = new Date;
    return a = +a, b = +b, function(t) {
      return d.setTime(a * (1 - t) + b * t), d;
    };
  }

  function reinterpolate(a, b) {
    return a = +a, b = +b, function(t) {
      return a * (1 - t) + b * t;
    };
  }

  function object(a, b) {
    var i = {},
        c = {},
        k;

    if (a === null || typeof a !== "object") a = {};
    if (b === null || typeof b !== "object") b = {};

    for (k in b) {
      if (k in a) {
        i[k] = interpolateValue(a[k], b[k]);
      } else {
        c[k] = b[k];
      }
    }

    return function(t) {
      for (k in i) c[k] = i[k](t);
      return c;
    };
  }

  var reA = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      reB = new RegExp(reA.source, "g");

  function zero(b) {
    return function() {
      return b;
    };
  }

  function one(b) {
    return function(t) {
      return b(t) + "";
    };
  }

  function string(a, b) {
    var bi = reA.lastIndex = reB.lastIndex = 0, // scan index for next number in b
        am, // current match in a
        bm, // current match in b
        bs, // string preceding current number in b, if any
        i = -1, // index in s
        s = [], // string constants and placeholders
        q = []; // number interpolators

    // Coerce inputs to strings.
    a = a + "", b = b + "";

    // Interpolate pairs of numbers in a & b.
    while ((am = reA.exec(a))
        && (bm = reB.exec(b))) {
      if ((bs = bm.index) > bi) { // a string precedes the next number in b
        bs = b.slice(bi, bs);
        if (s[i]) s[i] += bs; // coalesce with previous string
        else s[++i] = bs;
      }
      if ((am = am[0]) === (bm = bm[0])) { // numbers in a & b match
        if (s[i]) s[i] += bm; // coalesce with previous string
        else s[++i] = bm;
      } else { // interpolate non-matching numbers
        s[++i] = null;
        q.push({i: i, x: reinterpolate(am, bm)});
      }
      bi = reB.lastIndex;
    }

    // Add remains of b.
    if (bi < b.length) {
      bs = b.slice(bi);
      if (s[i]) s[i] += bs; // coalesce with previous string
      else s[++i] = bs;
    }

    // Special optimization for only a single match.
    // Otherwise, interpolate each of the numbers and rejoin the string.
    return s.length < 2 ? (q[0]
        ? one(q[0].x)
        : zero(b))
        : (b = q.length, function(t) {
            for (var i = 0, o; i < b; ++i) s[(o = q[i]).i] = o.x(t);
            return s.join("");
          });
  }

  function interpolateValue(a, b) {
    var t = typeof b, c;
    return b == null || t === "boolean" ? constant$1(b)
        : (t === "number" ? reinterpolate
        : t === "string" ? ((c = color$1(b)) ? (b = c, rgb) : string)
        : b instanceof color$1 ? rgb
        : b instanceof Date ? date
        : isNumberArray(b) ? numberArray
        : Array.isArray(b) ? genericArray
        : typeof b.valueOf !== "function" && typeof b.toString !== "function" || isNaN(b) ? object
        : reinterpolate)(a, b);
  }

  function interpolateRound(a, b) {
    return a = +a, b = +b, function(t) {
      return Math.round(a * (1 - t) + b * t);
    };
  }

  function cubehelix(hue) {
    return (function cubehelixGamma(y) {
      y = +y;

      function cubehelix(start, end) {
        var h = hue((start = cubehelix$1(start)).h, (end = cubehelix$1(end)).h),
            s = nogamma(start.s, end.s),
            l = nogamma(start.l, end.l),
            opacity = nogamma(start.opacity, end.opacity);
        return function(t) {
          start.h = h(t);
          start.s = s(t);
          start.l = l(Math.pow(t, y));
          start.opacity = opacity(t);
          return start + "";
        };
      }

      cubehelix.gamma = cubehelixGamma;

      return cubehelix;
    })(1);
  }

  cubehelix(hue);
  var cubehelixLong = cubehelix(nogamma);

  function constant(x) {
    return function() {
      return x;
    };
  }

  function number(x) {
    return +x;
  }

  var unit = [0, 1];

  function deinterpolateLinear(a, b) {
    return (b -= (a = +a))
        ? function(x) { return (x - a) / b; }
        : constant(b);
  }

  function deinterpolateClamp(deinterpolate) {
    return function(a, b) {
      var d = deinterpolate(a = +a, b = +b);
      return function(x) { return x <= a ? 0 : x >= b ? 1 : d(x); };
    };
  }

  function reinterpolateClamp(reinterpolate) {
    return function(a, b) {
      var r = reinterpolate(a = +a, b = +b);
      return function(t) { return t <= 0 ? a : t >= 1 ? b : r(t); };
    };
  }

  function bimap(domain, range, deinterpolate, reinterpolate) {
    var d0 = domain[0], d1 = domain[1], r0 = range[0], r1 = range[1];
    if (d1 < d0) d0 = deinterpolate(d1, d0), r0 = reinterpolate(r1, r0);
    else d0 = deinterpolate(d0, d1), r0 = reinterpolate(r0, r1);
    return function(x) { return r0(d0(x)); };
  }

  function polymap(domain, range, deinterpolate, reinterpolate) {
    var j = Math.min(domain.length, range.length) - 1,
        d = new Array(j),
        r = new Array(j),
        i = -1;

    // Reverse descending domains.
    if (domain[j] < domain[0]) {
      domain = domain.slice().reverse();
      range = range.slice().reverse();
    }

    while (++i < j) {
      d[i] = deinterpolate(domain[i], domain[i + 1]);
      r[i] = reinterpolate(range[i], range[i + 1]);
    }

    return function(x) {
      var i = bisectRight(domain, x, 1, j) - 1;
      return r[i](d[i](x));
    };
  }

  function copy(source, target) {
    return target
        .domain(source.domain())
        .range(source.range())
        .interpolate(source.interpolate())
        .clamp(source.clamp());
  }

  // deinterpolate(a, b)(x) takes a domain value x in [a,b] and returns the corresponding parameter t in [0,1].
  // reinterpolate(a, b)(t) takes a parameter t in [0,1] and returns the corresponding domain value x in [a,b].
  function continuous(deinterpolate, reinterpolate) {
    var domain = unit,
        range = unit,
        interpolate = interpolateValue,
        clamp = false,
        piecewise,
        output,
        input;

    function rescale() {
      piecewise = Math.min(domain.length, range.length) > 2 ? polymap : bimap;
      output = input = null;
      return scale;
    }

    function scale(x) {
      return (output || (output = piecewise(domain, range, clamp ? deinterpolateClamp(deinterpolate) : deinterpolate, interpolate)))(+x);
    }

    scale.invert = function(y) {
      return (input || (input = piecewise(range, domain, deinterpolateLinear, clamp ? reinterpolateClamp(reinterpolate) : reinterpolate)))(+y);
    };

    scale.domain = function(_) {
      return arguments.length ? (domain = map.call(_, number), rescale()) : domain.slice();
    };

    scale.range = function(_) {
      return arguments.length ? (range = slice.call(_), rescale()) : range.slice();
    };

    scale.rangeRound = function(_) {
      return range = slice.call(_), interpolate = interpolateRound, rescale();
    };

    scale.clamp = function(_) {
      return arguments.length ? (clamp = !!_, rescale()) : clamp;
    };

    scale.interpolate = function(_) {
      return arguments.length ? (interpolate = _, rescale()) : interpolate;
    };

    return rescale();
  }

  function tickFormat(domain, count, specifier) {
    var start = domain[0],
        stop = domain[domain.length - 1],
        step = tickStep(start, stop, count == null ? 10 : count),
        precision;
    specifier = formatSpecifier(specifier == null ? ",f" : specifier);
    switch (specifier.type) {
      case "s": {
        var value = Math.max(Math.abs(start), Math.abs(stop));
        if (specifier.precision == null && !isNaN(precision = precisionPrefix(step, value))) specifier.precision = precision;
        return formatPrefix(specifier, value);
      }
      case "":
      case "e":
      case "g":
      case "p":
      case "r": {
        if (specifier.precision == null && !isNaN(precision = precisionRound(step, Math.max(Math.abs(start), Math.abs(stop))))) specifier.precision = precision - (specifier.type === "e");
        break;
      }
      case "f":
      case "%": {
        if (specifier.precision == null && !isNaN(precision = precisionFixed(step))) specifier.precision = precision - (specifier.type === "%") * 2;
        break;
      }
    }
    return format(specifier);
  }

  function linearish(scale) {
    var domain = scale.domain;

    scale.ticks = function(count) {
      var d = domain();
      return ticks(d[0], d[d.length - 1], count == null ? 10 : count);
    };

    scale.tickFormat = function(count, specifier) {
      return tickFormat(domain(), count, specifier);
    };

    scale.nice = function(count) {
      var d = domain(),
          i = d.length - 1,
          n = count == null ? 10 : count,
          start = d[0],
          stop = d[i],
          step = tickStep(start, stop, n);

      if (step) {
        step = tickStep(Math.floor(start / step) * step, Math.ceil(stop / step) * step, n);
        d[0] = Math.floor(start / step) * step;
        d[i] = Math.ceil(stop / step) * step;
        domain(d);
      }

      return scale;
    };

    return scale;
  }

  function linear() {
    var scale = continuous(deinterpolateLinear, reinterpolate);

    scale.copy = function() {
      return copy(scale, linear());
    };

    return linearish(scale);
  }

  function colors(s) {
    return s.match(/.{6}/g).map(function(x) {
      return "#" + x;
    });
  }

  colors("1f77b4ff7f0e2ca02cd627289467bd8c564be377c27f7f7fbcbd2217becf");

  colors("393b795254a36b6ecf9c9ede6379398ca252b5cf6bcedb9c8c6d31bd9e39e7ba52e7cb94843c39ad494ad6616be7969c7b4173a55194ce6dbdde9ed6");

  colors("3182bd6baed69ecae1c6dbefe6550dfd8d3cfdae6bfdd0a231a35474c476a1d99bc7e9c0756bb19e9ac8bcbddcdadaeb636363969696bdbdbdd9d9d9");

  colors("1f77b4aec7e8ff7f0effbb782ca02c98df8ad62728ff98969467bdc5b0d58c564bc49c94e377c2f7b6d27f7f7fc7c7c7bcbd22dbdb8d17becf9edae5");

  cubehelixLong(cubehelix$1(300, 0.5, 0.0), cubehelix$1(-240, 0.5, 1.0));

  cubehelixLong(cubehelix$1(-100, 0.75, 0.35), cubehelix$1(80, 1.50, 0.8));

  cubehelixLong(cubehelix$1(260, 0.75, 0.35), cubehelix$1(80, 1.50, 0.8));

  cubehelix$1();

  function ramp(range) {
    var n = range.length;
    return function(t) {
      return range[Math.max(0, Math.min(n - 1, Math.floor(t * n)))];
    };
  }

  ramp(colors("44015444025645045745055946075a46085c460a5d460b5e470d60470e6147106347116447136548146748166848176948186a481a6c481b6d481c6e481d6f481f70482071482173482374482475482576482677482878482979472a7a472c7a472d7b472e7c472f7d46307e46327e46337f463480453581453781453882443983443a83443b84433d84433e85423f854240864241864142874144874045884046883f47883f48893e49893e4a893e4c8a3d4d8a3d4e8a3c4f8a3c508b3b518b3b528b3a538b3a548c39558c39568c38588c38598c375a8c375b8d365c8d365d8d355e8d355f8d34608d34618d33628d33638d32648e32658e31668e31678e31688e30698e306a8e2f6b8e2f6c8e2e6d8e2e6e8e2e6f8e2d708e2d718e2c718e2c728e2c738e2b748e2b758e2a768e2a778e2a788e29798e297a8e297b8e287c8e287d8e277e8e277f8e27808e26818e26828e26828e25838e25848e25858e24868e24878e23888e23898e238a8d228b8d228c8d228d8d218e8d218f8d21908d21918c20928c20928c20938c1f948c1f958b1f968b1f978b1f988b1f998a1f9a8a1e9b8a1e9c891e9d891f9e891f9f881fa0881fa1881fa1871fa28720a38620a48621a58521a68522a78522a88423a98324aa8325ab8225ac8226ad8127ad8128ae8029af7f2ab07f2cb17e2db27d2eb37c2fb47c31b57b32b67a34b67935b77937b87838b9773aba763bbb753dbc743fbc7340bd7242be7144bf7046c06f48c16e4ac16d4cc26c4ec36b50c46a52c56954c56856c66758c7655ac8645cc8635ec96260ca6063cb5f65cb5e67cc5c69cd5b6ccd5a6ece5870cf5773d05675d05477d1537ad1517cd2507fd34e81d34d84d44b86d54989d5488bd6468ed64590d74393d74195d84098d83e9bd93c9dd93ba0da39a2da37a5db36a8db34aadc32addc30b0dd2fb2dd2db5de2bb8de29bade28bddf26c0df25c2df23c5e021c8e020cae11fcde11dd0e11cd2e21bd5e21ad8e219dae319dde318dfe318e2e418e5e419e7e419eae51aece51befe51cf1e51df4e61ef6e620f8e621fbe723fde725"));

  ramp(colors("00000401000501010601010802010902020b02020d03030f03031204041405041606051806051a07061c08071e0907200a08220b09240c09260d0a290e0b2b100b2d110c2f120d31130d34140e36150e38160f3b180f3d19103f1a10421c10441d11471e114920114b21114e22115024125325125527125829115a2a115c2c115f2d11612f116331116533106734106936106b38106c390f6e3b0f703d0f713f0f72400f74420f75440f764510774710784910784a10794c117a4e117b4f127b51127c52137c54137d56147d57157e59157e5a167e5c167f5d177f5f187f601880621980641a80651a80671b80681c816a1c816b1d816d1d816e1e81701f81721f817320817521817621817822817922827b23827c23827e24828025828125818326818426818627818827818928818b29818c29818e2a81902a81912b81932b80942c80962c80982d80992d809b2e7f9c2e7f9e2f7fa02f7fa1307ea3307ea5317ea6317da8327daa337dab337cad347cae347bb0357bb2357bb3367ab5367ab73779b83779ba3878bc3978bd3977bf3a77c03a76c23b75c43c75c53c74c73d73c83e73ca3e72cc3f71cd4071cf4070d0416fd2426fd3436ed5446dd6456cd8456cd9466bdb476adc4869de4968df4a68e04c67e24d66e34e65e44f64e55064e75263e85362e95462ea5661eb5760ec5860ed5a5fee5b5eef5d5ef05f5ef1605df2625df2645cf3655cf4675cf4695cf56b5cf66c5cf66e5cf7705cf7725cf8745cf8765cf9785df9795df97b5dfa7d5efa7f5efa815ffb835ffb8560fb8761fc8961fc8a62fc8c63fc8e64fc9065fd9266fd9467fd9668fd9869fd9a6afd9b6bfe9d6cfe9f6dfea16efea36ffea571fea772fea973feaa74feac76feae77feb078feb27afeb47bfeb67cfeb77efeb97ffebb81febd82febf84fec185fec287fec488fec68afec88cfeca8dfecc8ffecd90fecf92fed194fed395fed597fed799fed89afdda9cfddc9efddea0fde0a1fde2a3fde3a5fde5a7fde7a9fde9aafdebacfcecaefceeb0fcf0b2fcf2b4fcf4b6fcf6b8fcf7b9fcf9bbfcfbbdfcfdbf"));

  ramp(colors("00000401000501010601010802010a02020c02020e03021004031204031405041706041907051b08051d09061f0a07220b07240c08260d08290e092b10092d110a30120a32140b34150b37160b39180c3c190c3e1b0c411c0c431e0c451f0c48210c4a230c4c240c4f260c51280b53290b552b0b572d0b592f0a5b310a5c320a5e340a5f3609613809623909633b09643d09653e0966400a67420a68440a68450a69470b6a490b6a4a0c6b4c0c6b4d0d6c4f0d6c510e6c520e6d540f6d550f6d57106e59106e5a116e5c126e5d126e5f136e61136e62146e64156e65156e67166e69166e6a176e6c186e6d186e6f196e71196e721a6e741a6e751b6e771c6d781c6d7a1d6d7c1d6d7d1e6d7f1e6c801f6c82206c84206b85216b87216b88226a8a226a8c23698d23698f24699025689225689326679526679727669827669a28659b29649d29649f2a63a02a63a22b62a32c61a52c60a62d60a82e5fa92e5eab2f5ead305dae305cb0315bb1325ab3325ab43359b63458b73557b93556ba3655bc3754bd3853bf3952c03a51c13a50c33b4fc43c4ec63d4dc73e4cc83f4bca404acb4149cc4248ce4347cf4446d04545d24644d34743d44842d54a41d74b3fd84c3ed94d3dda4e3cdb503bdd513ade5238df5337e05536e15635e25734e35933e45a31e55c30e65d2fe75e2ee8602de9612bea632aeb6429eb6628ec6726ed6925ee6a24ef6c23ef6e21f06f20f1711ff1731df2741cf3761bf37819f47918f57b17f57d15f67e14f68013f78212f78410f8850ff8870ef8890cf98b0bf98c0af98e09fa9008fa9207fa9407fb9606fb9706fb9906fb9b06fb9d07fc9f07fca108fca309fca50afca60cfca80dfcaa0ffcac11fcae12fcb014fcb216fcb418fbb61afbb81dfbba1ffbbc21fbbe23fac026fac228fac42afac62df9c72ff9c932f9cb35f8cd37f8cf3af7d13df7d340f6d543f6d746f5d949f5db4cf4dd4ff4df53f4e156f3e35af3e55df2e661f2e865f2ea69f1ec6df1ed71f1ef75f1f179f2f27df2f482f3f586f3f68af4f88ef5f992f6fa96f8fb9af9fc9dfafda1fcffa4"));

  ramp(colors("0d088710078813078916078a19068c1b068d1d068e20068f2206902406912605912805922a05932c05942e05952f059631059733059735049837049938049a3a049a3c049b3e049c3f049c41049d43039e44039e46039f48039f4903a04b03a14c02a14e02a25002a25102a35302a35502a45601a45801a45901a55b01a55c01a65e01a66001a66100a76300a76400a76600a76700a86900a86a00a86c00a86e00a86f00a87100a87201a87401a87501a87701a87801a87a02a87b02a87d03a87e03a88004a88104a78305a78405a78606a68707a68808a68a09a58b0aa58d0ba58e0ca48f0da4910ea3920fa39410a29511a19613a19814a099159f9a169f9c179e9d189d9e199da01a9ca11b9ba21d9aa31e9aa51f99a62098a72197a82296aa2395ab2494ac2694ad2793ae2892b02991b12a90b22b8fb32c8eb42e8db52f8cb6308bb7318ab83289ba3388bb3488bc3587bd3786be3885bf3984c03a83c13b82c23c81c33d80c43e7fc5407ec6417dc7427cc8437bc9447aca457acb4679cc4778cc4977cd4a76ce4b75cf4c74d04d73d14e72d24f71d35171d45270d5536fd5546ed6556dd7566cd8576bd9586ada5a6ada5b69db5c68dc5d67dd5e66de5f65de6164df6263e06363e16462e26561e26660e3685fe4695ee56a5de56b5de66c5ce76e5be76f5ae87059e97158e97257ea7457eb7556eb7655ec7754ed7953ed7a52ee7b51ef7c51ef7e50f07f4ff0804ef1814df1834cf2844bf3854bf3874af48849f48948f58b47f58c46f68d45f68f44f79044f79143f79342f89441f89540f9973ff9983ef99a3efa9b3dfa9c3cfa9e3bfb9f3afba139fba238fca338fca537fca636fca835fca934fdab33fdac33fdae32fdaf31fdb130fdb22ffdb42ffdb52efeb72dfeb82cfeba2cfebb2bfebd2afebe2afec029fdc229fdc328fdc527fdc627fdc827fdca26fdcb26fccd25fcce25fcd025fcd225fbd324fbd524fbd724fad824fada24f9dc24f9dd25f8df25f8e125f7e225f7e425f6e626f6e826f5e926f5eb27f4ed27f3ee27f3f027f2f227f1f426f1f525f0f724f0f921"));

  var _typeof = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? function (obj) {
    return typeof obj;
  } : function (obj) {
    return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj;
  };

  var d3_identity = function d3_identity(d) {
    return d;
  };

  var d3_reverse = function d3_reverse(arr) {
    var mirror = [];
    for (var i = 0, l = arr.length; i < l; i++) {
      mirror[i] = arr[l - i - 1];
    }
    return mirror;
  };

  //Text wrapping code adapted from Mike Bostock
  var d3_textWrapping = function d3_textWrapping(text, width) {
    text.each(function () {
      var text = select(this),
          words = text.text().split(/\s+/).reverse(),
          word,
          line = [],
          lineHeight = 1.2;
          //ems
      text.attr("y");
          var dy = parseFloat(text.attr("dy")) || 0,
          tspan = text.text(null).append("tspan").attr("x", 0).attr("dy", dy + "em");

      while (word = words.pop()) {
        line.push(word);
        tspan.text(line.join(" "));
        if (tspan.node().getComputedTextLength() > width && line.length > 1) {
          line.pop();
          tspan.text(line.join(" "));
          line = [word];
          tspan = text.append("tspan").attr("x", 0).attr("dy", lineHeight + dy + "em").text(word);
        }
      }
    });
  };

  var d3_mergeLabels = function d3_mergeLabels() {
    var gen = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : [];
    var labels = arguments[1];
    var domain = arguments[2];
    var range = arguments[3];
    var labelDelimiter = arguments[4];

    if ((typeof labels === "undefined" ? "undefined" : _typeof(labels)) === "object") {
      if (labels.length === 0) return gen;

      var i = labels.length;
      for (; i < gen.length; i++) {
        labels.push(gen[i]);
      }
      return labels;
    } else if (typeof labels === "function") {
      var customLabels = [];
      var genLength = gen.length;
      for (var _i = 0; _i < genLength; _i++) {
        customLabels.push(labels({
          i: _i,
          genLength: genLength,
          generatedLabels: gen,
          domain: domain,
          range: range,
          labelDelimiter: labelDelimiter
        }));
      }
      return customLabels;
    }

    return gen;
  };

  var d3_linearLegend = function d3_linearLegend(scale, cells, labelFormat) {
    var data = [];

    if (cells.length > 1) {
      data = cells;
    } else {
      var domain = scale.domain(),
          increment = (domain[domain.length - 1] - domain[0]) / (cells - 1);
      var i = 0;

      for (; i < cells; i++) {
        data.push(domain[0] + i * increment);
      }
    }

    var labels = data.map(labelFormat);
    return {
      data: data,
      labels: labels,
      feature: function feature(d) {
        return scale(d);
      }
    };
  };

  var d3_quantLegend = function d3_quantLegend(scale, labelFormat, labelDelimiter) {
    var labels = scale.range().map(function (d) {
      var invert = scale.invertExtent(d);
      return labelFormat(invert[0]) + " " + labelDelimiter + " " + labelFormat(invert[1]);
    });

    return {
      data: scale.range(),
      labels: labels,
      feature: d3_identity
    };
  };

  var d3_ordinalLegend = function d3_ordinalLegend(scale) {
    return {
      data: scale.domain(),
      labels: scale.domain(),
      feature: function feature(d) {
        return scale(d);
      }
    };
  };

  var d3_cellOver = function d3_cellOver(cellDispatcher, d, obj) {
    cellDispatcher.call("cellover", obj, d);
  };

  var d3_cellOut = function d3_cellOut(cellDispatcher, d, obj) {
    cellDispatcher.call("cellout", obj, d);
  };

  var d3_cellClick = function d3_cellClick(cellDispatcher, d, obj) {
    cellDispatcher.call("cellclick", obj, d);
  };

  var helper = {
    d3_drawShapes: function d3_drawShapes(shape, shapes, shapeHeight, shapeWidth, shapeRadius, path) {
      if (shape === "rect") {
        shapes.attr("height", shapeHeight).attr("width", shapeWidth);
      } else if (shape === "circle") {
        shapes.attr("r", shapeRadius);
      } else if (shape === "line") {
        shapes.attr("x1", 0).attr("x2", shapeWidth).attr("y1", 0).attr("y2", 0);
      } else if (shape === "path") {
        shapes.attr("d", path);
      }
    },

    d3_addText: function d3_addText(svg, enter, labels, classPrefix, labelWidth) {
      enter.append("text").attr("class", classPrefix + "label");
      var text = svg.selectAll("g." + classPrefix + "cell text." + classPrefix + "label").data(labels).text(d3_identity);

      if (labelWidth) {
        svg.selectAll("g." + classPrefix + "cell text." + classPrefix + "label").call(d3_textWrapping, labelWidth);
      }

      return text;
    },

    d3_calcType: function d3_calcType(scale, ascending, cells, labels, labelFormat, labelDelimiter) {
      var type = scale.invertExtent ? d3_quantLegend(scale, labelFormat, labelDelimiter) : scale.ticks ? d3_linearLegend(scale, cells, labelFormat) : d3_ordinalLegend(scale);

      //for d3.scaleSequential that doesn't have a range function
      var range = scale.range && scale.range() || scale.domain();
      type.labels = d3_mergeLabels(type.labels, labels, scale.domain(), range, labelDelimiter);

      if (ascending) {
        type.labels = d3_reverse(type.labels);
        type.data = d3_reverse(type.data);
      }

      return type;
    },

    d3_filterCells: function d3_filterCells(type, cellFilter) {
      var filterCells = type.data.map(function (d, i) {
        return { data: d, label: type.labels[i] };
      }).filter(cellFilter);
      var dataValues = filterCells.map(function (d) {
        return d.data;
      });
      var labelValues = filterCells.map(function (d) {
        return d.label;
      });
      type.data = type.data.filter(function (d) {
        return dataValues.indexOf(d) !== -1;
      });
      type.labels = type.labels.filter(function (d) {
        return labelValues.indexOf(d) !== -1;
      });
      return type;
    },

    d3_placement: function d3_placement(orient, cell, cellTrans, text, textTrans, labelAlign) {
      cell.attr("transform", cellTrans);
      text.attr("transform", textTrans);
      if (orient === "horizontal") {
        text.style("text-anchor", labelAlign);
      }
    },

    d3_addEvents: function d3_addEvents(cells, dispatcher) {
      cells.on("mouseover.legend", function (d) {
        d3_cellOver(dispatcher, d, this);
      }).on("mouseout.legend", function (d) {
        d3_cellOut(dispatcher, d, this);
      }).on("click.legend", function (d) {
        d3_cellClick(dispatcher, d, this);
      });
    },

    d3_title: function d3_title(svg, title, classPrefix, titleWidth) {
      if (title !== "") {
        var titleText = svg.selectAll("text." + classPrefix + "legendTitle");

        titleText.data([title]).enter().append("text").attr("class", classPrefix + "legendTitle");

        svg.selectAll("text." + classPrefix + "legendTitle").text(title);

        if (titleWidth) {
          svg.selectAll("text." + classPrefix + "legendTitle").call(d3_textWrapping, titleWidth);
        }

        var cellsSvg = svg.select("." + classPrefix + "legendCells");
        var yOffset = svg.select("." + classPrefix + "legendTitle").nodes().map(function (d) {
          return d.getBBox().height;
        })[0],
            xOffset = -cellsSvg.nodes().map(function (d) {
          return d.getBBox().x;
        })[0];
        cellsSvg.attr("transform", "translate(" + xOffset + "," + yOffset + ")");
      }
    },

    d3_defaultLocale: {
      format: format,
      formatPrefix: formatPrefix
    },

    d3_defaultFormatSpecifier: ".01f",

    d3_defaultDelimiter: "to"
  };

  function color() {
    var scale = linear(),
        shape = "rect",
        shapeWidth = 15,
        shapeHeight = 15,
        shapeRadius = 10,
        shapePadding = 2,
        cells = [5],
        cellFilter = void 0,
        labels = [],
        classPrefix = "",
        useClass = false,
        title = "",
        locale = helper.d3_defaultLocale,
        specifier = helper.d3_defaultFormatSpecifier,
        labelOffset = 10,
        labelAlign = "middle",
        labelDelimiter = helper.d3_defaultDelimiter,
        labelWrap = void 0,
        orient = "vertical",
        ascending = false,
        path = void 0,
        titleWidth = void 0,
        legendDispatcher = dispatch("cellover", "cellout", "cellclick");

    function legend(svg) {
      var type = helper.d3_calcType(scale, ascending, cells, labels, locale.format(specifier), labelDelimiter),
          legendG = svg.selectAll("g").data([scale]);

      legendG.enter().append("g").attr("class", classPrefix + "legendCells");

      if (cellFilter) {
        helper.d3_filterCells(type, cellFilter);
      }

      var cell = svg.select("." + classPrefix + "legendCells").selectAll("." + classPrefix + "cell").data(type.data);

      var cellEnter = cell.enter().append("g").attr("class", classPrefix + "cell");
      cellEnter.append(shape).attr("class", classPrefix + "swatch");

      var shapes = svg.selectAll("g." + classPrefix + "cell " + shape + "." + classPrefix + "swatch").data(type.data);

      //add event handlers
      helper.d3_addEvents(cellEnter, legendDispatcher);

      cell.exit().transition().style("opacity", 0).remove();
      shapes.exit().transition().style("opacity", 0).remove();

      shapes = shapes.merge(shapes);

      helper.d3_drawShapes(shape, shapes, shapeHeight, shapeWidth, shapeRadius, path);
      var text = helper.d3_addText(svg, cellEnter, type.labels, classPrefix, labelWrap);

      // we need to merge the selection, otherwise changes in the legend (e.g. change of orientation) are applied only to the new cells and not the existing ones.
      cell = cellEnter.merge(cell);

      // sets placement
      var textSize = text.nodes().map(function (d) {
        return d.getBBox();
      }),
          shapeSize = shapes.nodes().map(function (d) {
        return d.getBBox();
      });
      //sets scale
      //everything is fill except for line which is stroke,
      if (!useClass) {
        if (shape == "line") {
          shapes.style("stroke", type.feature);
        } else {
          shapes.style("fill", type.feature);
        }
      } else {
        shapes.attr("class", function (d) {
          return classPrefix + "swatch " + type.feature(d);
        });
      }

      var cellTrans = void 0,
          textTrans = void 0,
          textAlign = labelAlign == "start" ? 0 : labelAlign == "middle" ? 0.5 : 1;

      //positions cells and text
      if (orient === "vertical") {
        (function () {
          var cellSize = textSize.map(function (d, i) {
            return Math.max(d.height, shapeSize[i].height);
          });

          cellTrans = function cellTrans(d, i) {
            var height = sum(cellSize.slice(0, i));
            return "translate(0, " + (height + i * shapePadding) + ")";
          };

          textTrans = function textTrans(d, i) {
            return "translate( " + (shapeSize[i].width + shapeSize[i].x + labelOffset) + ", " + (shapeSize[i].y + shapeSize[i].height / 2 + 5) + ")";
          };
        })();
      } else if (orient === "horizontal") {
        cellTrans = function cellTrans(d, i) {
          return "translate(" + i * (shapeSize[i].width + shapePadding) + ",0)";
        };
        textTrans = function textTrans(d, i) {
          return "translate(" + (shapeSize[i].width * textAlign + shapeSize[i].x) + ",\n          " + (shapeSize[i].height + shapeSize[i].y + labelOffset + 8) + ")";
        };
      }

      helper.d3_placement(orient, cell, cellTrans, text, textTrans, labelAlign);
      helper.d3_title(svg, title, classPrefix, titleWidth);

      cell.transition().style("opacity", 1);
    }

    legend.scale = function (_) {
      if (!arguments.length) return scale;
      scale = _;
      return legend;
    };

    legend.cells = function (_) {
      if (!arguments.length) return cells;
      if (_.length > 1 || _ >= 2) {
        cells = _;
      }
      return legend;
    };

    legend.cellFilter = function (_) {
      if (!arguments.length) return cellFilter;
      cellFilter = _;
      return legend;
    };

    legend.shape = function (_, d) {
      if (!arguments.length) return shape;
      if (_ == "rect" || _ == "circle" || _ == "line" || _ == "path" && typeof d === "string") {
        shape = _;
        path = d;
      }
      return legend;
    };

    legend.shapeWidth = function (_) {
      if (!arguments.length) return shapeWidth;
      shapeWidth = +_;
      return legend;
    };

    legend.shapeHeight = function (_) {
      if (!arguments.length) return shapeHeight;
      shapeHeight = +_;
      return legend;
    };

    legend.shapeRadius = function (_) {
      if (!arguments.length) return shapeRadius;
      shapeRadius = +_;
      return legend;
    };

    legend.shapePadding = function (_) {
      if (!arguments.length) return shapePadding;
      shapePadding = +_;
      return legend;
    };

    legend.labels = function (_) {
      if (!arguments.length) return labels;
      labels = _;
      return legend;
    };

    legend.labelAlign = function (_) {
      if (!arguments.length) return labelAlign;
      if (_ == "start" || _ == "end" || _ == "middle") {
        labelAlign = _;
      }
      return legend;
    };

    legend.locale = function (_) {
      if (!arguments.length) return locale;
      locale = formatLocale(_);
      return legend;
    };

    legend.labelFormat = function (_) {
      if (!arguments.length) return legend.locale().format(specifier);
      specifier = formatSpecifier(_);
      return legend;
    };

    legend.labelOffset = function (_) {
      if (!arguments.length) return labelOffset;
      labelOffset = +_;
      return legend;
    };

    legend.labelDelimiter = function (_) {
      if (!arguments.length) return labelDelimiter;
      labelDelimiter = _;
      return legend;
    };

    legend.labelWrap = function (_) {
      if (!arguments.length) return labelWrap;
      labelWrap = _;
      return legend;
    };

    legend.useClass = function (_) {
      if (!arguments.length) return useClass;
      if (_ === true || _ === false) {
        useClass = _;
      }
      return legend;
    };

    legend.orient = function (_) {
      if (!arguments.length) return orient;
      _ = _.toLowerCase();
      if (_ == "horizontal" || _ == "vertical") {
        orient = _;
      }
      return legend;
    };

    legend.ascending = function (_) {
      if (!arguments.length) return ascending;
      ascending = !!_;
      return legend;
    };

    legend.classPrefix = function (_) {
      if (!arguments.length) return classPrefix;
      classPrefix = _;
      return legend;
    };

    legend.title = function (_) {
      if (!arguments.length) return title;
      title = _;
      return legend;
    };

    legend.titleWidth = function (_) {
      if (!arguments.length) return titleWidth;
      titleWidth = _;
      return legend;
    };

    legend.textWrap = function (_) {
      if (!arguments.length) return textWrap;
      textWrap = _;
      return legend;
    };

    legend.on = function () {
      var value = legendDispatcher.on.apply(legendDispatcher, arguments);
      return value === legendDispatcher ? legend : value;
    };

    return legend;
  }

  function size() {
    var scale = linear(),
        shape = "rect",
        shapeWidth = 15,
        shapePadding = 2,
        cells = [5],
        cellFilter = void 0,
        labels = [],
        classPrefix = "",
        title = "",
        locale = helper.d3_defaultLocale,
        specifier = helper.d3_defaultFormatSpecifier,
        labelOffset = 10,
        labelAlign = "middle",
        labelDelimiter = helper.d3_defaultDelimiter,
        labelWrap = void 0,
        orient = "vertical",
        ascending = false,
        path = void 0,
        titleWidth = void 0,
        legendDispatcher = dispatch("cellover", "cellout", "cellclick");

    function legend(svg) {
      var type = helper.d3_calcType(scale, ascending, cells, labels, locale.format(specifier), labelDelimiter),
          legendG = svg.selectAll("g").data([scale]);

      if (cellFilter) {
        helper.d3_filterCells(type, cellFilter);
      }

      legendG.enter().append("g").attr("class", classPrefix + "legendCells");

      var cell = svg.select("." + classPrefix + "legendCells").selectAll("." + classPrefix + "cell").data(type.data);
      var cellEnter = cell.enter().append("g").attr("class", classPrefix + "cell");
      cellEnter.append(shape).attr("class", classPrefix + "swatch");

      var shapes = svg.selectAll("g." + classPrefix + "cell " + shape + "." + classPrefix + "swatch");

      //add event handlers
      helper.d3_addEvents(cellEnter, legendDispatcher);

      cell.exit().transition().style("opacity", 0).remove();

      shapes.exit().transition().style("opacity", 0).remove();
      shapes = shapes.merge(shapes);

      //creates shape
      if (shape === "line") {
        helper.d3_drawShapes(shape, shapes, 0, shapeWidth);
        shapes.attr("stroke-width", type.feature);
      } else {
        helper.d3_drawShapes(shape, shapes, type.feature, type.feature, type.feature, path);
      }

      var text = helper.d3_addText(svg, cellEnter, type.labels, classPrefix, labelWrap);

      // we need to merge the selection, otherwise changes in the legend (e.g. change of orientation) are applied only to the new cells and not the existing ones.
      cell = cellEnter.merge(cell);

      //sets placement

      var textSize = text.nodes().map(function (d) {
        return d.getBBox();
      }),
          shapeSize = shapes.nodes().map(function (d, i) {
        var bbox = d.getBBox();
        var stroke = scale(type.data[i]);

        if (shape === "line" && orient === "horizontal") {
          bbox.height = bbox.height + stroke;
        } else if (shape === "line" && orient === "vertical") {
          bbox.width = bbox.width;
        }
        return bbox;
      });

      var maxH = max(shapeSize, function (d) {
        return d.height + d.y;
      }),
          maxW = max(shapeSize, function (d) {
        return d.width + d.x;
      });

      var cellTrans = void 0,
          textTrans = void 0,
          textAlign = labelAlign == "start" ? 0 : labelAlign == "middle" ? 0.5 : 1;

      //positions cells and text
      if (orient === "vertical") {
        (function () {
          var cellSize = textSize.map(function (d, i) {
            return Math.max(d.height, shapeSize[i].height);
          });
          var y = shape == "circle" || shape == "line" ? shapeSize[0].height / 2 : 0;
          cellTrans = function cellTrans(d, i) {
            var height = sum(cellSize.slice(0, i));

            return "translate(0, " + (y + height + i * shapePadding) + ")";
          };

          textTrans = function textTrans(d, i) {
            return "translate( " + (maxW + labelOffset) + ",\n          " + (shapeSize[i].y + shapeSize[i].height / 2 + 5) + ")";
          };
        })();
      } else if (orient === "horizontal") {
        (function () {
          cellTrans = function cellTrans(d, i) {
            var width = sum(shapeSize.slice(0, i), function (d) {
              return d.width;
            });
            var y = shape == "circle" || shape == "line" ? maxH / 2 : 0;
            return "translate(" + (width + i * shapePadding) + ", " + y + ")";
          };

          var offset = shape == "line" ? maxH / 2 : maxH;
          textTrans = function textTrans(d, i) {
            return "translate( " + (shapeSize[i].width * textAlign + shapeSize[i].x) + ",\n              " + (offset + labelOffset) + ")";
          };
        })();
      }

      helper.d3_placement(orient, cell, cellTrans, text, textTrans, labelAlign);
      helper.d3_title(svg, title, classPrefix, titleWidth);

      cell.transition().style("opacity", 1);
    }

    legend.scale = function (_) {
      if (!arguments.length) return scale;
      scale = _;
      return legend;
    };

    legend.cells = function (_) {
      if (!arguments.length) return cells;
      if (_.length > 1 || _ >= 2) {
        cells = _;
      }
      return legend;
    };

    legend.cellFilter = function (_) {
      if (!arguments.length) return cellFilter;
      cellFilter = _;
      return legend;
    };

    legend.shape = function (_, d) {
      if (!arguments.length) return shape;
      if (_ == "rect" || _ == "circle" || _ == "line") {
        shape = _;
        path = d;
      }
      return legend;
    };

    legend.shapeWidth = function (_) {
      if (!arguments.length) return shapeWidth;
      shapeWidth = +_;
      return legend;
    };

    legend.shapePadding = function (_) {
      if (!arguments.length) return shapePadding;
      shapePadding = +_;
      return legend;
    };

    legend.labels = function (_) {
      if (!arguments.length) return labels;
      labels = _;
      return legend;
    };

    legend.labelAlign = function (_) {
      if (!arguments.length) return labelAlign;
      if (_ == "start" || _ == "end" || _ == "middle") {
        labelAlign = _;
      }
      return legend;
    };

    legend.locale = function (_) {
      if (!arguments.length) return locale;
      locale = formatLocale(_);
      return legend;
    };

    legend.labelFormat = function (_) {
      if (!arguments.length) return legend.locale().format(specifier);
      specifier = formatSpecifier(_);
      return legend;
    };

    legend.labelOffset = function (_) {
      if (!arguments.length) return labelOffset;
      labelOffset = +_;
      return legend;
    };

    legend.labelDelimiter = function (_) {
      if (!arguments.length) return labelDelimiter;
      labelDelimiter = _;
      return legend;
    };

    legend.labelWrap = function (_) {
      if (!arguments.length) return labelWrap;
      labelWrap = _;
      return legend;
    };

    legend.orient = function (_) {
      if (!arguments.length) return orient;
      _ = _.toLowerCase();
      if (_ == "horizontal" || _ == "vertical") {
        orient = _;
      }
      return legend;
    };

    legend.ascending = function (_) {
      if (!arguments.length) return ascending;
      ascending = !!_;
      return legend;
    };

    legend.classPrefix = function (_) {
      if (!arguments.length) return classPrefix;
      classPrefix = _;
      return legend;
    };

    legend.title = function (_) {
      if (!arguments.length) return title;
      title = _;
      return legend;
    };

    legend.titleWidth = function (_) {
      if (!arguments.length) return titleWidth;
      titleWidth = _;
      return legend;
    };

    legend.on = function () {
      var value = legendDispatcher.on.apply(legendDispatcher, arguments);
      return value === legendDispatcher ? legend : value;
    };

    return legend;
  }

  var frame = 0, // is an animation frame pending?
      timeout$1 = 0, // is a timeout pending?
      interval = 0, // are any timers active?
      pokeDelay = 1000, // how frequently we check for clock skew
      taskHead,
      taskTail,
      clockLast = 0,
      clockNow = 0,
      clockSkew = 0,
      clock = typeof performance === "object" && performance.now ? performance : Date,
      setFrame = typeof window === "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(f) { setTimeout(f, 17); };

  function now() {
    return clockNow || (setFrame(clearNow), clockNow = clock.now() + clockSkew);
  }

  function clearNow() {
    clockNow = 0;
  }

  function Timer() {
    this._call =
    this._time =
    this._next = null;
  }

  Timer.prototype = timer.prototype = {
    constructor: Timer,
    restart: function(callback, delay, time) {
      if (typeof callback !== "function") throw new TypeError("callback is not a function");
      time = (time == null ? now() : +time) + (delay == null ? 0 : +delay);
      if (!this._next && taskTail !== this) {
        if (taskTail) taskTail._next = this;
        else taskHead = this;
        taskTail = this;
      }
      this._call = callback;
      this._time = time;
      sleep();
    },
    stop: function() {
      if (this._call) {
        this._call = null;
        this._time = Infinity;
        sleep();
      }
    }
  };

  function timer(callback, delay, time) {
    var t = new Timer;
    t.restart(callback, delay, time);
    return t;
  }

  function timerFlush() {
    now(); // Get the current time, if not already set.
    ++frame; // Pretend we’ve set an alarm, if we haven’t already.
    var t = taskHead, e;
    while (t) {
      if ((e = clockNow - t._time) >= 0) t._call.call(undefined, e);
      t = t._next;
    }
    --frame;
  }

  function wake() {
    clockNow = (clockLast = clock.now()) + clockSkew;
    frame = timeout$1 = 0;
    try {
      timerFlush();
    } finally {
      frame = 0;
      nap();
      clockNow = 0;
    }
  }

  function poke() {
    var now = clock.now(), delay = now - clockLast;
    if (delay > pokeDelay) clockSkew -= delay, clockLast = now;
  }

  function nap() {
    var t0, t1 = taskHead, t2, time = Infinity;
    while (t1) {
      if (t1._call) {
        if (time > t1._time) time = t1._time;
        t0 = t1, t1 = t1._next;
      } else {
        t2 = t1._next, t1._next = null;
        t1 = t0 ? t0._next = t2 : taskHead = t2;
      }
    }
    taskTail = t0;
    sleep(time);
  }

  function sleep(time) {
    if (frame) return; // Soonest alarm already set, or will be.
    if (timeout$1) timeout$1 = clearTimeout(timeout$1);
    var delay = time - clockNow; // Strictly less than if we recomputed clockNow.
    if (delay > 24) {
      if (time < Infinity) timeout$1 = setTimeout(wake, time - clock.now() - clockSkew);
      if (interval) interval = clearInterval(interval);
    } else {
      if (!interval) clockLast = clock.now(), interval = setInterval(poke, pokeDelay);
      frame = 1, setFrame(wake);
    }
  }

  function timeout(callback, delay, time) {
    var t = new Timer;
    delay = delay == null ? 0 : +delay;
    t.restart(elapsed => {
      t.stop();
      callback(elapsed + delay);
    }, delay, time);
    return t;
  }

  var emptyOn = dispatch("start", "end", "cancel", "interrupt");
  var emptyTween = [];

  var CREATED = 0;
  var SCHEDULED = 1;
  var STARTING = 2;
  var STARTED = 3;
  var RUNNING = 4;
  var ENDING = 5;
  var ENDED = 6;

  function schedule(node, name, id, index, group, timing) {
    var schedules = node.__transition;
    if (!schedules) node.__transition = {};
    else if (id in schedules) return;
    create(node, id, {
      name: name,
      index: index, // For context during callback.
      group: group, // For context during callback.
      on: emptyOn,
      tween: emptyTween,
      time: timing.time,
      delay: timing.delay,
      duration: timing.duration,
      ease: timing.ease,
      timer: null,
      state: CREATED
    });
  }

  function init(node, id) {
    var schedule = get(node, id);
    if (schedule.state > CREATED) throw new Error("too late; already scheduled");
    return schedule;
  }

  function set(node, id) {
    var schedule = get(node, id);
    if (schedule.state > STARTED) throw new Error("too late; already running");
    return schedule;
  }

  function get(node, id) {
    var schedule = node.__transition;
    if (!schedule || !(schedule = schedule[id])) throw new Error("transition not found");
    return schedule;
  }

  function create(node, id, self) {
    var schedules = node.__transition,
        tween;

    // Initialize the self timer when the transition is created.
    // Note the actual delay is not known until the first callback!
    schedules[id] = self;
    self.timer = timer(schedule, 0, self.time);

    function schedule(elapsed) {
      self.state = SCHEDULED;
      self.timer.restart(start, self.delay, self.time);

      // If the elapsed delay is less than our first sleep, start immediately.
      if (self.delay <= elapsed) start(elapsed - self.delay);
    }

    function start(elapsed) {
      var i, j, n, o;

      // If the state is not SCHEDULED, then we previously errored on start.
      if (self.state !== SCHEDULED) return stop();

      for (i in schedules) {
        o = schedules[i];
        if (o.name !== self.name) continue;

        // While this element already has a starting transition during this frame,
        // defer starting an interrupting transition until that transition has a
        // chance to tick (and possibly end); see d3/d3-transition#54!
        if (o.state === STARTED) return timeout(start);

        // Interrupt the active transition, if any.
        if (o.state === RUNNING) {
          o.state = ENDED;
          o.timer.stop();
          o.on.call("interrupt", node, node.__data__, o.index, o.group);
          delete schedules[i];
        }

        // Cancel any pre-empted transitions.
        else if (+i < id) {
          o.state = ENDED;
          o.timer.stop();
          o.on.call("cancel", node, node.__data__, o.index, o.group);
          delete schedules[i];
        }
      }

      // Defer the first tick to end of the current frame; see d3/d3#1576.
      // Note the transition may be canceled after start and before the first tick!
      // Note this must be scheduled before the start event; see d3/d3-transition#16!
      // Assuming this is successful, subsequent callbacks go straight to tick.
      timeout(function() {
        if (self.state === STARTED) {
          self.state = RUNNING;
          self.timer.restart(tick, self.delay, self.time);
          tick(elapsed);
        }
      });

      // Dispatch the start event.
      // Note this must be done before the tween are initialized.
      self.state = STARTING;
      self.on.call("start", node, node.__data__, self.index, self.group);
      if (self.state !== STARTING) return; // interrupted
      self.state = STARTED;

      // Initialize the tween, deleting null tween.
      tween = new Array(n = self.tween.length);
      for (i = 0, j = -1; i < n; ++i) {
        if (o = self.tween[i].value.call(node, node.__data__, self.index, self.group)) {
          tween[++j] = o;
        }
      }
      tween.length = j + 1;
    }

    function tick(elapsed) {
      var t = elapsed < self.duration ? self.ease.call(null, elapsed / self.duration) : (self.timer.restart(stop), self.state = ENDING, 1),
          i = -1,
          n = tween.length;

      while (++i < n) {
        tween[i].call(node, t);
      }

      // Dispatch the end event.
      if (self.state === ENDING) {
        self.on.call("end", node, node.__data__, self.index, self.group);
        stop();
      }
    }

    function stop() {
      self.state = ENDED;
      self.timer.stop();
      delete schedules[id];
      for (var i in schedules) return; // eslint-disable-line no-unused-vars
      delete node.__transition;
    }
  }

  function interrupt(node, name) {
    var schedules = node.__transition,
        schedule,
        active,
        empty = true,
        i;

    if (!schedules) return;

    name = name == null ? null : name + "";

    for (i in schedules) {
      if ((schedule = schedules[i]).name !== name) { empty = false; continue; }
      active = schedule.state > STARTING && schedule.state < ENDING;
      schedule.state = ENDED;
      schedule.timer.stop();
      schedule.on.call(active ? "interrupt" : "cancel", node, node.__data__, schedule.index, schedule.group);
      delete schedules[i];
    }

    if (empty) delete node.__transition;
  }

  function selection_interrupt(name) {
    return this.each(function() {
      interrupt(this, name);
    });
  }

  function tweenRemove(id, name) {
    var tween0, tween1;
    return function() {
      var schedule = set(this, id),
          tween = schedule.tween;

      // If this node shared tween with the previous node,
      // just assign the updated shared tween and we’re done!
      // Otherwise, copy-on-write.
      if (tween !== tween0) {
        tween1 = tween0 = tween;
        for (var i = 0, n = tween1.length; i < n; ++i) {
          if (tween1[i].name === name) {
            tween1 = tween1.slice();
            tween1.splice(i, 1);
            break;
          }
        }
      }

      schedule.tween = tween1;
    };
  }

  function tweenFunction(id, name, value) {
    var tween0, tween1;
    if (typeof value !== "function") throw new Error;
    return function() {
      var schedule = set(this, id),
          tween = schedule.tween;

      // If this node shared tween with the previous node,
      // just assign the updated shared tween and we’re done!
      // Otherwise, copy-on-write.
      if (tween !== tween0) {
        tween1 = (tween0 = tween).slice();
        for (var t = {name: name, value: value}, i = 0, n = tween1.length; i < n; ++i) {
          if (tween1[i].name === name) {
            tween1[i] = t;
            break;
          }
        }
        if (i === n) tween1.push(t);
      }

      schedule.tween = tween1;
    };
  }

  function transition_tween(name, value) {
    var id = this._id;

    name += "";

    if (arguments.length < 2) {
      var tween = get(this.node(), id).tween;
      for (var i = 0, n = tween.length, t; i < n; ++i) {
        if ((t = tween[i]).name === name) {
          return t.value;
        }
      }
      return null;
    }

    return this.each((value == null ? tweenRemove : tweenFunction)(id, name, value));
  }

  function tweenValue(transition, name, value) {
    var id = transition._id;

    transition.each(function() {
      var schedule = set(this, id);
      (schedule.value || (schedule.value = {}))[name] = value.apply(this, arguments);
    });

    return function(node) {
      return get(node, id).value[name];
    };
  }

  function interpolate(a, b) {
    var c;
    return (typeof b === "number" ? interpolateNumber
        : b instanceof color$1 ? interpolateRgb
        : (c = color$1(b)) ? (b = c, interpolateRgb)
        : interpolateString)(a, b);
  }

  function attrRemove(name) {
    return function() {
      this.removeAttribute(name);
    };
  }

  function attrRemoveNS(fullname) {
    return function() {
      this.removeAttributeNS(fullname.space, fullname.local);
    };
  }

  function attrConstant(name, interpolate, value1) {
    var string00,
        string1 = value1 + "",
        interpolate0;
    return function() {
      var string0 = this.getAttribute(name);
      return string0 === string1 ? null
          : string0 === string00 ? interpolate0
          : interpolate0 = interpolate(string00 = string0, value1);
    };
  }

  function attrConstantNS(fullname, interpolate, value1) {
    var string00,
        string1 = value1 + "",
        interpolate0;
    return function() {
      var string0 = this.getAttributeNS(fullname.space, fullname.local);
      return string0 === string1 ? null
          : string0 === string00 ? interpolate0
          : interpolate0 = interpolate(string00 = string0, value1);
    };
  }

  function attrFunction(name, interpolate, value) {
    var string00,
        string10,
        interpolate0;
    return function() {
      var string0, value1 = value(this), string1;
      if (value1 == null) return void this.removeAttribute(name);
      string0 = this.getAttribute(name);
      string1 = value1 + "";
      return string0 === string1 ? null
          : string0 === string00 && string1 === string10 ? interpolate0
          : (string10 = string1, interpolate0 = interpolate(string00 = string0, value1));
    };
  }

  function attrFunctionNS(fullname, interpolate, value) {
    var string00,
        string10,
        interpolate0;
    return function() {
      var string0, value1 = value(this), string1;
      if (value1 == null) return void this.removeAttributeNS(fullname.space, fullname.local);
      string0 = this.getAttributeNS(fullname.space, fullname.local);
      string1 = value1 + "";
      return string0 === string1 ? null
          : string0 === string00 && string1 === string10 ? interpolate0
          : (string10 = string1, interpolate0 = interpolate(string00 = string0, value1));
    };
  }

  function transition_attr(name, value) {
    var fullname = namespace(name), i = fullname === "transform" ? interpolateTransformSvg : interpolate;
    return this.attrTween(name, typeof value === "function"
        ? (fullname.local ? attrFunctionNS : attrFunction)(fullname, i, tweenValue(this, "attr." + name, value))
        : value == null ? (fullname.local ? attrRemoveNS : attrRemove)(fullname)
        : (fullname.local ? attrConstantNS : attrConstant)(fullname, i, value));
  }

  function attrInterpolate(name, i) {
    return function(t) {
      this.setAttribute(name, i.call(this, t));
    };
  }

  function attrInterpolateNS(fullname, i) {
    return function(t) {
      this.setAttributeNS(fullname.space, fullname.local, i.call(this, t));
    };
  }

  function attrTweenNS(fullname, value) {
    var t0, i0;
    function tween() {
      var i = value.apply(this, arguments);
      if (i !== i0) t0 = (i0 = i) && attrInterpolateNS(fullname, i);
      return t0;
    }
    tween._value = value;
    return tween;
  }

  function attrTween(name, value) {
    var t0, i0;
    function tween() {
      var i = value.apply(this, arguments);
      if (i !== i0) t0 = (i0 = i) && attrInterpolate(name, i);
      return t0;
    }
    tween._value = value;
    return tween;
  }

  function transition_attrTween(name, value) {
    var key = "attr." + name;
    if (arguments.length < 2) return (key = this.tween(key)) && key._value;
    if (value == null) return this.tween(key, null);
    if (typeof value !== "function") throw new Error;
    var fullname = namespace(name);
    return this.tween(key, (fullname.local ? attrTweenNS : attrTween)(fullname, value));
  }

  function delayFunction(id, value) {
    return function() {
      init(this, id).delay = +value.apply(this, arguments);
    };
  }

  function delayConstant(id, value) {
    return value = +value, function() {
      init(this, id).delay = value;
    };
  }

  function transition_delay(value) {
    var id = this._id;

    return arguments.length
        ? this.each((typeof value === "function"
            ? delayFunction
            : delayConstant)(id, value))
        : get(this.node(), id).delay;
  }

  function durationFunction(id, value) {
    return function() {
      set(this, id).duration = +value.apply(this, arguments);
    };
  }

  function durationConstant(id, value) {
    return value = +value, function() {
      set(this, id).duration = value;
    };
  }

  function transition_duration(value) {
    var id = this._id;

    return arguments.length
        ? this.each((typeof value === "function"
            ? durationFunction
            : durationConstant)(id, value))
        : get(this.node(), id).duration;
  }

  function easeConstant(id, value) {
    if (typeof value !== "function") throw new Error;
    return function() {
      set(this, id).ease = value;
    };
  }

  function transition_ease(value) {
    var id = this._id;

    return arguments.length
        ? this.each(easeConstant(id, value))
        : get(this.node(), id).ease;
  }

  function easeVarying(id, value) {
    return function() {
      var v = value.apply(this, arguments);
      if (typeof v !== "function") throw new Error;
      set(this, id).ease = v;
    };
  }

  function transition_easeVarying(value) {
    if (typeof value !== "function") throw new Error;
    return this.each(easeVarying(this._id, value));
  }

  function transition_filter(match) {
    if (typeof match !== "function") match = matcher(match);

    for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) {
      for (var group = groups[j], n = group.length, subgroup = subgroups[j] = [], node, i = 0; i < n; ++i) {
        if ((node = group[i]) && match.call(node, node.__data__, i, group)) {
          subgroup.push(node);
        }
      }
    }

    return new Transition(subgroups, this._parents, this._name, this._id);
  }

  function transition_merge(transition) {
    if (transition._id !== this._id) throw new Error;

    for (var groups0 = this._groups, groups1 = transition._groups, m0 = groups0.length, m1 = groups1.length, m = Math.min(m0, m1), merges = new Array(m0), j = 0; j < m; ++j) {
      for (var group0 = groups0[j], group1 = groups1[j], n = group0.length, merge = merges[j] = new Array(n), node, i = 0; i < n; ++i) {
        if (node = group0[i] || group1[i]) {
          merge[i] = node;
        }
      }
    }

    for (; j < m0; ++j) {
      merges[j] = groups0[j];
    }

    return new Transition(merges, this._parents, this._name, this._id);
  }

  function start(name) {
    return (name + "").trim().split(/^|\s+/).every(function(t) {
      var i = t.indexOf(".");
      if (i >= 0) t = t.slice(0, i);
      return !t || t === "start";
    });
  }

  function onFunction(id, name, listener) {
    var on0, on1, sit = start(name) ? init : set;
    return function() {
      var schedule = sit(this, id),
          on = schedule.on;

      // If this node shared a dispatch with the previous node,
      // just assign the updated shared dispatch and we’re done!
      // Otherwise, copy-on-write.
      if (on !== on0) (on1 = (on0 = on).copy()).on(name, listener);

      schedule.on = on1;
    };
  }

  function transition_on(name, listener) {
    var id = this._id;

    return arguments.length < 2
        ? get(this.node(), id).on.on(name)
        : this.each(onFunction(id, name, listener));
  }

  function removeFunction(id) {
    return function() {
      var parent = this.parentNode;
      for (var i in this.__transition) if (+i !== id) return;
      if (parent) parent.removeChild(this);
    };
  }

  function transition_remove() {
    return this.on("end.remove", removeFunction(this._id));
  }

  function transition_select(select) {
    var name = this._name,
        id = this._id;

    if (typeof select !== "function") select = selector(select);

    for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) {
      for (var group = groups[j], n = group.length, subgroup = subgroups[j] = new Array(n), node, subnode, i = 0; i < n; ++i) {
        if ((node = group[i]) && (subnode = select.call(node, node.__data__, i, group))) {
          if ("__data__" in node) subnode.__data__ = node.__data__;
          subgroup[i] = subnode;
          schedule(subgroup[i], name, id, i, subgroup, get(node, id));
        }
      }
    }

    return new Transition(subgroups, this._parents, name, id);
  }

  function transition_selectAll(select) {
    var name = this._name,
        id = this._id;

    if (typeof select !== "function") select = selectorAll(select);

    for (var groups = this._groups, m = groups.length, subgroups = [], parents = [], j = 0; j < m; ++j) {
      for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) {
        if (node = group[i]) {
          for (var children = select.call(node, node.__data__, i, group), child, inherit = get(node, id), k = 0, l = children.length; k < l; ++k) {
            if (child = children[k]) {
              schedule(child, name, id, k, children, inherit);
            }
          }
          subgroups.push(children);
          parents.push(node);
        }
      }
    }

    return new Transition(subgroups, parents, name, id);
  }

  var Selection = selection.prototype.constructor;

  function transition_selection() {
    return new Selection(this._groups, this._parents);
  }

  function styleNull(name, interpolate) {
    var string00,
        string10,
        interpolate0;
    return function() {
      var string0 = styleValue(this, name),
          string1 = (this.style.removeProperty(name), styleValue(this, name));
      return string0 === string1 ? null
          : string0 === string00 && string1 === string10 ? interpolate0
          : interpolate0 = interpolate(string00 = string0, string10 = string1);
    };
  }

  function styleRemove(name) {
    return function() {
      this.style.removeProperty(name);
    };
  }

  function styleConstant(name, interpolate, value1) {
    var string00,
        string1 = value1 + "",
        interpolate0;
    return function() {
      var string0 = styleValue(this, name);
      return string0 === string1 ? null
          : string0 === string00 ? interpolate0
          : interpolate0 = interpolate(string00 = string0, value1);
    };
  }

  function styleFunction(name, interpolate, value) {
    var string00,
        string10,
        interpolate0;
    return function() {
      var string0 = styleValue(this, name),
          value1 = value(this),
          string1 = value1 + "";
      if (value1 == null) string1 = value1 = (this.style.removeProperty(name), styleValue(this, name));
      return string0 === string1 ? null
          : string0 === string00 && string1 === string10 ? interpolate0
          : (string10 = string1, interpolate0 = interpolate(string00 = string0, value1));
    };
  }

  function styleMaybeRemove(id, name) {
    var on0, on1, listener0, key = "style." + name, event = "end." + key, remove;
    return function() {
      var schedule = set(this, id),
          on = schedule.on,
          listener = schedule.value[key] == null ? remove || (remove = styleRemove(name)) : undefined;

      // If this node shared a dispatch with the previous node,
      // just assign the updated shared dispatch and we’re done!
      // Otherwise, copy-on-write.
      if (on !== on0 || listener0 !== listener) (on1 = (on0 = on).copy()).on(event, listener0 = listener);

      schedule.on = on1;
    };
  }

  function transition_style(name, value, priority) {
    var i = (name += "") === "transform" ? interpolateTransformCss : interpolate;
    return value == null ? this
        .styleTween(name, styleNull(name, i))
        .on("end.style." + name, styleRemove(name))
      : typeof value === "function" ? this
        .styleTween(name, styleFunction(name, i, tweenValue(this, "style." + name, value)))
        .each(styleMaybeRemove(this._id, name))
      : this
        .styleTween(name, styleConstant(name, i, value), priority)
        .on("end.style." + name, null);
  }

  function styleInterpolate(name, i, priority) {
    return function(t) {
      this.style.setProperty(name, i.call(this, t), priority);
    };
  }

  function styleTween(name, value, priority) {
    var t, i0;
    function tween() {
      var i = value.apply(this, arguments);
      if (i !== i0) t = (i0 = i) && styleInterpolate(name, i, priority);
      return t;
    }
    tween._value = value;
    return tween;
  }

  function transition_styleTween(name, value, priority) {
    var key = "style." + (name += "");
    if (arguments.length < 2) return (key = this.tween(key)) && key._value;
    if (value == null) return this.tween(key, null);
    if (typeof value !== "function") throw new Error;
    return this.tween(key, styleTween(name, value, priority == null ? "" : priority));
  }

  function textConstant(value) {
    return function() {
      this.textContent = value;
    };
  }

  function textFunction(value) {
    return function() {
      var value1 = value(this);
      this.textContent = value1 == null ? "" : value1;
    };
  }

  function transition_text(value) {
    return this.tween("text", typeof value === "function"
        ? textFunction(tweenValue(this, "text", value))
        : textConstant(value == null ? "" : value + ""));
  }

  function textInterpolate(i) {
    return function(t) {
      this.textContent = i.call(this, t);
    };
  }

  function textTween(value) {
    var t0, i0;
    function tween() {
      var i = value.apply(this, arguments);
      if (i !== i0) t0 = (i0 = i) && textInterpolate(i);
      return t0;
    }
    tween._value = value;
    return tween;
  }

  function transition_textTween(value) {
    var key = "text";
    if (arguments.length < 1) return (key = this.tween(key)) && key._value;
    if (value == null) return this.tween(key, null);
    if (typeof value !== "function") throw new Error;
    return this.tween(key, textTween(value));
  }

  function transition_transition() {
    var name = this._name,
        id0 = this._id,
        id1 = newId();

    for (var groups = this._groups, m = groups.length, j = 0; j < m; ++j) {
      for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) {
        if (node = group[i]) {
          var inherit = get(node, id0);
          schedule(node, name, id1, i, group, {
            time: inherit.time + inherit.delay + inherit.duration,
            delay: 0,
            duration: inherit.duration,
            ease: inherit.ease
          });
        }
      }
    }

    return new Transition(groups, this._parents, name, id1);
  }

  function transition_end() {
    var on0, on1, that = this, id = that._id, size = that.size();
    return new Promise(function(resolve, reject) {
      var cancel = {value: reject},
          end = {value: function() { if (--size === 0) resolve(); }};

      that.each(function() {
        var schedule = set(this, id),
            on = schedule.on;

        // If this node shared a dispatch with the previous node,
        // just assign the updated shared dispatch and we’re done!
        // Otherwise, copy-on-write.
        if (on !== on0) {
          on1 = (on0 = on).copy();
          on1._.cancel.push(cancel);
          on1._.interrupt.push(cancel);
          on1._.end.push(end);
        }

        schedule.on = on1;
      });

      // The selection was empty, resolve end immediately
      if (size === 0) resolve();
    });
  }

  var id = 0;

  function Transition(groups, parents, name, id) {
    this._groups = groups;
    this._parents = parents;
    this._name = name;
    this._id = id;
  }

  function newId() {
    return ++id;
  }

  var selection_prototype = selection.prototype;

  Transition.prototype = {
    constructor: Transition,
    select: transition_select,
    selectAll: transition_selectAll,
    selectChild: selection_prototype.selectChild,
    selectChildren: selection_prototype.selectChildren,
    filter: transition_filter,
    merge: transition_merge,
    selection: transition_selection,
    transition: transition_transition,
    call: selection_prototype.call,
    nodes: selection_prototype.nodes,
    node: selection_prototype.node,
    size: selection_prototype.size,
    empty: selection_prototype.empty,
    each: selection_prototype.each,
    on: transition_on,
    attr: transition_attr,
    attrTween: transition_attrTween,
    style: transition_style,
    styleTween: transition_styleTween,
    text: transition_text,
    textTween: transition_textTween,
    remove: transition_remove,
    tween: transition_tween,
    delay: transition_delay,
    duration: transition_duration,
    ease: transition_ease,
    easeVarying: transition_easeVarying,
    end: transition_end,
    [Symbol.iterator]: selection_prototype[Symbol.iterator]
  };

  function cubicInOut(t) {
    return ((t *= 2) <= 1 ? t * t * t : (t -= 2) * t * t + 2) / 2;
  }

  var defaultTiming = {
    time: null, // Set on use.
    delay: 0,
    duration: 250,
    ease: cubicInOut
  };

  function inherit(node, id) {
    var timing;
    while (!(timing = node.__transition) || !(timing = timing[id])) {
      if (!(node = node.parentNode)) {
        throw new Error(`transition ${id} not found`);
      }
    }
    return timing;
  }

  function selection_transition(name) {
    var id,
        timing;

    if (name instanceof Transition) {
      id = name._id, name = name._name;
    } else {
      id = newId(), (timing = defaultTiming).time = now(), name = name == null ? null : name + "";
    }

    for (var groups = this._groups, m = groups.length, j = 0; j < m; ++j) {
      for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) {
        if (node = group[i]) {
          schedule(node, name, id, i, group, timing || inherit(node, id));
        }
      }
    }

    return new Transition(groups, this._parents, name, id);
  }

  selection.prototype.interrupt = selection_interrupt;
  selection.prototype.transition = selection_transition;

  function tree_add(d) {
    const x = +this._x.call(null, d),
        y = +this._y.call(null, d);
    return add(this.cover(x, y), x, y, d);
  }

  function add(tree, x, y, d) {
    if (isNaN(x) || isNaN(y)) return tree; // ignore invalid points

    var parent,
        node = tree._root,
        leaf = {data: d},
        x0 = tree._x0,
        y0 = tree._y0,
        x1 = tree._x1,
        y1 = tree._y1,
        xm,
        ym,
        xp,
        yp,
        right,
        bottom,
        i,
        j;

    // If the tree is empty, initialize the root as a leaf.
    if (!node) return tree._root = leaf, tree;

    // Find the existing leaf for the new point, or add it.
    while (node.length) {
      if (right = x >= (xm = (x0 + x1) / 2)) x0 = xm; else x1 = xm;
      if (bottom = y >= (ym = (y0 + y1) / 2)) y0 = ym; else y1 = ym;
      if (parent = node, !(node = node[i = bottom << 1 | right])) return parent[i] = leaf, tree;
    }

    // Is the new point is exactly coincident with the existing point?
    xp = +tree._x.call(null, node.data);
    yp = +tree._y.call(null, node.data);
    if (x === xp && y === yp) return leaf.next = node, parent ? parent[i] = leaf : tree._root = leaf, tree;

    // Otherwise, split the leaf node until the old and new point are separated.
    do {
      parent = parent ? parent[i] = new Array(4) : tree._root = new Array(4);
      if (right = x >= (xm = (x0 + x1) / 2)) x0 = xm; else x1 = xm;
      if (bottom = y >= (ym = (y0 + y1) / 2)) y0 = ym; else y1 = ym;
    } while ((i = bottom << 1 | right) === (j = (yp >= ym) << 1 | (xp >= xm)));
    return parent[j] = node, parent[i] = leaf, tree;
  }

  function addAll(data) {
    var d, i, n = data.length,
        x,
        y,
        xz = new Array(n),
        yz = new Array(n),
        x0 = Infinity,
        y0 = Infinity,
        x1 = -Infinity,
        y1 = -Infinity;

    // Compute the points and their extent.
    for (i = 0; i < n; ++i) {
      if (isNaN(x = +this._x.call(null, d = data[i])) || isNaN(y = +this._y.call(null, d))) continue;
      xz[i] = x;
      yz[i] = y;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }

    // If there were no (valid) points, abort.
    if (x0 > x1 || y0 > y1) return this;

    // Expand the tree to cover the new points.
    this.cover(x0, y0).cover(x1, y1);

    // Add the new points.
    for (i = 0; i < n; ++i) {
      add(this, xz[i], yz[i], data[i]);
    }

    return this;
  }

  function tree_cover(x, y) {
    if (isNaN(x = +x) || isNaN(y = +y)) return this; // ignore invalid points

    var x0 = this._x0,
        y0 = this._y0,
        x1 = this._x1,
        y1 = this._y1;

    // If the quadtree has no extent, initialize them.
    // Integer extent are necessary so that if we later double the extent,
    // the existing quadrant boundaries don’t change due to floating point error!
    if (isNaN(x0)) {
      x1 = (x0 = Math.floor(x)) + 1;
      y1 = (y0 = Math.floor(y)) + 1;
    }

    // Otherwise, double repeatedly to cover.
    else {
      var z = x1 - x0 || 1,
          node = this._root,
          parent,
          i;

      while (x0 > x || x >= x1 || y0 > y || y >= y1) {
        i = (y < y0) << 1 | (x < x0);
        parent = new Array(4), parent[i] = node, node = parent, z *= 2;
        switch (i) {
          case 0: x1 = x0 + z, y1 = y0 + z; break;
          case 1: x0 = x1 - z, y1 = y0 + z; break;
          case 2: x1 = x0 + z, y0 = y1 - z; break;
          case 3: x0 = x1 - z, y0 = y1 - z; break;
        }
      }

      if (this._root && this._root.length) this._root = node;
    }

    this._x0 = x0;
    this._y0 = y0;
    this._x1 = x1;
    this._y1 = y1;
    return this;
  }

  function tree_data() {
    var data = [];
    this.visit(function(node) {
      if (!node.length) do data.push(node.data); while (node = node.next)
    });
    return data;
  }

  function tree_extent(_) {
    return arguments.length
        ? this.cover(+_[0][0], +_[0][1]).cover(+_[1][0], +_[1][1])
        : isNaN(this._x0) ? undefined : [[this._x0, this._y0], [this._x1, this._y1]];
  }

  function Quad(node, x0, y0, x1, y1) {
    this.node = node;
    this.x0 = x0;
    this.y0 = y0;
    this.x1 = x1;
    this.y1 = y1;
  }

  function tree_find(x, y, radius) {
    var data,
        x0 = this._x0,
        y0 = this._y0,
        x1,
        y1,
        x2,
        y2,
        x3 = this._x1,
        y3 = this._y1,
        quads = [],
        node = this._root,
        q,
        i;

    if (node) quads.push(new Quad(node, x0, y0, x3, y3));
    if (radius == null) radius = Infinity;
    else {
      x0 = x - radius, y0 = y - radius;
      x3 = x + radius, y3 = y + radius;
      radius *= radius;
    }

    while (q = quads.pop()) {

      // Stop searching if this quadrant can’t contain a closer node.
      if (!(node = q.node)
          || (x1 = q.x0) > x3
          || (y1 = q.y0) > y3
          || (x2 = q.x1) < x0
          || (y2 = q.y1) < y0) continue;

      // Bisect the current quadrant.
      if (node.length) {
        var xm = (x1 + x2) / 2,
            ym = (y1 + y2) / 2;

        quads.push(
          new Quad(node[3], xm, ym, x2, y2),
          new Quad(node[2], x1, ym, xm, y2),
          new Quad(node[1], xm, y1, x2, ym),
          new Quad(node[0], x1, y1, xm, ym)
        );

        // Visit the closest quadrant first.
        if (i = (y >= ym) << 1 | (x >= xm)) {
          q = quads[quads.length - 1];
          quads[quads.length - 1] = quads[quads.length - 1 - i];
          quads[quads.length - 1 - i] = q;
        }
      }

      // Visit this point. (Visiting coincident points isn’t necessary!)
      else {
        var dx = x - +this._x.call(null, node.data),
            dy = y - +this._y.call(null, node.data),
            d2 = dx * dx + dy * dy;
        if (d2 < radius) {
          var d = Math.sqrt(radius = d2);
          x0 = x - d, y0 = y - d;
          x3 = x + d, y3 = y + d;
          data = node.data;
        }
      }
    }

    return data;
  }

  function tree_remove(d) {
    if (isNaN(x = +this._x.call(null, d)) || isNaN(y = +this._y.call(null, d))) return this; // ignore invalid points

    var parent,
        node = this._root,
        retainer,
        previous,
        next,
        x0 = this._x0,
        y0 = this._y0,
        x1 = this._x1,
        y1 = this._y1,
        x,
        y,
        xm,
        ym,
        right,
        bottom,
        i,
        j;

    // If the tree is empty, initialize the root as a leaf.
    if (!node) return this;

    // Find the leaf node for the point.
    // While descending, also retain the deepest parent with a non-removed sibling.
    if (node.length) while (true) {
      if (right = x >= (xm = (x0 + x1) / 2)) x0 = xm; else x1 = xm;
      if (bottom = y >= (ym = (y0 + y1) / 2)) y0 = ym; else y1 = ym;
      if (!(parent = node, node = node[i = bottom << 1 | right])) return this;
      if (!node.length) break;
      if (parent[(i + 1) & 3] || parent[(i + 2) & 3] || parent[(i + 3) & 3]) retainer = parent, j = i;
    }

    // Find the point to remove.
    while (node.data !== d) if (!(previous = node, node = node.next)) return this;
    if (next = node.next) delete node.next;

    // If there are multiple coincident points, remove just the point.
    if (previous) return (next ? previous.next = next : delete previous.next), this;

    // If this is the root point, remove it.
    if (!parent) return this._root = next, this;

    // Remove this leaf.
    next ? parent[i] = next : delete parent[i];

    // If the parent now contains exactly one leaf, collapse superfluous parents.
    if ((node = parent[0] || parent[1] || parent[2] || parent[3])
        && node === (parent[3] || parent[2] || parent[1] || parent[0])
        && !node.length) {
      if (retainer) retainer[j] = node;
      else this._root = node;
    }

    return this;
  }

  function removeAll(data) {
    for (var i = 0, n = data.length; i < n; ++i) this.remove(data[i]);
    return this;
  }

  function tree_root() {
    return this._root;
  }

  function tree_size() {
    var size = 0;
    this.visit(function(node) {
      if (!node.length) do ++size; while (node = node.next)
    });
    return size;
  }

  function tree_visit(callback) {
    var quads = [], q, node = this._root, child, x0, y0, x1, y1;
    if (node) quads.push(new Quad(node, this._x0, this._y0, this._x1, this._y1));
    while (q = quads.pop()) {
      if (!callback(node = q.node, x0 = q.x0, y0 = q.y0, x1 = q.x1, y1 = q.y1) && node.length) {
        var xm = (x0 + x1) / 2, ym = (y0 + y1) / 2;
        if (child = node[3]) quads.push(new Quad(child, xm, ym, x1, y1));
        if (child = node[2]) quads.push(new Quad(child, x0, ym, xm, y1));
        if (child = node[1]) quads.push(new Quad(child, xm, y0, x1, ym));
        if (child = node[0]) quads.push(new Quad(child, x0, y0, xm, ym));
      }
    }
    return this;
  }

  function tree_visitAfter(callback) {
    var quads = [], next = [], q;
    if (this._root) quads.push(new Quad(this._root, this._x0, this._y0, this._x1, this._y1));
    while (q = quads.pop()) {
      var node = q.node;
      if (node.length) {
        var child, x0 = q.x0, y0 = q.y0, x1 = q.x1, y1 = q.y1, xm = (x0 + x1) / 2, ym = (y0 + y1) / 2;
        if (child = node[0]) quads.push(new Quad(child, x0, y0, xm, ym));
        if (child = node[1]) quads.push(new Quad(child, xm, y0, x1, ym));
        if (child = node[2]) quads.push(new Quad(child, x0, ym, xm, y1));
        if (child = node[3]) quads.push(new Quad(child, xm, ym, x1, y1));
      }
      next.push(q);
    }
    while (q = next.pop()) {
      callback(q.node, q.x0, q.y0, q.x1, q.y1);
    }
    return this;
  }

  function defaultX(d) {
    return d[0];
  }

  function tree_x(_) {
    return arguments.length ? (this._x = _, this) : this._x;
  }

  function defaultY(d) {
    return d[1];
  }

  function tree_y(_) {
    return arguments.length ? (this._y = _, this) : this._y;
  }

  function quadtree(nodes, x, y) {
    var tree = new Quadtree(x == null ? defaultX : x, y == null ? defaultY : y, NaN, NaN, NaN, NaN);
    return nodes == null ? tree : tree.addAll(nodes);
  }

  function Quadtree(x, y, x0, y0, x1, y1) {
    this._x = x;
    this._y = y;
    this._x0 = x0;
    this._y0 = y0;
    this._x1 = x1;
    this._y1 = y1;
    this._root = undefined;
  }

  function leaf_copy(leaf) {
    var copy = {data: leaf.data}, next = copy;
    while (leaf = leaf.next) next = next.next = {data: leaf.data};
    return copy;
  }

  var treeProto = quadtree.prototype = Quadtree.prototype;

  treeProto.copy = function() {
    var copy = new Quadtree(this._x, this._y, this._x0, this._y0, this._x1, this._y1),
        node = this._root,
        nodes,
        child;

    if (!node) return copy;

    if (!node.length) return copy._root = leaf_copy(node), copy;

    nodes = [{source: node, target: copy._root = new Array(4)}];
    while (node = nodes.pop()) {
      for (var i = 0; i < 4; ++i) {
        if (child = node.source[i]) {
          if (child.length) nodes.push({source: child, target: node.target[i] = new Array(4)});
          else node.target[i] = leaf_copy(child);
        }
      }
    }

    return copy;
  };

  treeProto.add = tree_add;
  treeProto.addAll = addAll;
  treeProto.cover = tree_cover;
  treeProto.data = tree_data;
  treeProto.extent = tree_extent;
  treeProto.find = tree_find;
  treeProto.remove = tree_remove;
  treeProto.removeAll = removeAll;
  treeProto.root = tree_root;
  treeProto.size = tree_size;
  treeProto.visit = tree_visit;
  treeProto.visitAfter = tree_visitAfter;
  treeProto.x = tree_x;
  treeProto.y = tree_y;

  function Transform(k, x, y) {
    this.k = k;
    this.x = x;
    this.y = y;
  }

  Transform.prototype = {
    constructor: Transform,
    scale: function(k) {
      return k === 1 ? this : new Transform(this.k * k, this.x, this.y);
    },
    translate: function(x, y) {
      return x === 0 & y === 0 ? this : new Transform(this.k, this.x + this.k * x, this.y + this.k * y);
    },
    apply: function(point) {
      return [point[0] * this.k + this.x, point[1] * this.k + this.y];
    },
    applyX: function(x) {
      return x * this.k + this.x;
    },
    applyY: function(y) {
      return y * this.k + this.y;
    },
    invert: function(location) {
      return [(location[0] - this.x) / this.k, (location[1] - this.y) / this.k];
    },
    invertX: function(x) {
      return (x - this.x) / this.k;
    },
    invertY: function(y) {
      return (y - this.y) / this.k;
    },
    rescaleX: function(x) {
      return x.copy().domain(x.range().map(this.invertX, this).map(x.invert, x));
    },
    rescaleY: function(y) {
      return y.copy().domain(y.range().map(this.invertY, this).map(y.invert, y));
    },
    toString: function() {
      return "translate(" + this.x + "," + this.y + ") scale(" + this.k + ")";
    }
  };

  Transform.prototype;

  function scaleType(scale) {
    if (scale.interpolate) {
      return "continuous";
    } else if (scale.interpolator) {
      return "sequential";
    } else if (scale.invertExtent) {
      return "other";
    } else {
      return "ordinal";
    }
  }
  function legend(legendColor, legendSize, legendWidth, shapePadding, shapeWidth, shapeHeight, margin) {
    if (legendWidth === void 0) {
      legendWidth = 200;
    }
    if (shapePadding === void 0) {
      shapePadding = 5;
    }
    if (shapeWidth === void 0) {
      shapeWidth = 15;
    }
    if (margin === void 0) {
      margin = {
        top: 0,
        right: 5,
        bottom: 0,
        left: 5
      };
    }
    var legendFn = function legendFn(_selection) {
      // d3-svg-legend's rendering code calls .transition() on the selection
      // it's given. That method only exists if d3-transition's prototype
      // patch has run against the SAME Selection class _selection is an
      // instance of - and confirmed by direct debugging, that's not
      // guaranteed just by importing "d3-selection"/"d3-transition" at the
      // same resolved version: Vite's dependency pre-bundling optimizes the
      // "d3" meta-package (what every chart in rawgraphs-charts actually
      // uses to build _selection) and the standalone "d3-selection"/
      // "d3-transition" sub-packages as separate entries, each producing
      // its own bundled copy of the Selection class despite both coming
      // from the identical installed files on disk - so patching the
      // sub-package's prototype patches a different, unrelated object.
      // Importing from "d3" here instead - the same specifier charts uses -
      // makes Vite resolve both to the one shared bundled copy.
      if (!selection.prototype.transition) {
        throw new Error("D3 transition support is unavailable");
      }
      var d3legendColor;
      var w = legendWidth - margin.left - margin.right;
      var legendContainer = _selection.append("g").attr("transform", "translate(" + margin.left + "," + 0 + ")");

      //draw size scale
      if (legendSize && legendSize.title) {
        legendContainer.append("g").attr("class", "legendSize").attr("transform", "translate(0," + margin.top + ")");
        var _d3LegendSize = size().scale(legendSize.scale).cells(legendSize.scale.domain()).shape(legendSize.shape ? legendSize.shape : "circle").title(legendSize.title).titleWidth(w).labelWrap(w - shapePadding - shapeWidth).labelOffset(5).shapePadding(legendSize.shape === "circle" ? legendSize.scale.range()[1] : shapePadding);
        legendContainer.select(".legendSize").call(_d3LegendSize);
      }
      //draw color scale
      if (legendColor && legendColor.title) {
        var legendColorHeight = legendContainer.select(".legendSize").empty() ? 0 : legendContainer.select(".legendSize").node().getBBox().height + 20;
        legendContainer.append("g").attr("class", "legendColor").attr("transform", "translate(0," + legendColorHeight + ")");
        d3legendColor = color().shapePadding(shapePadding).title(legendColor.title).titleWidth(w).labelWrap(w - shapePadding - shapeWidth).labelOffset(5).scale(legendColor.scale);
        if (scaleType(legendColor.scale) !== "ordinal") {
          d3legendColor.shapePadding(0).orient("horizontal").shapeWidth(1).shapeHeight(10).cells(w).classPrefix("horizontal-").labelAlign("start").labels(function (_ref) {
            var i = _ref.i,
              genLength = _ref.genLength,
              generatedLabels = _ref.generatedLabels,
              domain = _ref.domain;
            if (i === 0 || i === genLength - 1) {
              return generatedLabels[i];
            }
            if (domain.length === 3 && i === genLength / 2 - 1) {
              return format$1(".01f")((domain[0] + domain[2]) / 2);
            }
          });
        }
        legendContainer.select(".legendColor").call(d3legendColor);
      }

      //Hardcore style with much love
      legendContainer.selectAll("text").attr("font-family", '"Arial", sans-serif').attr("font-size", "10px");
      legendContainer.selectAll(".legendTitle").attr("font-size", "12px").attr("font-weight", "bold");
      legendContainer.selectAll(".horizontal-legendTitle").attr("font-size", "12px").attr("font-weight", "bold");
      legendContainer.selectAll(".horizontal-cell text").style("text-anchor", "middle").attr("text-anchor", "middle");
      legendContainer.selectAll(".horizontal-cell:first-of-type text").style("text-anchor", "start").attr("text-anchor", "start");
      legendContainer.selectAll(".horizontal-cell:last-of-type text").style("text-anchor", "end").attr("text-anchor", "end");
      legendContainer.selectAll(".legendSize circle").attr("fill", "none").attr("stroke", "#ccc");
      legendContainer.selectAll(".legendSize rect").attr("fill", "none").attr("stroke", "#ccc");
    };
    legendFn.addColor = function (_title, _scale) {
      if (!arguments.length) return legendColor;
      legendColor = {
        title: _title,
        scale: _scale
      };
      return legendFn;
    };
    legendFn.addSize = function (_title, _scale, _shape) {
      if (!arguments.length) return legendSize;
      legendSize = {
        title: _title,
        scale: _scale,
        shape: _shape
      };
      return legendFn;
    };
    legendFn.legendWidth = function (_legendWidth) {
      if (!arguments.length) return legendWidth;
      legendWidth = _legendWidth;
      return legendFn;
    };
    return legendFn;
  }

  // adapted from https://observablehq.com/@bmschmidt/finding-text-occlusion-with-quadtrees

  function hasOverlaps(corners, compCorners) {
    return corners[2] < compCorners[3] && corners[3] > compCorners[2] && corners[0] < compCorners[1] && corners[1] > compCorners[0];
  }
  function insert_and_check(datum, quadtree) {
    var corners = datum._bbox;
    quadtree._max_width = quadtree._max_width || 0;
    quadtree._max_height = quadtree._max_height || 0;
    datum._occluded = false;
    quadtree["visit"](function (node, x0, y0, x1, y1) {
      if (datum._occluded) {
        return true;
      }
      if (node.length) {
        var box_intersects_quad = hasOverlaps(corners, [x0 - quadtree._max_width / 2, x1 + quadtree._max_width / 2, y0 - quadtree._max_height / 2, y1 + quadtree._max_height / 2]);
        if (!box_intersects_quad) {
          return true;
        } else {
          return undefined;
        }
      } else {
        if (hasOverlaps(corners, node.data._bbox)) {
          datum._occluded = true;
          return "break";
        }
      }
    }, [quadtree.x()(datum), quadtree.y()(datum)]);
    if (!datum._occluded) {
      quadtree.add(datum);
      if (quadtree._max_width < corners[1] - corners[0]) {
        quadtree._max_width = corners[1] - corners[0];
      }
      if (quadtree._max_height < corners[3] - corners[2]) {
        quadtree._max_height = corners[3] - corners[2];
      }
    }
  }
  function formatOcclusion(data) {
    var labels;
    labels = quadtree().x(function (d) {
      return (d._bbox[0] + d._bbox[1]) / 2;
    }).y(function (d) {
      return (d._bbox[2] + d._bbox[3]) / 2;
    });

    //labels.extent([-80, -35], [width + 80, height + 35]);
    data.forEach(function (d, i) {
      insert_and_check(d, labels);
      d.order = i;
    });
  }
  function labelsOcclusion(d3Selection, priority) {
    if (priority === void 0) {
      priority = function priority(d) {
        return d.priority;
      };
    }
    if (!d3Selection.size()) return;
    var labels = [];
    d3Selection.each(function (d, i, e) {
      var bbox = e[i].getBoundingClientRect();
      labels.push({
        priority: priority(d) || 0,
        node: e[i],
        _bbox: [bbox.x, bbox.x + bbox.width, bbox.y, bbox.y + bbox.height]
      });
    });
    labels.sort(function (a, b) {
      return descending(a.priority, b.priority);
    });
    formatOcclusion(labels);
    var filled = [];
    labels.forEach(function (d) {
      select(d.node).style("opacity", d._occluded ? 0 : 1);
      if (!d._occluded) filled.push(d);
    });
    return filled;
  }

  /** Used for built-in method references. */

  var _baseHas;
  var hasRequired_baseHas;

  function require_baseHas () {
  	if (hasRequired_baseHas) return _baseHas;
  	hasRequired_baseHas = 1;
  	var objectProto = Object.prototype;

  	/** Used to check objects for own properties. */
  	var hasOwnProperty = objectProto.hasOwnProperty;

  	/**
  	 * The base implementation of `_.has` without support for deep paths.
  	 *
  	 * @private
  	 * @param {Object} [object] The object to query.
  	 * @param {Array|string} key The key to check.
  	 * @returns {boolean} Returns `true` if `key` exists, else `false`.
  	 */
  	function baseHas(object, key) {
  	  return object != null && hasOwnProperty.call(object, key);
  	}

  	_baseHas = baseHas;
  	return _baseHas;
  }

  var has_1;
  var hasRequiredHas;

  function requireHas () {
  	if (hasRequiredHas) return has_1;
  	hasRequiredHas = 1;
  	var baseHas = require_baseHas(),
  	    hasPath = require_hasPath();

  	/**
  	 * Checks if `path` is a direct property of `object`.
  	 *
  	 * @static
  	 * @since 0.1.0
  	 * @memberOf _
  	 * @category Object
  	 * @param {Object} object The object to query.
  	 * @param {Array|string} path The path to check.
  	 * @returns {boolean} Returns `true` if `path` exists, else `false`.
  	 * @example
  	 *
  	 * var object = { 'a': { 'b': 2 } };
  	 * var other = _.create({ 'a': _.create({ 'b': 2 }) });
  	 *
  	 * _.has(object, 'a');
  	 * // => true
  	 *
  	 * _.has(object, 'a.b');
  	 * // => true
  	 *
  	 * _.has(object, ['a', 'b']);
  	 * // => true
  	 *
  	 * _.has(other, 'a');
  	 * // => false
  	 */
  	function has(object, path) {
  	  return object != null && hasPath(object, path, baseHas);
  	}

  	has_1 = has;
  	return has_1;
  }

  var hasExports = requireHas();
  var has = /*@__PURE__*/getDefaultExportFromCjs(hasExports);

  function objectsToMatrix(listOfObjects, columns) {
    return listOfObjects.map(function (obj) {
      return columns.map(function (col) {
        return obj[col];
      });
    });
  }
  function matrixToObjects(matrix, columns) {
    return matrix.map(function (record) {
      var obj = {};
      for (var i = 0; i < columns.length; i++) {
        obj[columns[i]] = record[i];
      }
      return obj;
    });
  }

  var VERSION$2 = "1";
  function serializeProject$3(_ref) {
    var userInput = _ref.userInput,
      userData = _ref.userData,
      userDataType = _ref.userDataType,
      parseError = _ref.parseError,
      unstackedData = _ref.unstackedData,
      unstackedColumns = _ref.unstackedColumns,
      data = _ref.data,
      separator = _ref.separator,
      thousandsSeparator = _ref.thousandsSeparator,
      decimalsSeparator = _ref.decimalsSeparator,
      locale = _ref.locale,
      stackDimension = _ref.stackDimension,
      dataSource = _ref.dataSource,
      currentChart = _ref.currentChart,
      mapping = _ref.mapping,
      visualOptions = _ref.visualOptions;
    var project = {
      version: "1"
    };

    /* First stage: user input */
    project.userInput = userInput;
    project.userInputFormat = userDataType;
    project.dataSource = dataSource;

    /* Second stage: parsed */
    project.rawData = objectsToMatrix(userData, Object.keys(data.dataTypes));
    project.parseError = parseError;
    project.parseOptions = {
      separator: separator,
      thousandsSeparator: thousandsSeparator,
      decimalsSeparator: decimalsSeparator,
      locale: locale,
      stackDimension: stackDimension,
      unstackedData: unstackedData,
      unstackedColumns: unstackedColumns
    };

    /* Third stage: typed data ready for chart */
    project.dataTypes = data.dataTypes;

    /* Chart: mapping and visual options */
    project.chart = currentChart.metadata.name;
    project.mapping = mapping;
    project.visualOptions = visualOptions;
    return project;
  }
  function getOrError$2(object, path) {
    if (!has(object, path)) {
      console.log("IMPORT ERROR", object, path);
      throw new Error("Selected project is not valid");
    }
    return get$2(object, path);
  }
  function deserializeProject$3(project, charts) {
    if (project.version !== "1") {
      throw new Error("Invalid version number, please use a suitable deserializer");
    }
    var chartName = getOrError$2(project, "chart");
    var chart = charts.find(function (c) {
      return c.metadata.name === chartName;
    });
    if (!chart) {
      throw new Error("Unknown chart!");
    }
    return {
      userInput: getOrError$2(project, "userInput"),
      userData: matrixToObjects(getOrError$2(project, "rawData"), Object.keys(getOrError$2(project, "dataTypes"))),
      userDataType: getOrError$2(project, "userInputFormat"),
      parseError: getOrError$2(project, "parseError"),
      unstackedData: getOrError$2(project, "parseOptions.unstackedData"),
      unstackedColumns: getOrError$2(project, "parseOptions.unstackedColumns"),
      dataTypes: getOrError$2(project, "dataTypes"),
      separator: getOrError$2(project, "parseOptions.separator"),
      thousandsSeparator: getOrError$2(project, "parseOptions.thousandsSeparator"),
      decimalsSeparator: getOrError$2(project, "parseOptions.decimalsSeparator"),
      locale: getOrError$2(project, "parseOptions.locale"),
      stackDimension: get$2(project, "parseOptions.stackDimension", undefined),
      dataSource: getOrError$2(project, "dataSource"),
      currentChart: chart,
      mapping: getOrError$2(project, "mapping"),
      visualOptions: getOrError$2(project, "visualOptions")
    };
  }

  var V1 = /*#__PURE__*/Object.freeze({
    __proto__: null,
    VERSION: VERSION$2,
    deserializeProject: deserializeProject$3,
    serializeProject: serializeProject$3
  });

  var VERSION$1 = "1.1";
  function serializeProject$2(_ref) {
    var userInput = _ref.userInput,
      userData = _ref.userData,
      userDataType = _ref.userDataType,
      parseError = _ref.parseError,
      unstackedData = _ref.unstackedData,
      unstackedColumns = _ref.unstackedColumns,
      data = _ref.data,
      separator = _ref.separator,
      thousandsSeparator = _ref.thousandsSeparator,
      decimalsSeparator = _ref.decimalsSeparator,
      locale = _ref.locale,
      stackDimension = _ref.stackDimension,
      dataSource = _ref.dataSource,
      currentChart = _ref.currentChart,
      mapping = _ref.mapping,
      visualOptions = _ref.visualOptions;
    var project = {
      version: VERSION$1
    };

    /* First stage: user input */
    project.userInput = userInput;
    project.userInputFormat = userDataType;
    project.dataSource = dataSource;

    /* Second stage: parsed */
    project.rawData = objectsToMatrix(userData, Object.keys(data.dataTypes));
    project.parseError = parseError;
    project.parseOptions = {
      separator: separator,
      thousandsSeparator: thousandsSeparator,
      decimalsSeparator: decimalsSeparator,
      locale: locale,
      stackDimension: stackDimension,
      unstackedData: unstackedData,
      unstackedColumns: unstackedColumns
    };

    /* Third stage: typed data ready for chart */
    project.dataTypes = data.dataTypes;

    /* Chart: mapping and visual options */
    project.chart = currentChart.metadata.id;
    project.mapping = mapping;
    project.visualOptions = visualOptions;
    return project;
  }
  function getOrError$1(object, path) {
    if (!has(object, path)) {
      console.log("IMPORT ERROR", object, path);
      throw new Error("Selected project is not valid");
    }
    return get$2(object, path);
  }
  function deserializeProject$2(project, charts) {
    if (project.version !== VERSION$1) {
      throw new Error("Invalid version number, please use a suitable deserializer");
    }
    var chartId = getOrError$1(project, "chart");
    var chart = charts.find(function (c) {
      return c.metadata.id === chartId;
    });
    if (!chart) {
      throw new Error("Unknown chart!");
    }
    return {
      userInput: getOrError$1(project, "userInput"),
      userData: matrixToObjects(getOrError$1(project, "rawData"), Object.keys(getOrError$1(project, "dataTypes"))),
      userDataType: getOrError$1(project, "userInputFormat"),
      parseError: getOrError$1(project, "parseError"),
      unstackedData: getOrError$1(project, "parseOptions.unstackedData"),
      unstackedColumns: getOrError$1(project, "parseOptions.unstackedColumns"),
      dataTypes: getOrError$1(project, "dataTypes"),
      separator: getOrError$1(project, "parseOptions.separator"),
      thousandsSeparator: getOrError$1(project, "parseOptions.thousandsSeparator"),
      decimalsSeparator: getOrError$1(project, "parseOptions.decimalsSeparator"),
      locale: getOrError$1(project, "parseOptions.locale"),
      stackDimension: get$2(project, "parseOptions.stackDimension", undefined),
      dataSource: getOrError$1(project, "dataSource"),
      currentChart: chart,
      mapping: getOrError$1(project, "mapping"),
      visualOptions: getOrError$1(project, "visualOptions")
    };
  }

  var V1_1 = /*#__PURE__*/Object.freeze({
    __proto__: null,
    VERSION: VERSION$1,
    deserializeProject: deserializeProject$2,
    serializeProject: serializeProject$2
  });

  var VERSION = "1.2";
  function serializeProject$1(_ref) {
    var userInput = _ref.userInput,
      userData = _ref.userData,
      userDataType = _ref.userDataType,
      parseError = _ref.parseError,
      unstackedData = _ref.unstackedData,
      unstackedColumns = _ref.unstackedColumns,
      data = _ref.data,
      separator = _ref.separator,
      thousandsSeparator = _ref.thousandsSeparator,
      decimalsSeparator = _ref.decimalsSeparator,
      locale = _ref.locale,
      stackDimension = _ref.stackDimension,
      dataSource = _ref.dataSource,
      currentChart = _ref.currentChart,
      mapping = _ref.mapping,
      visualOptions = _ref.visualOptions,
      customChart = _ref.customChart;
    var project = {
      version: VERSION
    };

    /* First stage: user input */
    project.userInput = userInput;
    project.userInputFormat = userDataType;
    project.dataSource = dataSource;

    /* Second stage: parsed */
    project.rawData = objectsToMatrix(userData, Object.keys(data.dataTypes));
    project.parseError = parseError;
    project.parseOptions = {
      separator: separator,
      thousandsSeparator: thousandsSeparator,
      decimalsSeparator: decimalsSeparator,
      locale: locale,
      stackDimension: stackDimension,
      unstackedData: unstackedData,
      unstackedColumns: unstackedColumns
    };

    /* Third stage: typed data ready for chart */
    project.dataTypes = data.dataTypes;

    /* Chart: mapping and visual options */
    project.chart = currentChart.metadata.id;
    project.mapping = mapping;
    project.visualOptions = visualOptions;

    /* Custom chart */
    project.customChart = customChart;
    return project;
  }
  function getOrError(object, path) {
    if (!has(object, path)) {
      console.log("IMPORT ERROR", object, path);
      throw new Error("Selected project is not valid");
    }
    return get$2(object, path);
  }
  function deserializeProject$1(project, defaultCharts) {
    if (project.version !== VERSION) {
      throw new Error("Invalid version number, please use a suitable deserializer");
    }
    var chartId = getOrError(project, "chart");
    var chart = defaultCharts.find(function (c) {
      return c.metadata.id === chartId;
    });
    if (!chart) {
      if (!project.customChart) {
        throw new Error("Unknown chart!");
      }
      // NOTE: OK, this is not very good...
      // But the alternativie is to break to the deserializeProject signature
      // and make it async ... for now we try to mantein the same signature
      // of old importers
      chart = {
        metadata: {
          id: chartId
        },
        rawCustomChart: project.customChart
      };
    }
    return {
      userInput: getOrError(project, "userInput"),
      userData: matrixToObjects(getOrError(project, "rawData"), Object.keys(getOrError(project, "dataTypes"))),
      userDataType: getOrError(project, "userInputFormat"),
      parseError: getOrError(project, "parseError"),
      unstackedData: getOrError(project, "parseOptions.unstackedData"),
      unstackedColumns: getOrError(project, "parseOptions.unstackedColumns"),
      dataTypes: getOrError(project, "dataTypes"),
      separator: getOrError(project, "parseOptions.separator"),
      thousandsSeparator: getOrError(project, "parseOptions.thousandsSeparator"),
      decimalsSeparator: getOrError(project, "parseOptions.decimalsSeparator"),
      locale: getOrError(project, "parseOptions.locale"),
      stackDimension: get$2(project, "parseOptions.stackDimension", undefined),
      dataSource: getOrError(project, "dataSource"),
      currentChart: chart,
      mapping: getOrError(project, "mapping"),
      visualOptions: getOrError(project, "visualOptions")
    };
  }

  var V1_2 = /*#__PURE__*/Object.freeze({
    __proto__: null,
    VERSION: VERSION,
    deserializeProject: deserializeProject$1,
    serializeProject: serializeProject$1
  });

  var DESERIALIZERS = keyBy([V1, V1_1, V1_2], "VERSION");

  /**
   * Serializes a rawgraphs project to json format
   * @param {Object} project
   * @param {string} [version="latest"]
   * @returns {string}
   */

  function serializeProject(project, version) {
    if (version === void 0) {
      version = "latest";
    }
    var defaultSerializer = version === "latest" ? DESERIALIZERS[VERSION].serializeProject : function () {
      throw new Error("No serializer found for version " + version);
    };
    var serializer = get$2(DESERIALIZERS, version + ".serializeProject", defaultSerializer);
    return serializer(project);
  }

  /**
   * Deserializes a project from JSON
   * @param {string} serializedProject
   * @param {object} charts
   * @returns
   */
  function deserializeProject(serializedProject, charts) {
    try {
      var parsedProject = JSON.parse(serializedProject);
      var version = get$2(parsedProject, "version", "unknown");
      if (DESERIALIZERS[version]) {
        try {
          return DESERIALIZERS[version].deserializeProject(parsedProject, charts);
        } catch (e) {
          throw new Error("Can't open your project. " + e.message);
        }
      } else {
        throw new Error("Can't open your project. Invalid file");
      }
    } catch (e) {
      throw new Error("Can't open your project. " + e.message);
    }
  }
  function registerSerializerDeserializer(version, serializer, deserializer) {
    DESERIALIZERS[version] = {
      serializeProject: serializer,
      deserializeProject: deserializer,
      VERSION: version
    };
  }

  exports.NumberParser = NumberParser;
  exports.arrayGetter = arrayGetter;
  exports.chart = chart;
  exports.colorPresets = colorPresets;
  exports.dateFormats = dateFormats;
  exports.deserializeProject = deserializeProject;
  exports.getAggregator = getAggregator;
  exports.getAggregatorNames = getAggregatorNames;
  exports.getAvailableScaleTypes = getAvailableScaleTypes;
  exports.getColorDomain = getColorDomain;
  exports.getColorScale = getColorScale;
  exports.getContainerOptions = getContainerOptions;
  exports.getDefaultColorScale = getDefaultColorScale;
  exports.getDefaultDimensionAggregation = getDefaultDimensionAggregation;
  exports.getDefaultOptionsValues = getDefaultOptionsValues;
  exports.getDimensionAggregator = getDimensionAggregator;
  exports.getEnabledOptions = getEnabledOptions;
  exports.getInitialScaleValues = getInitialScaleValues;
  exports.getOptionsConfig = getOptionsConfig;
  exports.getPresetScale = getPresetScale;
  exports.getTypeName = getTypeName;
  exports.getValueType = getValueType;
  exports.inferTypes = inferTypes;
  exports.labelsOcclusion = labelsOcclusion;
  exports.legend = legend;
  exports.makeMapper = makeMapper;
  exports.overrideBaseOptions = overrideBaseOptions;
  exports.parseDataset = parseDataset;
  exports.registerAggregation = registerAggregation;
  exports.registerSerializerDeserializer = registerSerializerDeserializer;
  exports.serializeProject = serializeProject;
  exports.translateDateFormat = translateDateFormat;
  exports.unregisterAggregation = unregisterAggregation;
  exports.validateMapperDefinition = validateMapperDefinition;
  exports.validateMapping = validateMapping;

}));
