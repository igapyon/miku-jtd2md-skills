#!/usr/bin/env node
import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/cfb/cfb.js
var require_cfb = __commonJS({
  "node_modules/cfb/cfb.js"(exports, module) {
    var Base64_map = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
    function Base64_encode(input) {
      var o = "";
      var c1 = 0, c2 = 0, c3 = 0, e1 = 0, e2 = 0, e3 = 0, e4 = 0;
      for (var i = 0; i < input.length; ) {
        c1 = input.charCodeAt(i++);
        e1 = c1 >> 2;
        c2 = input.charCodeAt(i++);
        e2 = (c1 & 3) << 4 | c2 >> 4;
        c3 = input.charCodeAt(i++);
        e3 = (c2 & 15) << 2 | c3 >> 6;
        e4 = c3 & 63;
        if (isNaN(c2)) e3 = e4 = 64;
        else if (isNaN(c3)) e4 = 64;
        o += Base64_map.charAt(e1) + Base64_map.charAt(e2) + Base64_map.charAt(e3) + Base64_map.charAt(e4);
      }
      return o;
    }
    function Base64_decode(input) {
      var o = "";
      var c1 = 0, c2 = 0, c3 = 0, e1 = 0, e2 = 0, e3 = 0, e4 = 0;
      input = input.replace(/[^\w\+\/\=]/g, "");
      for (var i = 0; i < input.length; ) {
        e1 = Base64_map.indexOf(input.charAt(i++));
        e2 = Base64_map.indexOf(input.charAt(i++));
        c1 = e1 << 2 | e2 >> 4;
        o += String.fromCharCode(c1);
        e3 = Base64_map.indexOf(input.charAt(i++));
        c2 = (e2 & 15) << 4 | e3 >> 2;
        if (e3 !== 64) o += String.fromCharCode(c2);
        e4 = Base64_map.indexOf(input.charAt(i++));
        c3 = (e3 & 3) << 6 | e4;
        if (e4 !== 64) o += String.fromCharCode(c3);
      }
      return o;
    }
    var has_buf = (function() {
      return typeof Buffer !== "undefined" && typeof process !== "undefined" && typeof process.versions !== "undefined" && !!process.versions.node;
    })();
    var Buffer_from = (function() {
      if (typeof Buffer !== "undefined") {
        var nbfs = !Buffer.from;
        if (!nbfs) try {
          Buffer.from("foo", "utf8");
        } catch (e) {
          nbfs = true;
        }
        return nbfs ? function(buf, enc) {
          return enc ? new Buffer(buf, enc) : new Buffer(buf);
        } : Buffer.from.bind(Buffer);
      }
      return function() {
      };
    })();
    function new_raw_buf(len) {
      if (has_buf) {
        if (Buffer.alloc) return Buffer.alloc(len);
        var b = new Buffer(len);
        b.fill(0);
        return b;
      }
      return typeof Uint8Array != "undefined" ? new Uint8Array(len) : new Array(len);
    }
    function new_unsafe_buf(len) {
      if (has_buf) return Buffer.allocUnsafe ? Buffer.allocUnsafe(len) : new Buffer(len);
      return typeof Uint8Array != "undefined" ? new Uint8Array(len) : new Array(len);
    }
    var s2a = function s2a2(s) {
      if (has_buf) return Buffer_from(s, "binary");
      return s.split("").map(function(x) {
        return x.charCodeAt(0) & 255;
      });
    };
    var chr0 = /\u0000/g;
    var chr1 = /[\u0001-\u0006]/g;
    var __toBuffer = function(bufs) {
      var x = [];
      for (var i = 0; i < bufs[0].length; ++i) {
        x.push.apply(x, bufs[0][i]);
      }
      return x;
    };
    var ___toBuffer = __toBuffer;
    var __utf16le = function(b, s, e) {
      var ss = [];
      for (var i = s; i < e; i += 2) ss.push(String.fromCharCode(__readUInt16LE(b, i)));
      return ss.join("").replace(chr0, "");
    };
    var ___utf16le = __utf16le;
    var __hexlify = function(b, s, l) {
      var ss = [];
      for (var i = s; i < s + l; ++i) ss.push(("0" + b[i].toString(16)).slice(-2));
      return ss.join("");
    };
    var ___hexlify = __hexlify;
    var __bconcat = function(bufs) {
      if (Array.isArray(bufs[0])) return [].concat.apply([], bufs);
      var maxlen = 0, i = 0;
      for (i = 0; i < bufs.length; ++i) maxlen += bufs[i].length;
      var o = new Uint8Array(maxlen);
      for (i = 0, maxlen = 0; i < bufs.length; maxlen += bufs[i].length, ++i) o.set(bufs[i], maxlen);
      return o;
    };
    var bconcat = __bconcat;
    if (has_buf) {
      __utf16le = function(b, s, e) {
        if (!Buffer.isBuffer(b)) return ___utf16le(b, s, e);
        return b.toString("utf16le", s, e).replace(chr0, "");
      };
      __hexlify = function(b, s, l) {
        return Buffer.isBuffer(b) ? b.toString("hex", s, s + l) : ___hexlify(b, s, l);
      };
      __toBuffer = function(bufs) {
        return bufs[0].length > 0 && Buffer.isBuffer(bufs[0][0]) ? Buffer.concat(bufs[0]) : ___toBuffer(bufs);
      };
      s2a = function(s) {
        return Buffer_from(s, "binary");
      };
      bconcat = function(bufs) {
        return Buffer.isBuffer(bufs[0]) ? Buffer.concat(bufs) : __bconcat(bufs);
      };
    }
    var __readUInt8 = function(b, idx) {
      return b[idx];
    };
    var __readUInt16LE = function(b, idx) {
      return b[idx + 1] * (1 << 8) + b[idx];
    };
    var __readInt16LE = function(b, idx) {
      var u = b[idx + 1] * (1 << 8) + b[idx];
      return u < 32768 ? u : (65535 - u + 1) * -1;
    };
    var __readUInt32LE = function(b, idx) {
      return b[idx + 3] * (1 << 24) + (b[idx + 2] << 16) + (b[idx + 1] << 8) + b[idx];
    };
    var __readInt32LE = function(b, idx) {
      return (b[idx + 3] << 24) + (b[idx + 2] << 16) + (b[idx + 1] << 8) + b[idx];
    };
    function ReadShift(size, t) {
      var oI, oS, type = 0;
      switch (size) {
        case 1:
          oI = __readUInt8(this, this.l);
          break;
        case 2:
          oI = (t !== "i" ? __readUInt16LE : __readInt16LE)(this, this.l);
          break;
        case 4:
          oI = __readInt32LE(this, this.l);
          break;
        case 16:
          type = 2;
          oS = __hexlify(this, this.l, size);
      }
      this.l += size;
      if (type === 0) return oI;
      return oS;
    }
    var __writeUInt32LE = function(b, val, idx) {
      b[idx] = val & 255;
      b[idx + 1] = val >>> 8 & 255;
      b[idx + 2] = val >>> 16 & 255;
      b[idx + 3] = val >>> 24 & 255;
    };
    var __writeInt32LE = function(b, val, idx) {
      b[idx] = val & 255;
      b[idx + 1] = val >> 8 & 255;
      b[idx + 2] = val >> 16 & 255;
      b[idx + 3] = val >> 24 & 255;
    };
    function WriteShift(t, val, f) {
      var size = 0, i = 0;
      switch (f) {
        case "hex":
          for (; i < t; ++i) {
            this[this.l++] = parseInt(val.slice(2 * i, 2 * i + 2), 16) || 0;
          }
          return this;
        case "utf16le":
          var end = this.l + t;
          for (i = 0; i < Math.min(val.length, t); ++i) {
            var cc = val.charCodeAt(i);
            this[this.l++] = cc & 255;
            this[this.l++] = cc >> 8;
          }
          while (this.l < end) this[this.l++] = 0;
          return this;
      }
      switch (t) {
        case 1:
          size = 1;
          this[this.l] = val & 255;
          break;
        case 2:
          size = 2;
          this[this.l] = val & 255;
          val >>>= 8;
          this[this.l + 1] = val & 255;
          break;
        case 4:
          size = 4;
          __writeUInt32LE(this, val, this.l);
          break;
        case -4:
          size = 4;
          __writeInt32LE(this, val, this.l);
          break;
      }
      this.l += size;
      return this;
    }
    function CheckField(hexstr, fld) {
      var m = __hexlify(this, this.l, hexstr.length >> 1);
      if (m !== hexstr) throw new Error(fld + "Expected " + hexstr + " saw " + m);
      this.l += hexstr.length >> 1;
    }
    function prep_blob(blob, pos) {
      blob.l = pos;
      blob.read_shift = ReadShift;
      blob.chk = CheckField;
      blob.write_shift = WriteShift;
    }
    function new_buf(sz) {
      var o = new_raw_buf(sz);
      prep_blob(o, 0);
      return o;
    }
    var CRC32 = (function() {
      var CRC322 = {};
      CRC322.version = "1.2.1";
      function signed_crc_table() {
        var c = 0, table = new Array(256);
        for (var n = 0; n != 256; ++n) {
          c = n;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          table[n] = c;
        }
        return typeof Int32Array !== "undefined" ? new Int32Array(table) : table;
      }
      var T0 = signed_crc_table();
      function slice_by_16_tables(T) {
        var c = 0, v = 0, n = 0, table = typeof Int32Array !== "undefined" ? new Int32Array(4096) : new Array(4096);
        for (n = 0; n != 256; ++n) table[n] = T[n];
        for (n = 0; n != 256; ++n) {
          v = T[n];
          for (c = 256 + n; c < 4096; c += 256) v = table[c] = v >>> 8 ^ T[v & 255];
        }
        var out = [];
        for (n = 1; n != 16; ++n) out[n - 1] = typeof Int32Array !== "undefined" ? table.subarray(n * 256, n * 256 + 256) : table.slice(n * 256, n * 256 + 256);
        return out;
      }
      var TT = slice_by_16_tables(T0);
      var T1 = TT[0], T2 = TT[1], T3 = TT[2], T4 = TT[3], T5 = TT[4];
      var T6 = TT[5], T7 = TT[6], T8 = TT[7], T9 = TT[8], Ta = TT[9];
      var Tb = TT[10], Tc = TT[11], Td = TT[12], Te = TT[13], Tf = TT[14];
      function crc32_bstr(bstr, seed) {
        var C = seed ^ -1;
        for (var i = 0, L = bstr.length; i < L; ) C = C >>> 8 ^ T0[(C ^ bstr.charCodeAt(i++)) & 255];
        return ~C;
      }
      function crc32_buf(B, seed) {
        var C = seed ^ -1, L = B.length - 15, i = 0;
        for (; i < L; ) C = Tf[B[i++] ^ C & 255] ^ Te[B[i++] ^ C >> 8 & 255] ^ Td[B[i++] ^ C >> 16 & 255] ^ Tc[B[i++] ^ C >>> 24] ^ Tb[B[i++]] ^ Ta[B[i++]] ^ T9[B[i++]] ^ T8[B[i++]] ^ T7[B[i++]] ^ T6[B[i++]] ^ T5[B[i++]] ^ T4[B[i++]] ^ T3[B[i++]] ^ T2[B[i++]] ^ T1[B[i++]] ^ T0[B[i++]];
        L += 15;
        while (i < L) C = C >>> 8 ^ T0[(C ^ B[i++]) & 255];
        return ~C;
      }
      function crc32_str(str, seed) {
        var C = seed ^ -1;
        for (var i = 0, L = str.length, c = 0, d = 0; i < L; ) {
          c = str.charCodeAt(i++);
          if (c < 128) {
            C = C >>> 8 ^ T0[(C ^ c) & 255];
          } else if (c < 2048) {
            C = C >>> 8 ^ T0[(C ^ (192 | c >> 6 & 31)) & 255];
            C = C >>> 8 ^ T0[(C ^ (128 | c & 63)) & 255];
          } else if (c >= 55296 && c < 57344) {
            c = (c & 1023) + 64;
            d = str.charCodeAt(i++) & 1023;
            C = C >>> 8 ^ T0[(C ^ (240 | c >> 8 & 7)) & 255];
            C = C >>> 8 ^ T0[(C ^ (128 | c >> 2 & 63)) & 255];
            C = C >>> 8 ^ T0[(C ^ (128 | d >> 6 & 15 | (c & 3) << 4)) & 255];
            C = C >>> 8 ^ T0[(C ^ (128 | d & 63)) & 255];
          } else {
            C = C >>> 8 ^ T0[(C ^ (224 | c >> 12 & 15)) & 255];
            C = C >>> 8 ^ T0[(C ^ (128 | c >> 6 & 63)) & 255];
            C = C >>> 8 ^ T0[(C ^ (128 | c & 63)) & 255];
          }
        }
        return ~C;
      }
      CRC322.table = T0;
      CRC322.bstr = crc32_bstr;
      CRC322.buf = crc32_buf;
      CRC322.str = crc32_str;
      return CRC322;
    })();
    var CFB5 = (function _CFB() {
      var exports2 = {};
      exports2.version = "1.2.2";
      function namecmp(l, r) {
        var L = l.split("/"), R = r.split("/");
        for (var i2 = 0, c = 0, Z = Math.min(L.length, R.length); i2 < Z; ++i2) {
          if (c = L[i2].length - R[i2].length) return c;
          if (L[i2] != R[i2]) return L[i2] < R[i2] ? -1 : 1;
        }
        return L.length - R.length;
      }
      function dirname2(p) {
        if (p.charAt(p.length - 1) == "/") return p.slice(0, -1).indexOf("/") === -1 ? p : dirname2(p.slice(0, -1));
        var c = p.lastIndexOf("/");
        return c === -1 ? p : p.slice(0, c + 1);
      }
      function filename(p) {
        if (p.charAt(p.length - 1) == "/") return filename(p.slice(0, -1));
        var c = p.lastIndexOf("/");
        return c === -1 ? p : p.slice(c + 1);
      }
      function write_dos_date(buf, date) {
        if (typeof date === "string") date = new Date(date);
        var hms = date.getHours();
        hms = hms << 6 | date.getMinutes();
        hms = hms << 5 | date.getSeconds() >>> 1;
        buf.write_shift(2, hms);
        var ymd = date.getFullYear() - 1980;
        ymd = ymd << 4 | date.getMonth() + 1;
        ymd = ymd << 5 | date.getDate();
        buf.write_shift(2, ymd);
      }
      function parse_dos_date(buf) {
        var hms = buf.read_shift(2) & 65535;
        var ymd = buf.read_shift(2) & 65535;
        var val = /* @__PURE__ */ new Date();
        var d = ymd & 31;
        ymd >>>= 5;
        var m = ymd & 15;
        ymd >>>= 4;
        val.setMilliseconds(0);
        val.setFullYear(ymd + 1980);
        val.setMonth(m - 1);
        val.setDate(d);
        var S = hms & 31;
        hms >>>= 5;
        var M = hms & 63;
        hms >>>= 6;
        val.setHours(hms);
        val.setMinutes(M);
        val.setSeconds(S << 1);
        return val;
      }
      function parse_extra_field(blob) {
        prep_blob(blob, 0);
        var o = {};
        var flags = 0;
        while (blob.l <= blob.length - 4) {
          var type = blob.read_shift(2);
          var sz = blob.read_shift(2), tgt = blob.l + sz;
          var p = {};
          switch (type) {
            /* UNIX-style Timestamps */
            case 21589:
              {
                flags = blob.read_shift(1);
                if (flags & 1) p.mtime = blob.read_shift(4);
                if (sz > 5) {
                  if (flags & 2) p.atime = blob.read_shift(4);
                  if (flags & 4) p.ctime = blob.read_shift(4);
                }
                if (p.mtime) p.mt = new Date(p.mtime * 1e3);
              }
              break;
          }
          blob.l = tgt;
          o[type] = p;
        }
        return o;
      }
      var fs;
      function get_fs() {
        return fs || (fs = __require("fs"));
      }
      function parse(file, options) {
        if (file[0] == 80 && file[1] == 75) return parse_zip(file, options);
        if ((file[0] | 32) == 109 && (file[1] | 32) == 105) return parse_mad(file, options);
        if (file.length < 512) throw new Error("CFB file size " + file.length + " < 512");
        var mver = 3;
        var ssz = 512;
        var nmfs = 0;
        var difat_sec_cnt = 0;
        var dir_start = 0;
        var minifat_start = 0;
        var difat_start = 0;
        var fat_addrs = [];
        var blob = file.slice(0, 512);
        prep_blob(blob, 0);
        var mv = check_get_mver(blob);
        mver = mv[0];
        switch (mver) {
          case 3:
            ssz = 512;
            break;
          case 4:
            ssz = 4096;
            break;
          case 0:
            if (mv[1] == 0) return parse_zip(file, options);
          /* falls through */
          default:
            throw new Error("Major Version: Expected 3 or 4 saw " + mver);
        }
        if (ssz !== 512) {
          blob = file.slice(0, ssz);
          prep_blob(
            blob,
            28
            /* blob.l */
          );
        }
        var header = file.slice(0, ssz);
        check_shifts(blob, mver);
        var dir_cnt = blob.read_shift(4, "i");
        if (mver === 3 && dir_cnt !== 0) throw new Error("# Directory Sectors: Expected 0 saw " + dir_cnt);
        blob.l += 4;
        dir_start = blob.read_shift(4, "i");
        blob.l += 4;
        blob.chk("00100000", "Mini Stream Cutoff Size: ");
        minifat_start = blob.read_shift(4, "i");
        nmfs = blob.read_shift(4, "i");
        difat_start = blob.read_shift(4, "i");
        difat_sec_cnt = blob.read_shift(4, "i");
        for (var q2 = -1, j = 0; j < 109; ++j) {
          q2 = blob.read_shift(4, "i");
          if (q2 < 0) break;
          fat_addrs[j] = q2;
        }
        var sectors = sectorify(file, ssz);
        sleuth_fat(difat_start, difat_sec_cnt, sectors, ssz, fat_addrs);
        var sector_list = make_sector_list(sectors, dir_start, fat_addrs, ssz);
        sector_list[dir_start].name = "!Directory";
        if (nmfs > 0 && minifat_start !== ENDOFCHAIN) sector_list[minifat_start].name = "!MiniFAT";
        sector_list[fat_addrs[0]].name = "!FAT";
        sector_list.fat_addrs = fat_addrs;
        sector_list.ssz = ssz;
        var files = {}, Paths = [], FileIndex = [], FullPaths = [];
        read_directory(dir_start, sector_list, sectors, Paths, nmfs, files, FileIndex, minifat_start);
        build_full_paths(FileIndex, FullPaths, Paths);
        Paths.shift();
        var o = {
          FileIndex,
          FullPaths
        };
        if (options && options.raw) o.raw = { header, sectors };
        return o;
      }
      function check_get_mver(blob) {
        if (blob[blob.l] == 80 && blob[blob.l + 1] == 75) return [0, 0];
        blob.chk(HEADER_SIGNATURE, "Header Signature: ");
        blob.l += 16;
        var mver = blob.read_shift(2, "u");
        return [blob.read_shift(2, "u"), mver];
      }
      function check_shifts(blob, mver) {
        var shift = 9;
        blob.l += 2;
        switch (shift = blob.read_shift(2)) {
          case 9:
            if (mver != 3) throw new Error("Sector Shift: Expected 9 saw " + shift);
            break;
          case 12:
            if (mver != 4) throw new Error("Sector Shift: Expected 12 saw " + shift);
            break;
          default:
            throw new Error("Sector Shift: Expected 9 or 12 saw " + shift);
        }
        blob.chk("0600", "Mini Sector Shift: ");
        blob.chk("000000000000", "Reserved: ");
      }
      function sectorify(file, ssz) {
        var nsectors = Math.ceil(file.length / ssz) - 1;
        var sectors = [];
        for (var i2 = 1; i2 < nsectors; ++i2) sectors[i2 - 1] = file.slice(i2 * ssz, (i2 + 1) * ssz);
        sectors[nsectors - 1] = file.slice(nsectors * ssz);
        return sectors;
      }
      function build_full_paths(FI, FP, Paths) {
        var i2 = 0, L = 0, R = 0, C = 0, j = 0, pl = Paths.length;
        var dad = [], q2 = [];
        for (; i2 < pl; ++i2) {
          dad[i2] = q2[i2] = i2;
          FP[i2] = Paths[i2];
        }
        for (; j < q2.length; ++j) {
          i2 = q2[j];
          L = FI[i2].L;
          R = FI[i2].R;
          C = FI[i2].C;
          if (dad[i2] === i2) {
            if (L !== -1 && dad[L] !== L) dad[i2] = dad[L];
            if (R !== -1 && dad[R] !== R) dad[i2] = dad[R];
          }
          if (C !== -1) dad[C] = i2;
          if (L !== -1 && i2 != dad[i2]) {
            dad[L] = dad[i2];
            if (q2.lastIndexOf(L) < j) q2.push(L);
          }
          if (R !== -1 && i2 != dad[i2]) {
            dad[R] = dad[i2];
            if (q2.lastIndexOf(R) < j) q2.push(R);
          }
        }
        for (i2 = 1; i2 < pl; ++i2) if (dad[i2] === i2) {
          if (R !== -1 && dad[R] !== R) dad[i2] = dad[R];
          else if (L !== -1 && dad[L] !== L) dad[i2] = dad[L];
        }
        for (i2 = 1; i2 < pl; ++i2) {
          if (FI[i2].type === 0) continue;
          j = i2;
          if (j != dad[j]) do {
            j = dad[j];
            FP[i2] = FP[j] + "/" + FP[i2];
          } while (j !== 0 && -1 !== dad[j] && j != dad[j]);
          dad[i2] = -1;
        }
        FP[0] += "/";
        for (i2 = 1; i2 < pl; ++i2) {
          if (FI[i2].type !== 2) FP[i2] += "/";
        }
      }
      function get_mfat_entry(entry, payload, mini) {
        var start = entry.start, size = entry.size;
        var o = [];
        var idx = start;
        while (mini && size > 0 && idx >= 0) {
          o.push(payload.slice(idx * MSSZ, idx * MSSZ + MSSZ));
          size -= MSSZ;
          idx = __readInt32LE(mini, idx * 4);
        }
        if (o.length === 0) return new_buf(0);
        return bconcat(o).slice(0, entry.size);
      }
      function sleuth_fat(idx, cnt, sectors, ssz, fat_addrs) {
        var q2 = ENDOFCHAIN;
        if (idx === ENDOFCHAIN) {
          if (cnt !== 0) throw new Error("DIFAT chain shorter than expected");
        } else if (idx !== -1) {
          var sector = sectors[idx], m = (ssz >>> 2) - 1;
          if (!sector) return;
          for (var i2 = 0; i2 < m; ++i2) {
            if ((q2 = __readInt32LE(sector, i2 * 4)) === ENDOFCHAIN) break;
            fat_addrs.push(q2);
          }
          if (cnt >= 1) sleuth_fat(__readInt32LE(sector, ssz - 4), cnt - 1, sectors, ssz, fat_addrs);
        }
      }
      function get_sector_list(sectors, start, fat_addrs, ssz, chkd) {
        var buf = [], buf_chain = [];
        if (!chkd) chkd = [];
        var modulus = ssz - 1, j = 0, jj = 0;
        for (j = start; j >= 0; ) {
          chkd[j] = true;
          buf[buf.length] = j;
          buf_chain.push(sectors[j]);
          var addr = fat_addrs[Math.floor(j * 4 / ssz)];
          jj = j * 4 & modulus;
          if (ssz < 4 + jj) throw new Error("FAT boundary crossed: " + j + " 4 " + ssz);
          if (!sectors[addr]) break;
          j = __readInt32LE(sectors[addr], jj);
        }
        return { nodes: buf, data: __toBuffer([buf_chain]) };
      }
      function make_sector_list(sectors, dir_start, fat_addrs, ssz) {
        var sl = sectors.length, sector_list = [];
        var chkd = [], buf = [], buf_chain = [];
        var modulus = ssz - 1, i2 = 0, j = 0, k = 0, jj = 0;
        for (i2 = 0; i2 < sl; ++i2) {
          buf = [];
          k = i2 + dir_start;
          if (k >= sl) k -= sl;
          if (chkd[k]) continue;
          buf_chain = [];
          var seen = [];
          for (j = k; j >= 0; ) {
            seen[j] = true;
            chkd[j] = true;
            buf[buf.length] = j;
            buf_chain.push(sectors[j]);
            var addr = fat_addrs[Math.floor(j * 4 / ssz)];
            jj = j * 4 & modulus;
            if (ssz < 4 + jj) throw new Error("FAT boundary crossed: " + j + " 4 " + ssz);
            if (!sectors[addr]) break;
            j = __readInt32LE(sectors[addr], jj);
            if (seen[j]) break;
          }
          sector_list[k] = { nodes: buf, data: __toBuffer([buf_chain]) };
        }
        return sector_list;
      }
      function read_directory(dir_start, sector_list, sectors, Paths, nmfs, files, FileIndex, mini) {
        var minifat_store = 0, pl = Paths.length ? 2 : 0;
        var sector = sector_list[dir_start].data;
        var i2 = 0, namelen = 0, name;
        for (; i2 < sector.length; i2 += 128) {
          var blob = sector.slice(i2, i2 + 128);
          prep_blob(blob, 64);
          namelen = blob.read_shift(2);
          name = __utf16le(blob, 0, namelen - pl);
          Paths.push(name);
          var o = {
            name,
            type: blob.read_shift(1),
            color: blob.read_shift(1),
            L: blob.read_shift(4, "i"),
            R: blob.read_shift(4, "i"),
            C: blob.read_shift(4, "i"),
            clsid: blob.read_shift(16),
            state: blob.read_shift(4, "i"),
            start: 0,
            size: 0
          };
          var ctime = blob.read_shift(2) + blob.read_shift(2) + blob.read_shift(2) + blob.read_shift(2);
          if (ctime !== 0) o.ct = read_date(blob, blob.l - 8);
          var mtime = blob.read_shift(2) + blob.read_shift(2) + blob.read_shift(2) + blob.read_shift(2);
          if (mtime !== 0) o.mt = read_date(blob, blob.l - 8);
          o.start = blob.read_shift(4, "i");
          o.size = blob.read_shift(4, "i");
          if (o.size < 0 && o.start < 0) {
            o.size = o.type = 0;
            o.start = ENDOFCHAIN;
            o.name = "";
          }
          if (o.type === 5) {
            minifat_store = o.start;
            if (nmfs > 0 && minifat_store !== ENDOFCHAIN) sector_list[minifat_store].name = "!StreamData";
          } else if (o.size >= 4096) {
            o.storage = "fat";
            if (sector_list[o.start] === void 0) sector_list[o.start] = get_sector_list(sectors, o.start, sector_list.fat_addrs, sector_list.ssz);
            sector_list[o.start].name = o.name;
            o.content = sector_list[o.start].data.slice(0, o.size);
          } else {
            o.storage = "minifat";
            if (o.size < 0) o.size = 0;
            else if (minifat_store !== ENDOFCHAIN && o.start !== ENDOFCHAIN && sector_list[minifat_store]) {
              o.content = get_mfat_entry(o, sector_list[minifat_store].data, (sector_list[mini] || {}).data);
            }
          }
          if (o.content) prep_blob(o.content, 0);
          files[name] = o;
          FileIndex.push(o);
        }
      }
      function read_date(blob, offset) {
        return new Date((__readUInt32LE(blob, offset + 4) / 1e7 * Math.pow(2, 32) + __readUInt32LE(blob, offset) / 1e7 - 11644473600) * 1e3);
      }
      function read_file(filename2, options) {
        get_fs();
        return parse(fs.readFileSync(filename2), options);
      }
      function read(blob, options) {
        var type = options && options.type;
        if (!type) {
          if (has_buf && Buffer.isBuffer(blob)) type = "buffer";
        }
        switch (type || "base64") {
          case "file":
            return read_file(blob, options);
          case "base64":
            return parse(s2a(Base64_decode(blob)), options);
          case "binary":
            return parse(s2a(blob), options);
        }
        return parse(blob, options);
      }
      function init_cfb(cfb, opts) {
        var o = opts || {}, root = o.root || "Root Entry";
        if (!cfb.FullPaths) cfb.FullPaths = [];
        if (!cfb.FileIndex) cfb.FileIndex = [];
        if (cfb.FullPaths.length !== cfb.FileIndex.length) throw new Error("inconsistent CFB structure");
        if (cfb.FullPaths.length === 0) {
          cfb.FullPaths[0] = root + "/";
          cfb.FileIndex[0] = { name: root, type: 5 };
        }
        if (o.CLSID) cfb.FileIndex[0].clsid = o.CLSID;
        seed_cfb(cfb);
      }
      function seed_cfb(cfb) {
        var nm = "Sh33tJ5";
        if (CFB5.find(cfb, "/" + nm)) return;
        var p = new_buf(4);
        p[0] = 55;
        p[1] = p[3] = 50;
        p[2] = 54;
        cfb.FileIndex.push({ name: nm, type: 2, content: p, size: 4, L: 69, R: 69, C: 69 });
        cfb.FullPaths.push(cfb.FullPaths[0] + nm);
        rebuild_cfb(cfb);
      }
      function rebuild_cfb(cfb, f) {
        init_cfb(cfb);
        var gc = false, s = false;
        for (var i2 = cfb.FullPaths.length - 1; i2 >= 0; --i2) {
          var _file = cfb.FileIndex[i2];
          switch (_file.type) {
            case 0:
              if (s) gc = true;
              else {
                cfb.FileIndex.pop();
                cfb.FullPaths.pop();
              }
              break;
            case 1:
            case 2:
            case 5:
              s = true;
              if (isNaN(_file.R * _file.L * _file.C)) gc = true;
              if (_file.R > -1 && _file.L > -1 && _file.R == _file.L) gc = true;
              break;
            default:
              gc = true;
              break;
          }
        }
        if (!gc && !f) return;
        var now = new Date(1987, 1, 19), j = 0;
        var fullPaths = Object.create ? /* @__PURE__ */ Object.create(null) : {};
        var data = [];
        for (i2 = 0; i2 < cfb.FullPaths.length; ++i2) {
          fullPaths[cfb.FullPaths[i2]] = true;
          if (cfb.FileIndex[i2].type === 0) continue;
          data.push([cfb.FullPaths[i2], cfb.FileIndex[i2]]);
        }
        for (i2 = 0; i2 < data.length; ++i2) {
          var dad = dirname2(data[i2][0]);
          s = fullPaths[dad];
          while (!s) {
            while (dirname2(dad) && !fullPaths[dirname2(dad)]) dad = dirname2(dad);
            data.push([dad, {
              name: filename(dad).replace("/", ""),
              type: 1,
              clsid: HEADER_CLSID,
              ct: now,
              mt: now,
              content: null
            }]);
            fullPaths[dad] = true;
            dad = dirname2(data[i2][0]);
            s = fullPaths[dad];
          }
        }
        data.sort(function(x, y) {
          return namecmp(x[0], y[0]);
        });
        cfb.FullPaths = [];
        cfb.FileIndex = [];
        for (i2 = 0; i2 < data.length; ++i2) {
          cfb.FullPaths[i2] = data[i2][0];
          cfb.FileIndex[i2] = data[i2][1];
        }
        for (i2 = 0; i2 < data.length; ++i2) {
          var elt = cfb.FileIndex[i2];
          var nm = cfb.FullPaths[i2];
          elt.name = filename(nm).replace("/", "");
          elt.L = elt.R = elt.C = -(elt.color = 1);
          elt.size = elt.content ? elt.content.length : 0;
          elt.start = 0;
          elt.clsid = elt.clsid || HEADER_CLSID;
          if (i2 === 0) {
            elt.C = data.length > 1 ? 1 : -1;
            elt.size = 0;
            elt.type = 5;
          } else if (nm.slice(-1) == "/") {
            for (j = i2 + 1; j < data.length; ++j) if (dirname2(cfb.FullPaths[j]) == nm) break;
            elt.C = j >= data.length ? -1 : j;
            for (j = i2 + 1; j < data.length; ++j) if (dirname2(cfb.FullPaths[j]) == dirname2(nm)) break;
            elt.R = j >= data.length ? -1 : j;
            elt.type = 1;
          } else {
            if (dirname2(cfb.FullPaths[i2 + 1] || "") == dirname2(nm)) elt.R = i2 + 1;
            elt.type = 2;
          }
        }
      }
      function _write(cfb, options) {
        var _opts = options || {};
        if (_opts.fileType == "mad") return write_mad(cfb, _opts);
        rebuild_cfb(cfb);
        switch (_opts.fileType) {
          case "zip":
            return write_zip(cfb, _opts);
        }
        var L = (function(cfb2) {
          var mini_size = 0, fat_size = 0;
          for (var i3 = 0; i3 < cfb2.FileIndex.length; ++i3) {
            var file2 = cfb2.FileIndex[i3];
            if (!file2.content) continue;
            var flen2 = file2.content.length;
            if (flen2 > 0) {
              if (flen2 < 4096) mini_size += flen2 + 63 >> 6;
              else fat_size += flen2 + 511 >> 9;
            }
          }
          var dir_cnt = cfb2.FullPaths.length + 3 >> 2;
          var mini_cnt = mini_size + 7 >> 3;
          var mfat_cnt = mini_size + 127 >> 7;
          var fat_base = mini_cnt + fat_size + dir_cnt + mfat_cnt;
          var fat_cnt = fat_base + 127 >> 7;
          var difat_cnt = fat_cnt <= 109 ? 0 : Math.ceil((fat_cnt - 109) / 127);
          while (fat_base + fat_cnt + difat_cnt + 127 >> 7 > fat_cnt) difat_cnt = ++fat_cnt <= 109 ? 0 : Math.ceil((fat_cnt - 109) / 127);
          var L2 = [1, difat_cnt, fat_cnt, mfat_cnt, dir_cnt, fat_size, mini_size, 0];
          cfb2.FileIndex[0].size = mini_size << 6;
          L2[7] = (cfb2.FileIndex[0].start = L2[0] + L2[1] + L2[2] + L2[3] + L2[4] + L2[5]) + (L2[6] + 7 >> 3);
          return L2;
        })(cfb);
        var o = new_buf(L[7] << 9);
        var i2 = 0, T = 0;
        {
          for (i2 = 0; i2 < 8; ++i2) o.write_shift(1, HEADER_SIG[i2]);
          for (i2 = 0; i2 < 8; ++i2) o.write_shift(2, 0);
          o.write_shift(2, 62);
          o.write_shift(2, 3);
          o.write_shift(2, 65534);
          o.write_shift(2, 9);
          o.write_shift(2, 6);
          for (i2 = 0; i2 < 3; ++i2) o.write_shift(2, 0);
          o.write_shift(4, 0);
          o.write_shift(4, L[2]);
          o.write_shift(4, L[0] + L[1] + L[2] + L[3] - 1);
          o.write_shift(4, 0);
          o.write_shift(4, 1 << 12);
          o.write_shift(4, L[3] ? L[0] + L[1] + L[2] - 1 : ENDOFCHAIN);
          o.write_shift(4, L[3]);
          o.write_shift(-4, L[1] ? L[0] - 1 : ENDOFCHAIN);
          o.write_shift(4, L[1]);
          for (i2 = 0; i2 < 109; ++i2) o.write_shift(-4, i2 < L[2] ? L[1] + i2 : -1);
        }
        if (L[1]) {
          for (T = 0; T < L[1]; ++T) {
            for (; i2 < 236 + T * 127; ++i2) o.write_shift(-4, i2 < L[2] ? L[1] + i2 : -1);
            o.write_shift(-4, T === L[1] - 1 ? ENDOFCHAIN : T + 1);
          }
        }
        var chainit = function(w) {
          for (T += w; i2 < T - 1; ++i2) o.write_shift(-4, i2 + 1);
          if (w) {
            ++i2;
            o.write_shift(-4, ENDOFCHAIN);
          }
        };
        T = i2 = 0;
        for (T += L[1]; i2 < T; ++i2) o.write_shift(-4, consts.DIFSECT);
        for (T += L[2]; i2 < T; ++i2) o.write_shift(-4, consts.FATSECT);
        chainit(L[3]);
        chainit(L[4]);
        var j = 0, flen = 0;
        var file = cfb.FileIndex[0];
        for (; j < cfb.FileIndex.length; ++j) {
          file = cfb.FileIndex[j];
          if (!file.content) continue;
          flen = file.content.length;
          if (flen < 4096) continue;
          file.start = T;
          chainit(flen + 511 >> 9);
        }
        chainit(L[6] + 7 >> 3);
        while (o.l & 511) o.write_shift(-4, consts.ENDOFCHAIN);
        T = i2 = 0;
        for (j = 0; j < cfb.FileIndex.length; ++j) {
          file = cfb.FileIndex[j];
          if (!file.content) continue;
          flen = file.content.length;
          if (!flen || flen >= 4096) continue;
          file.start = T;
          chainit(flen + 63 >> 6);
        }
        while (o.l & 511) o.write_shift(-4, consts.ENDOFCHAIN);
        for (i2 = 0; i2 < L[4] << 2; ++i2) {
          var nm = cfb.FullPaths[i2];
          if (!nm || nm.length === 0) {
            for (j = 0; j < 17; ++j) o.write_shift(4, 0);
            for (j = 0; j < 3; ++j) o.write_shift(4, -1);
            for (j = 0; j < 12; ++j) o.write_shift(4, 0);
            continue;
          }
          file = cfb.FileIndex[i2];
          if (i2 === 0) file.start = file.size ? file.start - 1 : ENDOFCHAIN;
          var _nm = i2 === 0 && _opts.root || file.name;
          if (_nm.length > 32) {
            console.error("Name " + _nm + " will be truncated to " + _nm.slice(0, 32));
            _nm = _nm.slice(0, 32);
          }
          flen = 2 * (_nm.length + 1);
          o.write_shift(64, _nm, "utf16le");
          o.write_shift(2, flen);
          o.write_shift(1, file.type);
          o.write_shift(1, file.color);
          o.write_shift(-4, file.L);
          o.write_shift(-4, file.R);
          o.write_shift(-4, file.C);
          if (!file.clsid) for (j = 0; j < 4; ++j) o.write_shift(4, 0);
          else o.write_shift(16, file.clsid, "hex");
          o.write_shift(4, file.state || 0);
          o.write_shift(4, 0);
          o.write_shift(4, 0);
          o.write_shift(4, 0);
          o.write_shift(4, 0);
          o.write_shift(4, file.start);
          o.write_shift(4, file.size);
          o.write_shift(4, 0);
        }
        for (i2 = 1; i2 < cfb.FileIndex.length; ++i2) {
          file = cfb.FileIndex[i2];
          if (file.size >= 4096) {
            o.l = file.start + 1 << 9;
            if (has_buf && Buffer.isBuffer(file.content)) {
              file.content.copy(o, o.l, 0, file.size);
              o.l += file.size + 511 & -512;
            } else {
              for (j = 0; j < file.size; ++j) o.write_shift(1, file.content[j]);
              for (; j & 511; ++j) o.write_shift(1, 0);
            }
          }
        }
        for (i2 = 1; i2 < cfb.FileIndex.length; ++i2) {
          file = cfb.FileIndex[i2];
          if (file.size > 0 && file.size < 4096) {
            if (has_buf && Buffer.isBuffer(file.content)) {
              file.content.copy(o, o.l, 0, file.size);
              o.l += file.size + 63 & -64;
            } else {
              for (j = 0; j < file.size; ++j) o.write_shift(1, file.content[j]);
              for (; j & 63; ++j) o.write_shift(1, 0);
            }
          }
        }
        if (has_buf) {
          o.l = o.length;
        } else {
          while (o.l < o.length) o.write_shift(1, 0);
        }
        return o;
      }
      function find(cfb, path) {
        var UCFullPaths = cfb.FullPaths.map(function(x) {
          return x.toUpperCase();
        });
        var UCPaths = UCFullPaths.map(function(x) {
          var y = x.split("/");
          return y[y.length - (x.slice(-1) == "/" ? 2 : 1)];
        });
        var k = false;
        if (path.charCodeAt(0) === 47) {
          k = true;
          path = UCFullPaths[0].slice(0, -1) + path;
        } else k = path.indexOf("/") !== -1;
        var UCPath = path.toUpperCase();
        var w = k === true ? UCFullPaths.indexOf(UCPath) : UCPaths.indexOf(UCPath);
        if (w !== -1) return cfb.FileIndex[w];
        var m = !UCPath.match(chr1);
        UCPath = UCPath.replace(chr0, "");
        if (m) UCPath = UCPath.replace(chr1, "!");
        for (w = 0; w < UCFullPaths.length; ++w) {
          if ((m ? UCFullPaths[w].replace(chr1, "!") : UCFullPaths[w]).replace(chr0, "") == UCPath) return cfb.FileIndex[w];
          if ((m ? UCPaths[w].replace(chr1, "!") : UCPaths[w]).replace(chr0, "") == UCPath) return cfb.FileIndex[w];
        }
        return null;
      }
      var MSSZ = 64;
      var ENDOFCHAIN = -2;
      var HEADER_SIGNATURE = "d0cf11e0a1b11ae1";
      var HEADER_SIG = [208, 207, 17, 224, 161, 177, 26, 225];
      var HEADER_CLSID = "00000000000000000000000000000000";
      var consts = {
        /* 2.1 Compund File Sector Numbers and Types */
        MAXREGSECT: -6,
        DIFSECT: -4,
        FATSECT: -3,
        ENDOFCHAIN,
        FREESECT: -1,
        /* 2.2 Compound File Header */
        HEADER_SIGNATURE,
        HEADER_MINOR_VERSION: "3e00",
        MAXREGSID: -6,
        NOSTREAM: -1,
        HEADER_CLSID,
        /* 2.6.1 Compound File Directory Entry */
        EntryTypes: ["unknown", "storage", "stream", "lockbytes", "property", "root"]
      };
      function write_file(cfb, filename2, options) {
        get_fs();
        var o = _write(cfb, options);
        fs.writeFileSync(filename2, o);
      }
      function a2s(o) {
        var out = new Array(o.length);
        for (var i2 = 0; i2 < o.length; ++i2) out[i2] = String.fromCharCode(o[i2]);
        return out.join("");
      }
      function write(cfb, options) {
        var o = _write(cfb, options);
        switch (options && options.type || "buffer") {
          case "file":
            get_fs();
            fs.writeFileSync(options.filename, o);
            return o;
          case "binary":
            return typeof o == "string" ? o : a2s(o);
          case "base64":
            return Base64_encode(typeof o == "string" ? o : a2s(o));
          case "buffer":
            if (has_buf) return Buffer.isBuffer(o) ? o : Buffer_from(o);
          /* falls through */
          case "array":
            return typeof o == "string" ? s2a(o) : o;
        }
        return o;
      }
      var _zlib;
      function use_zlib(zlib) {
        try {
          var InflateRaw = zlib.InflateRaw;
          var InflRaw = new InflateRaw();
          InflRaw._processChunk(new Uint8Array([3, 0]), InflRaw._finishFlushFlag);
          if (InflRaw.bytesRead) _zlib = zlib;
          else throw new Error("zlib does not expose bytesRead");
        } catch (e) {
          console.error("cannot use native zlib: " + (e.message || e));
        }
      }
      function _inflateRawSync(payload, usz) {
        if (!_zlib) return _inflate(payload, usz);
        var InflateRaw = _zlib.InflateRaw;
        var InflRaw = new InflateRaw();
        var out = InflRaw._processChunk(payload.slice(payload.l), InflRaw._finishFlushFlag);
        payload.l += InflRaw.bytesRead;
        return out;
      }
      function _deflateRawSync(payload) {
        return _zlib ? _zlib.deflateRawSync(payload) : _deflate(payload);
      }
      var CLEN_ORDER = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
      var LEN_LN = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258];
      var DST_LN = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
      function bit_swap_8(n) {
        var t = (n << 1 | n << 11) & 139536 | (n << 5 | n << 15) & 558144;
        return (t >> 16 | t >> 8 | t) & 255;
      }
      var use_typed_arrays = typeof Uint8Array !== "undefined";
      var bitswap8 = use_typed_arrays ? new Uint8Array(1 << 8) : [];
      for (var q = 0; q < 1 << 8; ++q) bitswap8[q] = bit_swap_8(q);
      function bit_swap_n(n, b) {
        var rev = bitswap8[n & 255];
        if (b <= 8) return rev >>> 8 - b;
        rev = rev << 8 | bitswap8[n >> 8 & 255];
        if (b <= 16) return rev >>> 16 - b;
        rev = rev << 8 | bitswap8[n >> 16 & 255];
        return rev >>> 24 - b;
      }
      function read_bits_2(buf, bl) {
        var w = bl & 7, h = bl >>> 3;
        return (buf[h] | (w <= 6 ? 0 : buf[h + 1] << 8)) >>> w & 3;
      }
      function read_bits_3(buf, bl) {
        var w = bl & 7, h = bl >>> 3;
        return (buf[h] | (w <= 5 ? 0 : buf[h + 1] << 8)) >>> w & 7;
      }
      function read_bits_4(buf, bl) {
        var w = bl & 7, h = bl >>> 3;
        return (buf[h] | (w <= 4 ? 0 : buf[h + 1] << 8)) >>> w & 15;
      }
      function read_bits_5(buf, bl) {
        var w = bl & 7, h = bl >>> 3;
        return (buf[h] | (w <= 3 ? 0 : buf[h + 1] << 8)) >>> w & 31;
      }
      function read_bits_7(buf, bl) {
        var w = bl & 7, h = bl >>> 3;
        return (buf[h] | (w <= 1 ? 0 : buf[h + 1] << 8)) >>> w & 127;
      }
      function read_bits_n(buf, bl, n) {
        var w = bl & 7, h = bl >>> 3, f = (1 << n) - 1;
        var v = buf[h] >>> w;
        if (n < 8 - w) return v & f;
        v |= buf[h + 1] << 8 - w;
        if (n < 16 - w) return v & f;
        v |= buf[h + 2] << 16 - w;
        if (n < 24 - w) return v & f;
        v |= buf[h + 3] << 24 - w;
        return v & f;
      }
      function write_bits_3(buf, bl, v) {
        var w = bl & 7, h = bl >>> 3;
        if (w <= 5) buf[h] |= (v & 7) << w;
        else {
          buf[h] |= v << w & 255;
          buf[h + 1] = (v & 7) >> 8 - w;
        }
        return bl + 3;
      }
      function write_bits_1(buf, bl, v) {
        var w = bl & 7, h = bl >>> 3;
        v = (v & 1) << w;
        buf[h] |= v;
        return bl + 1;
      }
      function write_bits_8(buf, bl, v) {
        var w = bl & 7, h = bl >>> 3;
        v <<= w;
        buf[h] |= v & 255;
        v >>>= 8;
        buf[h + 1] = v;
        return bl + 8;
      }
      function write_bits_16(buf, bl, v) {
        var w = bl & 7, h = bl >>> 3;
        v <<= w;
        buf[h] |= v & 255;
        v >>>= 8;
        buf[h + 1] = v & 255;
        buf[h + 2] = v >>> 8;
        return bl + 16;
      }
      function realloc(b, sz) {
        var L = b.length, M = 2 * L > sz ? 2 * L : sz + 5, i2 = 0;
        if (L >= sz) return b;
        if (has_buf) {
          var o = new_unsafe_buf(M);
          if (b.copy) b.copy(o);
          else for (; i2 < b.length; ++i2) o[i2] = b[i2];
          return o;
        } else if (use_typed_arrays) {
          var a = new Uint8Array(M);
          if (a.set) a.set(b);
          else for (; i2 < L; ++i2) a[i2] = b[i2];
          return a;
        }
        b.length = M;
        return b;
      }
      function zero_fill_array(n) {
        var o = new Array(n);
        for (var i2 = 0; i2 < n; ++i2) o[i2] = 0;
        return o;
      }
      function build_tree(clens, cmap, MAX) {
        var maxlen = 1, w = 0, i2 = 0, j = 0, ccode = 0, L = clens.length;
        var bl_count = use_typed_arrays ? new Uint16Array(32) : zero_fill_array(32);
        for (i2 = 0; i2 < 32; ++i2) bl_count[i2] = 0;
        for (i2 = L; i2 < MAX; ++i2) clens[i2] = 0;
        L = clens.length;
        var ctree = use_typed_arrays ? new Uint16Array(L) : zero_fill_array(L);
        for (i2 = 0; i2 < L; ++i2) {
          bl_count[w = clens[i2]]++;
          if (maxlen < w) maxlen = w;
          ctree[i2] = 0;
        }
        bl_count[0] = 0;
        for (i2 = 1; i2 <= maxlen; ++i2) bl_count[i2 + 16] = ccode = ccode + bl_count[i2 - 1] << 1;
        for (i2 = 0; i2 < L; ++i2) {
          ccode = clens[i2];
          if (ccode != 0) ctree[i2] = bl_count[ccode + 16]++;
        }
        var cleni = 0;
        for (i2 = 0; i2 < L; ++i2) {
          cleni = clens[i2];
          if (cleni != 0) {
            ccode = bit_swap_n(ctree[i2], maxlen) >> maxlen - cleni;
            for (j = (1 << maxlen + 4 - cleni) - 1; j >= 0; --j)
              cmap[ccode | j << cleni] = cleni & 15 | i2 << 4;
          }
        }
        return maxlen;
      }
      var fix_lmap = use_typed_arrays ? new Uint16Array(512) : zero_fill_array(512);
      var fix_dmap = use_typed_arrays ? new Uint16Array(32) : zero_fill_array(32);
      if (!use_typed_arrays) {
        for (var i = 0; i < 512; ++i) fix_lmap[i] = 0;
        for (i = 0; i < 32; ++i) fix_dmap[i] = 0;
      }
      (function() {
        var dlens = [];
        var i2 = 0;
        for (; i2 < 32; i2++) dlens.push(5);
        build_tree(dlens, fix_dmap, 32);
        var clens = [];
        i2 = 0;
        for (; i2 <= 143; i2++) clens.push(8);
        for (; i2 <= 255; i2++) clens.push(9);
        for (; i2 <= 279; i2++) clens.push(7);
        for (; i2 <= 287; i2++) clens.push(8);
        build_tree(clens, fix_lmap, 288);
      })();
      var _deflateRaw = (function _deflateRawIIFE() {
        var DST_LN_RE = use_typed_arrays ? new Uint8Array(32768) : [];
        var j = 0, k = 0;
        for (; j < DST_LN.length - 1; ++j) {
          for (; k < DST_LN[j + 1]; ++k) DST_LN_RE[k] = j;
        }
        for (; k < 32768; ++k) DST_LN_RE[k] = 29;
        var LEN_LN_RE = use_typed_arrays ? new Uint8Array(259) : [];
        for (j = 0, k = 0; j < LEN_LN.length - 1; ++j) {
          for (; k < LEN_LN[j + 1]; ++k) LEN_LN_RE[k] = j;
        }
        function write_stored(data, out) {
          var boff = 0;
          while (boff < data.length) {
            var L = Math.min(65535, data.length - boff);
            var h = boff + L == data.length;
            out.write_shift(1, +h);
            out.write_shift(2, L);
            out.write_shift(2, ~L & 65535);
            while (L-- > 0) out[out.l++] = data[boff++];
          }
          return out.l;
        }
        function write_huff_fixed(data, out) {
          var bl = 0;
          var boff = 0;
          var addrs = use_typed_arrays ? new Uint16Array(32768) : [];
          while (boff < data.length) {
            var L = (
              /* data.length - boff; */
              Math.min(65535, data.length - boff)
            );
            if (L < 10) {
              bl = write_bits_3(out, bl, +!!(boff + L == data.length));
              if (bl & 7) bl += 8 - (bl & 7);
              out.l = bl / 8 | 0;
              out.write_shift(2, L);
              out.write_shift(2, ~L & 65535);
              while (L-- > 0) out[out.l++] = data[boff++];
              bl = out.l * 8;
              continue;
            }
            bl = write_bits_3(out, bl, +!!(boff + L == data.length) + 2);
            var hash = 0;
            while (L-- > 0) {
              var d = data[boff];
              hash = (hash << 5 ^ d) & 32767;
              var match = -1, mlen = 0;
              if (match = addrs[hash]) {
                match |= boff & ~32767;
                if (match > boff) match -= 32768;
                if (match < boff) while (data[match + mlen] == data[boff + mlen] && mlen < 250) ++mlen;
              }
              if (mlen > 2) {
                d = LEN_LN_RE[mlen];
                if (d <= 22) bl = write_bits_8(out, bl, bitswap8[d + 1] >> 1) - 1;
                else {
                  write_bits_8(out, bl, 3);
                  bl += 5;
                  write_bits_8(out, bl, bitswap8[d - 23] >> 5);
                  bl += 3;
                }
                var len_eb = d < 8 ? 0 : d - 4 >> 2;
                if (len_eb > 0) {
                  write_bits_16(out, bl, mlen - LEN_LN[d]);
                  bl += len_eb;
                }
                d = DST_LN_RE[boff - match];
                bl = write_bits_8(out, bl, bitswap8[d] >> 3);
                bl -= 3;
                var dst_eb = d < 4 ? 0 : d - 2 >> 1;
                if (dst_eb > 0) {
                  write_bits_16(out, bl, boff - match - DST_LN[d]);
                  bl += dst_eb;
                }
                for (var q2 = 0; q2 < mlen; ++q2) {
                  addrs[hash] = boff & 32767;
                  hash = (hash << 5 ^ data[boff]) & 32767;
                  ++boff;
                }
                L -= mlen - 1;
              } else {
                if (d <= 143) d = d + 48;
                else bl = write_bits_1(out, bl, 1);
                bl = write_bits_8(out, bl, bitswap8[d]);
                addrs[hash] = boff & 32767;
                ++boff;
              }
            }
            bl = write_bits_8(out, bl, 0) - 1;
          }
          out.l = (bl + 7) / 8 | 0;
          return out.l;
        }
        return function _deflateRaw2(data, out) {
          if (data.length < 8) return write_stored(data, out);
          return write_huff_fixed(data, out);
        };
      })();
      function _deflate(data) {
        var buf = new_buf(50 + Math.floor(data.length * 1.1));
        var off = _deflateRaw(data, buf);
        return buf.slice(0, off);
      }
      var dyn_lmap = use_typed_arrays ? new Uint16Array(32768) : zero_fill_array(32768);
      var dyn_dmap = use_typed_arrays ? new Uint16Array(32768) : zero_fill_array(32768);
      var dyn_cmap = use_typed_arrays ? new Uint16Array(128) : zero_fill_array(128);
      var dyn_len_1 = 1, dyn_len_2 = 1;
      function dyn(data, boff) {
        var _HLIT = read_bits_5(data, boff) + 257;
        boff += 5;
        var _HDIST = read_bits_5(data, boff) + 1;
        boff += 5;
        var _HCLEN = read_bits_4(data, boff) + 4;
        boff += 4;
        var w = 0;
        var clens = use_typed_arrays ? new Uint8Array(19) : zero_fill_array(19);
        var ctree = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
        var maxlen = 1;
        var bl_count = use_typed_arrays ? new Uint8Array(8) : zero_fill_array(8);
        var next_code = use_typed_arrays ? new Uint8Array(8) : zero_fill_array(8);
        var L = clens.length;
        for (var i2 = 0; i2 < _HCLEN; ++i2) {
          clens[CLEN_ORDER[i2]] = w = read_bits_3(data, boff);
          if (maxlen < w) maxlen = w;
          bl_count[w]++;
          boff += 3;
        }
        var ccode = 0;
        bl_count[0] = 0;
        for (i2 = 1; i2 <= maxlen; ++i2) next_code[i2] = ccode = ccode + bl_count[i2 - 1] << 1;
        for (i2 = 0; i2 < L; ++i2) if ((ccode = clens[i2]) != 0) ctree[i2] = next_code[ccode]++;
        var cleni = 0;
        for (i2 = 0; i2 < L; ++i2) {
          cleni = clens[i2];
          if (cleni != 0) {
            ccode = bitswap8[ctree[i2]] >> 8 - cleni;
            for (var j = (1 << 7 - cleni) - 1; j >= 0; --j) dyn_cmap[ccode | j << cleni] = cleni & 7 | i2 << 3;
          }
        }
        var hcodes = [];
        maxlen = 1;
        for (; hcodes.length < _HLIT + _HDIST; ) {
          ccode = dyn_cmap[read_bits_7(data, boff)];
          boff += ccode & 7;
          switch (ccode >>>= 3) {
            case 16:
              w = 3 + read_bits_2(data, boff);
              boff += 2;
              ccode = hcodes[hcodes.length - 1];
              while (w-- > 0) hcodes.push(ccode);
              break;
            case 17:
              w = 3 + read_bits_3(data, boff);
              boff += 3;
              while (w-- > 0) hcodes.push(0);
              break;
            case 18:
              w = 11 + read_bits_7(data, boff);
              boff += 7;
              while (w-- > 0) hcodes.push(0);
              break;
            default:
              hcodes.push(ccode);
              if (maxlen < ccode) maxlen = ccode;
              break;
          }
        }
        var h1 = hcodes.slice(0, _HLIT), h2 = hcodes.slice(_HLIT);
        for (i2 = _HLIT; i2 < 286; ++i2) h1[i2] = 0;
        for (i2 = _HDIST; i2 < 30; ++i2) h2[i2] = 0;
        dyn_len_1 = build_tree(h1, dyn_lmap, 286);
        dyn_len_2 = build_tree(h2, dyn_dmap, 30);
        return boff;
      }
      function inflate(data, usz) {
        if (data[0] == 3 && !(data[1] & 3)) {
          return [new_raw_buf(usz), 2];
        }
        var boff = 0;
        var header = 0;
        var outbuf = new_unsafe_buf(usz ? usz : 1 << 18);
        var woff = 0;
        var OL = outbuf.length >>> 0;
        var max_len_1 = 0, max_len_2 = 0;
        while ((header & 1) == 0) {
          header = read_bits_3(data, boff);
          boff += 3;
          if (header >>> 1 == 0) {
            if (boff & 7) boff += 8 - (boff & 7);
            var sz = data[boff >>> 3] | data[(boff >>> 3) + 1] << 8;
            boff += 32;
            if (sz > 0) {
              if (!usz && OL < woff + sz) {
                outbuf = realloc(outbuf, woff + sz);
                OL = outbuf.length;
              }
              while (sz-- > 0) {
                outbuf[woff++] = data[boff >>> 3];
                boff += 8;
              }
            }
            continue;
          } else if (header >> 1 == 1) {
            max_len_1 = 9;
            max_len_2 = 5;
          } else {
            boff = dyn(data, boff);
            max_len_1 = dyn_len_1;
            max_len_2 = dyn_len_2;
          }
          for (; ; ) {
            if (!usz && OL < woff + 32767) {
              outbuf = realloc(outbuf, woff + 32767);
              OL = outbuf.length;
            }
            var bits = read_bits_n(data, boff, max_len_1);
            var code = header >>> 1 == 1 ? fix_lmap[bits] : dyn_lmap[bits];
            boff += code & 15;
            code >>>= 4;
            if ((code >>> 8 & 255) === 0) outbuf[woff++] = code;
            else if (code == 256) break;
            else {
              code -= 257;
              var len_eb = code < 8 ? 0 : code - 4 >> 2;
              if (len_eb > 5) len_eb = 0;
              var tgt = woff + LEN_LN[code];
              if (len_eb > 0) {
                tgt += read_bits_n(data, boff, len_eb);
                boff += len_eb;
              }
              bits = read_bits_n(data, boff, max_len_2);
              code = header >>> 1 == 1 ? fix_dmap[bits] : dyn_dmap[bits];
              boff += code & 15;
              code >>>= 4;
              var dst_eb = code < 4 ? 0 : code - 2 >> 1;
              var dst = DST_LN[code];
              if (dst_eb > 0) {
                dst += read_bits_n(data, boff, dst_eb);
                boff += dst_eb;
              }
              if (!usz && OL < tgt) {
                outbuf = realloc(outbuf, tgt + 100);
                OL = outbuf.length;
              }
              while (woff < tgt) {
                outbuf[woff] = outbuf[woff - dst];
                ++woff;
              }
            }
          }
        }
        if (usz) return [outbuf, boff + 7 >>> 3];
        return [outbuf.slice(0, woff), boff + 7 >>> 3];
      }
      function _inflate(payload, usz) {
        var data = payload.slice(payload.l || 0);
        var out = inflate(data, usz);
        payload.l += out[1];
        return out[0];
      }
      function warn_or_throw(wrn, msg) {
        if (wrn) {
          if (typeof console !== "undefined") console.error(msg);
        } else throw new Error(msg);
      }
      function parse_zip(file, options) {
        var blob = file;
        prep_blob(blob, 0);
        var FileIndex = [], FullPaths = [];
        var o = {
          FileIndex,
          FullPaths
        };
        init_cfb(o, { root: options.root });
        var i2 = blob.length - 4;
        while ((blob[i2] != 80 || blob[i2 + 1] != 75 || blob[i2 + 2] != 5 || blob[i2 + 3] != 6) && i2 >= 0) --i2;
        blob.l = i2 + 4;
        blob.l += 4;
        var fcnt = blob.read_shift(2);
        blob.l += 6;
        var start_cd = blob.read_shift(4);
        blob.l = start_cd;
        for (i2 = 0; i2 < fcnt; ++i2) {
          blob.l += 20;
          var csz = blob.read_shift(4);
          var usz = blob.read_shift(4);
          var namelen = blob.read_shift(2);
          var efsz = blob.read_shift(2);
          var fcsz = blob.read_shift(2);
          blob.l += 8;
          var offset = blob.read_shift(4);
          var EF = parse_extra_field(blob.slice(blob.l + namelen, blob.l + namelen + efsz));
          blob.l += namelen + efsz + fcsz;
          var L = blob.l;
          blob.l = offset + 4;
          parse_local_file(blob, csz, usz, o, EF);
          blob.l = L;
        }
        return o;
      }
      function parse_local_file(blob, csz, usz, o, EF) {
        blob.l += 2;
        var flags = blob.read_shift(2);
        var meth = blob.read_shift(2);
        var date = parse_dos_date(blob);
        if (flags & 8257) throw new Error("Unsupported ZIP encryption");
        var crc32 = blob.read_shift(4);
        var _csz = blob.read_shift(4);
        var _usz = blob.read_shift(4);
        var namelen = blob.read_shift(2);
        var efsz = blob.read_shift(2);
        var name = "";
        for (var i2 = 0; i2 < namelen; ++i2) name += String.fromCharCode(blob[blob.l++]);
        if (efsz) {
          var ef = parse_extra_field(blob.slice(blob.l, blob.l + efsz));
          if ((ef[21589] || {}).mt) date = ef[21589].mt;
          if (((EF || {})[21589] || {}).mt) date = EF[21589].mt;
        }
        blob.l += efsz;
        var data = blob.slice(blob.l, blob.l + _csz);
        switch (meth) {
          case 8:
            data = _inflateRawSync(blob, _usz);
            break;
          case 0:
            break;
          // TODO: scan for magic number
          default:
            throw new Error("Unsupported ZIP Compression method " + meth);
        }
        var wrn = false;
        if (flags & 8) {
          crc32 = blob.read_shift(4);
          if (crc32 == 134695760) {
            crc32 = blob.read_shift(4);
            wrn = true;
          }
          _csz = blob.read_shift(4);
          _usz = blob.read_shift(4);
        }
        if (_csz != csz) warn_or_throw(wrn, "Bad compressed size: " + csz + " != " + _csz);
        if (_usz != usz) warn_or_throw(wrn, "Bad uncompressed size: " + usz + " != " + _usz);
        var _crc32 = CRC32.buf(data, 0);
        if (crc32 >> 0 != _crc32 >> 0) warn_or_throw(wrn, "Bad CRC32 checksum: " + crc32 + " != " + _crc32);
        cfb_add(o, name, data, { unsafe: true, mt: date });
      }
      function write_zip(cfb, options) {
        var _opts = options || {};
        var out = [], cdirs = [];
        var o = new_buf(1);
        var method = _opts.compression ? 8 : 0, flags = 0;
        var desc = false;
        if (desc) flags |= 8;
        var i2 = 0, j = 0;
        var start_cd = 0, fcnt = 0;
        var root = cfb.FullPaths[0], fp = root, fi = cfb.FileIndex[0];
        var crcs = [];
        var sz_cd = 0;
        for (i2 = 1; i2 < cfb.FullPaths.length; ++i2) {
          fp = cfb.FullPaths[i2].slice(root.length);
          fi = cfb.FileIndex[i2];
          if (!fi.size || !fi.content || fp == "Sh33tJ5") continue;
          var start = start_cd;
          var namebuf = new_buf(fp.length);
          for (j = 0; j < fp.length; ++j) namebuf.write_shift(1, fp.charCodeAt(j) & 127);
          namebuf = namebuf.slice(0, namebuf.l);
          crcs[fcnt] = CRC32.buf(fi.content, 0);
          var outbuf = fi.content;
          if (method == 8) outbuf = _deflateRawSync(outbuf);
          o = new_buf(30);
          o.write_shift(4, 67324752);
          o.write_shift(2, 20);
          o.write_shift(2, flags);
          o.write_shift(2, method);
          if (fi.mt) write_dos_date(o, fi.mt);
          else o.write_shift(4, 0);
          o.write_shift(-4, flags & 8 ? 0 : crcs[fcnt]);
          o.write_shift(4, flags & 8 ? 0 : outbuf.length);
          o.write_shift(4, flags & 8 ? 0 : fi.content.length);
          o.write_shift(2, namebuf.length);
          o.write_shift(2, 0);
          start_cd += o.length;
          out.push(o);
          start_cd += namebuf.length;
          out.push(namebuf);
          start_cd += outbuf.length;
          out.push(outbuf);
          if (flags & 8) {
            o = new_buf(12);
            o.write_shift(-4, crcs[fcnt]);
            o.write_shift(4, outbuf.length);
            o.write_shift(4, fi.content.length);
            start_cd += o.l;
            out.push(o);
          }
          o = new_buf(46);
          o.write_shift(4, 33639248);
          o.write_shift(2, 0);
          o.write_shift(2, 20);
          o.write_shift(2, flags);
          o.write_shift(2, method);
          o.write_shift(4, 0);
          o.write_shift(-4, crcs[fcnt]);
          o.write_shift(4, outbuf.length);
          o.write_shift(4, fi.content.length);
          o.write_shift(2, namebuf.length);
          o.write_shift(2, 0);
          o.write_shift(2, 0);
          o.write_shift(2, 0);
          o.write_shift(2, 0);
          o.write_shift(4, 0);
          o.write_shift(4, start);
          sz_cd += o.l;
          cdirs.push(o);
          sz_cd += namebuf.length;
          cdirs.push(namebuf);
          ++fcnt;
        }
        o = new_buf(22);
        o.write_shift(4, 101010256);
        o.write_shift(2, 0);
        o.write_shift(2, 0);
        o.write_shift(2, fcnt);
        o.write_shift(2, fcnt);
        o.write_shift(4, sz_cd);
        o.write_shift(4, start_cd);
        o.write_shift(2, 0);
        return bconcat([bconcat(out), bconcat(cdirs), o]);
      }
      var ContentTypeMap = {
        "htm": "text/html",
        "xml": "text/xml",
        "gif": "image/gif",
        "jpg": "image/jpeg",
        "png": "image/png",
        "mso": "application/x-mso",
        "thmx": "application/vnd.ms-officetheme",
        "sh33tj5": "application/octet-stream"
      };
      function get_content_type(fi, fp) {
        if (fi.ctype) return fi.ctype;
        var ext = fi.name || "", m = ext.match(/\.([^\.]+)$/);
        if (m && ContentTypeMap[m[1]]) return ContentTypeMap[m[1]];
        if (fp) {
          m = (ext = fp).match(/[\.\\]([^\.\\])+$/);
          if (m && ContentTypeMap[m[1]]) return ContentTypeMap[m[1]];
        }
        return "application/octet-stream";
      }
      function write_base64_76(bstr) {
        var data = Base64_encode(bstr);
        var o = [];
        for (var i2 = 0; i2 < data.length; i2 += 76) o.push(data.slice(i2, i2 + 76));
        return o.join("\r\n") + "\r\n";
      }
      function write_quoted_printable(text) {
        var encoded = text.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7E-\xFF=]/g, function(c) {
          var w = c.charCodeAt(0).toString(16).toUpperCase();
          return "=" + (w.length == 1 ? "0" + w : w);
        });
        encoded = encoded.replace(/ $/mg, "=20").replace(/\t$/mg, "=09");
        if (encoded.charAt(0) == "\n") encoded = "=0D" + encoded.slice(1);
        encoded = encoded.replace(/\r(?!\n)/mg, "=0D").replace(/\n\n/mg, "\n=0A").replace(/([^\r\n])\n/mg, "$1=0A");
        var o = [], split = encoded.split("\r\n");
        for (var si = 0; si < split.length; ++si) {
          var str = split[si];
          if (str.length == 0) {
            o.push("");
            continue;
          }
          for (var i2 = 0; i2 < str.length; ) {
            var end = 76;
            var tmp = str.slice(i2, i2 + end);
            if (tmp.charAt(end - 1) == "=") end--;
            else if (tmp.charAt(end - 2) == "=") end -= 2;
            else if (tmp.charAt(end - 3) == "=") end -= 3;
            tmp = str.slice(i2, i2 + end);
            i2 += end;
            if (i2 < str.length) tmp += "=";
            o.push(tmp);
          }
        }
        return o.join("\r\n");
      }
      function parse_quoted_printable(data) {
        var o = [];
        for (var di = 0; di < data.length; ++di) {
          var line = data[di];
          while (di <= data.length && line.charAt(line.length - 1) == "=") line = line.slice(0, line.length - 1) + data[++di];
          o.push(line);
        }
        for (var oi = 0; oi < o.length; ++oi) o[oi] = o[oi].replace(/[=][0-9A-Fa-f]{2}/g, function($$) {
          return String.fromCharCode(parseInt($$.slice(1), 16));
        });
        return s2a(o.join("\r\n"));
      }
      function parse_mime(cfb, data, root) {
        var fname = "", cte = "", ctype = "", fdata;
        var di = 0;
        for (; di < 10; ++di) {
          var line = data[di];
          if (!line || line.match(/^\s*$/)) break;
          var m = line.match(/^(.*?):\s*([^\s].*)$/);
          if (m) switch (m[1].toLowerCase()) {
            case "content-location":
              fname = m[2].trim();
              break;
            case "content-type":
              ctype = m[2].trim();
              break;
            case "content-transfer-encoding":
              cte = m[2].trim();
              break;
          }
        }
        ++di;
        switch (cte.toLowerCase()) {
          case "base64":
            fdata = s2a(Base64_decode(data.slice(di).join("")));
            break;
          case "quoted-printable":
            fdata = parse_quoted_printable(data.slice(di));
            break;
          default:
            throw new Error("Unsupported Content-Transfer-Encoding " + cte);
        }
        var file = cfb_add(cfb, fname.slice(root.length), fdata, { unsafe: true });
        if (ctype) file.ctype = ctype;
      }
      function parse_mad(file, options) {
        if (a2s(file.slice(0, 13)).toLowerCase() != "mime-version:") throw new Error("Unsupported MAD header");
        var root = options && options.root || "";
        var data = (has_buf && Buffer.isBuffer(file) ? file.toString("binary") : a2s(file)).split("\r\n");
        var di = 0, row = "";
        for (di = 0; di < data.length; ++di) {
          row = data[di];
          if (!/^Content-Location:/i.test(row)) continue;
          row = row.slice(row.indexOf("file"));
          if (!root) root = row.slice(0, row.lastIndexOf("/") + 1);
          if (row.slice(0, root.length) == root) continue;
          while (root.length > 0) {
            root = root.slice(0, root.length - 1);
            root = root.slice(0, root.lastIndexOf("/") + 1);
            if (row.slice(0, root.length) == root) break;
          }
        }
        var mboundary = (data[1] || "").match(/boundary="(.*?)"/);
        if (!mboundary) throw new Error("MAD cannot find boundary");
        var boundary = "--" + (mboundary[1] || "");
        var FileIndex = [], FullPaths = [];
        var o = {
          FileIndex,
          FullPaths
        };
        init_cfb(o);
        var start_di, fcnt = 0;
        for (di = 0; di < data.length; ++di) {
          var line = data[di];
          if (line !== boundary && line !== boundary + "--") continue;
          if (fcnt++) parse_mime(o, data.slice(start_di, di), root);
          start_di = di;
        }
        return o;
      }
      function write_mad(cfb, options) {
        var opts = options || {};
        var boundary = opts.boundary || "SheetJS";
        boundary = "------=" + boundary;
        var out = [
          "MIME-Version: 1.0",
          'Content-Type: multipart/related; boundary="' + boundary.slice(2) + '"',
          "",
          "",
          ""
        ];
        var root = cfb.FullPaths[0], fp = root, fi = cfb.FileIndex[0];
        for (var i2 = 1; i2 < cfb.FullPaths.length; ++i2) {
          fp = cfb.FullPaths[i2].slice(root.length);
          fi = cfb.FileIndex[i2];
          if (!fi.size || !fi.content || fp == "Sh33tJ5") continue;
          fp = fp.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7E-\xFF]/g, function(c) {
            return "_x" + c.charCodeAt(0).toString(16) + "_";
          }).replace(/[\u0080-\uFFFF]/g, function(u) {
            return "_u" + u.charCodeAt(0).toString(16) + "_";
          });
          var ca = fi.content;
          var cstr = has_buf && Buffer.isBuffer(ca) ? ca.toString("binary") : a2s(ca);
          var dispcnt = 0, L = Math.min(1024, cstr.length), cc = 0;
          for (var csl = 0; csl <= L; ++csl) if ((cc = cstr.charCodeAt(csl)) >= 32 && cc < 128) ++dispcnt;
          var qp = dispcnt >= L * 4 / 5;
          out.push(boundary);
          out.push("Content-Location: " + (opts.root || "file:///C:/SheetJS/") + fp);
          out.push("Content-Transfer-Encoding: " + (qp ? "quoted-printable" : "base64"));
          out.push("Content-Type: " + get_content_type(fi, fp));
          out.push("");
          out.push(qp ? write_quoted_printable(cstr) : write_base64_76(cstr));
        }
        out.push(boundary + "--\r\n");
        return out.join("\r\n");
      }
      function cfb_new(opts) {
        var o = {};
        init_cfb(o, opts);
        return o;
      }
      function cfb_add(cfb, name, content, opts) {
        var unsafe = opts && opts.unsafe;
        if (!unsafe) init_cfb(cfb);
        var file = !unsafe && CFB5.find(cfb, name);
        if (!file) {
          var fpath = cfb.FullPaths[0];
          if (name.slice(0, fpath.length) == fpath) fpath = name;
          else {
            if (fpath.slice(-1) != "/") fpath += "/";
            fpath = (fpath + name).replace("//", "/");
          }
          file = { name: filename(name), type: 2 };
          cfb.FileIndex.push(file);
          cfb.FullPaths.push(fpath);
          if (!unsafe) CFB5.utils.cfb_gc(cfb);
        }
        file.content = content;
        file.size = content ? content.length : 0;
        if (opts) {
          if (opts.CLSID) file.clsid = opts.CLSID;
          if (opts.mt) file.mt = opts.mt;
          if (opts.ct) file.ct = opts.ct;
        }
        return file;
      }
      function cfb_del(cfb, name) {
        init_cfb(cfb);
        var file = CFB5.find(cfb, name);
        if (file) {
          for (var j = 0; j < cfb.FileIndex.length; ++j) if (cfb.FileIndex[j] == file) {
            cfb.FileIndex.splice(j, 1);
            cfb.FullPaths.splice(j, 1);
            return true;
          }
        }
        return false;
      }
      function cfb_mov(cfb, old_name, new_name) {
        init_cfb(cfb);
        var file = CFB5.find(cfb, old_name);
        if (file) {
          for (var j = 0; j < cfb.FileIndex.length; ++j) if (cfb.FileIndex[j] == file) {
            cfb.FileIndex[j].name = filename(new_name);
            cfb.FullPaths[j] = new_name;
            return true;
          }
        }
        return false;
      }
      function cfb_gc(cfb) {
        rebuild_cfb(cfb, true);
      }
      exports2.find = find;
      exports2.read = read;
      exports2.parse = parse;
      exports2.write = write;
      exports2.writeFile = write_file;
      exports2.utils = {
        cfb_new,
        cfb_add,
        cfb_del,
        cfb_mov,
        cfb_gc,
        ReadShift,
        CheckField,
        prep_blob,
        bconcat,
        use_zlib,
        _deflateRaw: _deflate,
        _inflateRaw: _inflate,
        consts
      };
      return exports2;
    })();
    if (typeof __require !== "undefined" && typeof module !== "undefined" && typeof DO_NOT_EXPORT_CFB === "undefined") {
      module.exports = CFB5;
    }
  }
});

// dist/cli.js
import { readFile } from "node:fs/promises";

// dist/cli-args.js
import { resolve } from "node:path";
import { parseArgs } from "node:util";
var UsageError = class extends Error {
};
function parseCommand(args) {
  try {
    const { values, positionals } = parseArgs({
      args,
      allowPositionals: true,
      options: {
        out: { type: "string", multiple: true },
        "assets-dir": { type: "string", multiple: true },
        "front-matter": { type: "string", default: "include" },
        summary: { type: "boolean" },
        "summary-out": { type: "string", multiple: true },
        verbose: { type: "boolean" }
      }
    });
    const [input] = positionals;
    if (!input || positionals.length !== 1) {
      throw new UsageError("Specify exactly one input file. Use --out <file> to save Markdown.");
    }
    const mode = values["front-matter"];
    if (mode !== "include" && mode !== "exclude") {
      throw new UsageError("--front-matter requires include or exclude.");
    }
    const paths = /* @__PURE__ */ new Set([resolve(input)]);
    for (const files of [values.out, values["summary-out"]]) {
      if (!files)
        continue;
      if (files.length !== 1 || !files[0] || paths.has(resolve(files[0]))) {
        throw new UsageError("Specify distinct input, Markdown and summary paths, each only once.");
      }
      paths.add(resolve(files[0]));
    }
    if (values["assets-dir"] && (values["assets-dir"].length !== 1 || !values["assets-dir"][0]))
      throw new UsageError("Specify --assets-dir once.");
    return {
      input,
      output: values.out?.[0],
      assetsDir: values["assets-dir"]?.[0],
      summaryPath: values["summary-out"]?.[0],
      summary: values.summary,
      verbose: values.verbose,
      mode
    };
  } catch (error) {
    if (error instanceof TypeError)
      throw new UsageError(error.message);
    throw error;
  }
}

// dist/cli-output.js
import { mkdir, open, rmdir, unlink } from "node:fs/promises";
import { basename, dirname, relative, resolve as resolve2, sep } from "node:path";
function imageFilename(image) {
  return `image${image.index + 1}.${image.extension}`;
}
function imageMarkdownPath(image, assetsDir, markdownPath) {
  const target = resolve2(assetsDir, imageFilename(image));
  const markdownDir = markdownPath ? dirname(resolve2(markdownPath)) : process.cwd();
  return relative(markdownDir, target).split(sep).map((segment) => encodeURIComponent(segment).replace(/[()]/g, (char) => char === "(" ? "%28" : "%29")).join("/");
}
function addFrontMatter(markdown, input, pkg) {
  const metadata = [
    "---",
    "title: " + JSON.stringify(basename(input)),
    "type: converted",
    "conversion:",
    "  tool: " + pkg.name,
    "  version: " + JSON.stringify(pkg.version),
    "---",
    "",
    ""
  ].join("\n");
  return metadata + markdown;
}
function formatSummary(markdown, warnings, notices) {
  return [
    "markdownBytes: " + Buffer.byteLength(markdown),
    "warnings: " + warnings.length,
    ...notices.map((message) => "Notice: " + message),
    ...warnings.map((message) => "Warning: " + message),
    ""
  ].join("\n");
}
async function writeOutputFiles({ assetsDir, output, summaryPath, markdown, report, images }) {
  const createdFiles = [];
  let createdAssetsDir;
  async function writeNewFile(path, content) {
    await mkdir(dirname(path), { recursive: true });
    const file = await open(path, "wx");
    createdFiles.push(path);
    try {
      await file.writeFile(content);
    } finally {
      await file.close();
    }
  }
  try {
    if (assetsDir) {
      await mkdir(dirname(resolve2(assetsDir)), { recursive: true });
      await mkdir(assetsDir);
      createdAssetsDir = assetsDir;
      const assets = images.map((image) => ({
        kind: "image",
        sourcePath: `EmbedItems/Embedding ${image.index + 1}/Contents`,
        path: imageFilename(image),
        mediaType: image.extension === "jpg" ? "image/jpeg" : "image/png",
        size: image.data.byteLength
      }));
      for (const image of images) {
        await writeNewFile(resolve2(assetsDir, imageFilename(image)), image.data);
      }
      await writeNewFile(resolve2(assetsDir, "manifest.json"), JSON.stringify({ version: 1, assets }, null, 2) + "\n");
    }
    if (output)
      await writeNewFile(output, markdown);
    if (summaryPath)
      await writeNewFile(summaryPath, report);
  } catch (error) {
    const cleanup = await Promise.allSettled(createdFiles.map((path) => unlink(path)));
    if (createdAssetsDir)
      cleanup.push(...await Promise.allSettled([rmdir(createdAssetsDir)]));
    for (const result of cleanup) {
      if (result.status === "rejected")
        console.error("Cleanup failed:", result.reason.message);
    }
    throw error;
  }
}

// dist/index.js
var import_cfb4 = __toESM(require_cfb(), 1);

// dist/frames.js
var import_cfb = __toESM(require_cfb(), 1);

// dist/embedded-reference.js
function isEmbeddedReference(words, i) {
  return words[i] === 28 && words[i + 1] === 0 && words[i + 2] === 14 && words[i + 4] === 48 && words[i + 5] === 65535 && words[i + 6] === 1287 && words[i + 7] === 18 && words[i + 13] === 31;
}
function findOnlyEmbeddedReference(words) {
  let offset;
  for (let index = 0; index < words.length; index++) {
    if (!isEmbeddedReference(words, index))
      continue;
    if (offset !== void 0)
      return;
    offset = index;
  }
  return offset;
}

// dist/frames.js
function* frameRecords(file) {
  const entry = import_cfb.default.find(file, "/Frame");
  if (!entry?.content)
    return;
  const buffer = Buffer.from(entry.content);
  for (let offset = 8; offset + 4 <= buffer.length; ) {
    const type = buffer.readUInt16BE(offset);
    const length = buffer.readUInt16BE(offset + 2);
    if (length === 0)
      break;
    if (offset + 4 + length > buffer.length)
      throw new Error("Truncated frame");
    if (type === 258 && length >= 6)
      yield buffer.subarray(offset, offset + 4 + length);
    offset += 4 + length;
  }
}
function horizontalStrokes(file, frames, vectors) {
  const strokes = /* @__PURE__ */ new Set();
  const index = import_cfb.default.find(file, "/FigureData/main_data/FDMIndex")?.content;
  if (!index || index.length !== 26 + frames.size * 22 || vectors.length !== frames.size * 32)
    return strokes;
  const data = Buffer.from(index);
  if (data.readUInt16BE(0) !== 779 || data.readUInt32BE(22) !== frames.size)
    return strokes;
  const seen = /* @__PURE__ */ new Set();
  for (const [id, frame] of frames) {
    const ordinal = frame.readUInt32BE(10);
    if (!ordinal || ordinal > frames.size || seen.has(ordinal))
      return /* @__PURE__ */ new Set();
    seen.add(ordinal);
    const position = 26 + (ordinal - 1) * 22;
    const offset = data.readUInt32BE(position);
    if (offset !== (ordinal - 1) * 32 || data.readUInt16BE(position + 4) !== 256)
      continue;
    const line = vectors.subarray(offset, offset + 32);
    if (line.readUInt32BE(0) !== 16777568 || line.readUInt16BE(4) !== 32 || line.readUInt16BE(6) !== 0 || line.readUInt16BE(8) !== 8 || line.readInt32BE(20) !== line.readInt32BE(28))
      continue;
    const left = line.readInt32BE(16), right = line.readInt32BE(24), y = line.readInt32BE(20);
    const width = frame.readUInt32BE(34), height = frame.readUInt32BE(38);
    if (right > left && width === Math.round((right - left + 8) * 2.5) && height === 20 && width >= height * 10 && data.readInt32BE(position + 6) === left - 4 && data.readInt32BE(position + 10) === right + 4 && data.readInt32BE(position + 14) === y - 4 && data.readInt32BE(position + 18) === y + 4) {
      strokes.add(id);
    }
  }
  return strokes;
}
function readFigureLines(file, words, notices, warnings) {
  const vectors = import_cfb.default.find(file, "/FigureData/main_data/FDMVector")?.content;
  const lines = /* @__PURE__ */ new Set();
  if (!vectors?.length)
    return lines;
  const figures = /* @__PURE__ */ new Map();
  try {
    for (const record of frameRecords(file)) {
      if (record.length >= 42 && record.readUInt16BE(8) === 4)
        figures.set(record.readUInt32BE(4), record);
    }
  } catch {
    warnings.push("Vector data is present but the frame stream is truncated; check drawings in the source.");
    return lines;
  }
  if (!figures.size)
    return lines;
  const data = Buffer.from(vectors);
  const strokes = horizontalStrokes(file, figures, data);
  const omitted = /* @__PURE__ */ new Set();
  for (let i = 0; i < words.length; i++) {
    if (!isEmbeddedReference(words, i))
      continue;
    const id = words[i + 8] + words[i + 9] * 65536;
    if (!figures.has(id))
      continue;
    if (strokes.has(id))
      lines.add(i);
    else
      omitted.add(id);
  }
  if (omitted.size) {
    const ids = [...omitted].join(", ");
    if (data.length >= 6 && data.readUInt32BE(0) === 16777568 && data.readUInt16BE(4) > data.length) {
      warnings.push(`Vector record is truncated (frame IDs: ${ids}); check the source document.`);
    } else {
      notices.push(`Unsupported vector drawings skipped (frame IDs: ${ids}).`);
    }
  }
  return lines;
}

// dist/images.js
var IMAGE_FORMATS = [
  { extension: "jpg", start: Buffer.from("ffd8ff", "hex"), end: Buffer.from("ffd9", "hex") },
  { extension: "png", start: Buffer.from("89504e470d0a1a0a", "hex"), end: Buffer.from("0000000049454e44ae426082", "hex") }
];
function readEmbeddedImage(index, bytes) {
  for (const format of IMAGE_FORMATS) {
    const offset = bytes.indexOf(format.start, 4);
    if (offset === -1)
      continue;
    const length = bytes.readUInt32LE(offset - 4);
    if (length < format.start.length + format.end.length || length > bytes.length - offset)
      continue;
    const end = offset + length;
    if (!bytes.subarray(end - format.end.length, end).equals(format.end))
      continue;
    return { index, extension: format.extension, data: bytes.subarray(offset, end) };
  }
}
function extractImages(file, imagePath, warnings) {
  const images = [];
  const imagePaths = /* @__PURE__ */ new Map();
  const candidates = file.FullPaths.flatMap((path, position) => {
    const match = /^[^/]+\/EmbedItems\/Embedding ([1-9]\d*)\/Contents$/i.exec(path);
    const entry = file.FileIndex[position];
    const index = match ? Number(match[1]) - 1 : -1;
    return Number.isSafeInteger(index) && index >= 0 && entry?.type === 2 && entry.content ? [{ index, bytes: Buffer.from(entry.content) }] : [];
  }).sort((left, right) => left.index - right.index);
  for (const { index, bytes } of candidates) {
    const image = readEmbeddedImage(index, bytes);
    if (!image) {
      warnings.push(`Embedding ${index + 1} has an unsupported or incomplete image payload.`);
      continue;
    }
    images.push(image);
    imagePaths.set(index, imagePath(image));
  }
  return { images, imagePaths };
}

// dist/markdown-text.js
function escapeMarkdownText(text) {
  return text.replace(/([\\`*_\[\]<>])/g, "\\$1");
}

// dist/text-records.js
function readRuby(words, offset) {
  if (words[offset + 1] !== 0 || words[offset + 2] !== 12 || words[offset + 4] !== 5 || words[offset + 6] !== 517 || words[offset + 11] !== 31)
    return;
  let cursor = offset + 12;
  const fields = [];
  for (const [kind, selector] of [[0, 3], [1, 130]]) {
    if (words[cursor] !== 28 || words[cursor + 1] !== 1 || words[cursor + 2] !== 7 || words[cursor + 4] !== kind || words[cursor + 5] !== selector || words[cursor + 6] !== 29)
      return;
    let end = cursor + 7;
    let text = "";
    while (words[end] >= 32)
      text += String.fromCharCode(words[end++]);
    if (!text || words[end] !== 30 || words[end + 1] !== 5 || words[end + 4] !== 31)
      return;
    fields.push(text);
    cursor = end + 5;
  }
  return { base: fields[0], reading: fields[1], end: cursor };
}
function readParagraphAttributes(words, offset, end) {
  let style = -1, listType = -1, level = 0;
  for (let p = offset + 4; p + 1 < end; ) {
    const tag = words[p], count = words[p + 1];
    if (tag === 65535 || p + 2 + count > end)
      break;
    if (tag === 0 && count === 1)
      style = words[p + 2];
    if (tag === 80 && count === 2)
      level = words[p + 2];
    if (tag === 163 && count === 2)
      listType = words[p + 2];
    p += 2 + count;
  }
  return { style, listType, level };
}
var COMMENT_MARKER = [28, 1, 7, 0, 0, 1, 29, 8251, 30, 5, 0, 1, 31];
function readCommentReference(words, offset) {
  if (words[offset + 1] !== 0 || words[offset + 2] !== 13 || words[offset + 4] !== 25 || words[offset + 6] !== 263 || words[offset + 7] !== 81 || words[offset + 12] !== 31)
    return;
  const marker = offset + 13;
  if (!COMMENT_MARKER.every((unit, index) => words[marker + index] === unit))
    return;
  return { id: words[offset + 8], end: marker + COMMENT_MARKER.length };
}
function readVisibilityChange(words, offset) {
  if (words[offset + 1] !== 1 || words[offset + 2] !== 7 || words[offset + 6] !== 29)
    return;
  return words[offset + 4] === 1;
}
function isTextFieldEnd(words, offset) {
  return words[offset] === 30 && words[offset + 1] === 5 && words[offset + 4] === 31;
}

// dist/hyperlink.js
function isHyperlinkStart(words, offset) {
  return words[offset + 1] === 0 && words[offset + 2] === 12 && words[offset + 4] === 72 && words[offset + 6] === 805;
}
function readHyperlink(words, start) {
  if (words[start + 1] !== 1 || words[start + 2] !== 7 || words[start + 4] !== 0 || words[start + 5] !== 1)
    return;
  const fields = [];
  let cursor = start;
  for (const type of [0, 1, 2]) {
    if (words[cursor] !== 28 || words[cursor + 1] !== 1 || words[cursor + 2] !== 7 || words[cursor + 4] !== type)
      break;
    const end = words.indexOf(30, cursor + 7);
    if (end < 0 || words[end + 1] !== 5 || words[end + 4] !== 31)
      break;
    const values = words.slice(cursor + 7, end);
    if (values.some((value) => value < 32))
      break;
    fields.push(values.map((value) => String.fromCharCode(value)).join(""));
    cursor = end + 5;
  }
  if (fields.length === 3)
    return { label: fields[0], target: fields[1], end: cursor };
}

// dist/markdown-table.js
function escapeTableCell(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/([\\|`*_\[\]~])/g, "\\$1").replace(/\n/g, "<br>");
}
function renderMarkdownTable(rows, columnCount) {
  const lines = rows.map((row) => `| ${row.join(" | ")} |`);
  lines.splice(1, 0, `| ${Array(columnCount).fill("---").join(" | ")} |`);
  return lines.join("\n");
}

// dist/ruled-table.js
function isRuledParagraph(words, offset) {
  const length = words[offset + 2];
  if (words[offset] !== 28 || words[offset + 1] !== 16 || length < 17 || words[offset + length - 1] !== 31)
    return false;
  if (words[offset + 5] === 1 && words[offset + 7] === 2 && words[offset + 8] === 3 && words[offset + 12] === 143)
    return true;
  return isExtendedRuledParagraph(words, offset, length);
}
function isExtendedRuledParagraph(words, offset, length) {
  if (words[offset + length - 4] !== length || words[offset + length - 2] !== 16)
    return false;
  const tag = extendedGeometryOffset(words, offset);
  const geometryLength = words[tag + 1];
  const terminator = offset + length - 6;
  return words[tag] === 143 && geometryLength >= 5 && tag + 2 + geometryLength === terminator && words[terminator] === 65535 && words[terminator + 1] === 0;
}
function extendedGeometryOffset(words, offset) {
  let tag = offset + 4;
  if (words[tag] === 2 && words[tag + 1] === 3 && words[tag + 2] === 0 && words[tag + 3] === 76 && words[tag + 4] === 0)
    tag += 5;
  if (words[tag] === 32 && words[tag + 1] === 4) {
    tag += 6;
    if (words[tag] !== 36)
      return tag;
  }
  if (words[tag] === 36 && words[tag + 1] === 1 && words[tag + 2] <= 2)
    tag += 3;
  else if (words[tag] === 42 && (words[tag + 1] === 4 || words[tag + 1] === 6)) {
    tag += 2 + words[tag + 1];
  }
  return tag;
}
function legacySpacerCell(words, offset) {
  const tag = offset + 12;
  const cell = offset + 27;
  const width = words[tag + 2];
  if (!isRuledParagraph(words, offset) || words[offset + 2] !== 27 || words[tag] !== 143 || words[tag + 1] !== 7 || width <= 0 || words[tag + 5] !== 8 || words[tag + 6] !== width - 3 || words[tag + 9] !== 65535 || words[tag + 11] !== 27 || words[tag + 13] !== 16)
    return;
  if (isRuledCell(words, cell) && words[cell + 4] === 0 && words[cell + 5] === width && words[cell + 12] === 10 && words[cell + 13] === 14)
    return cell;
}
function standaloneRuledLineCell(words, offset, context = "paragraph") {
  const length = words[offset + 2];
  if (!isExtendedRuledParagraph(words, offset, length))
    return legacySpacerCell(words, offset);
  const cell = offset + length;
  const tag = extendedGeometryOffset(words, offset);
  const width = words[tag + 2];
  if (!isRuledCell(words, cell) || width <= 0)
    return;
  const left = words[cell + 4], right = words[cell + 5];
  const aligned = tag >= offset + 7 && words[tag - 3] === 36 && words[tag - 2] === 1;
  const plain = context === "paragraph" && tag === offset + 4 && (words[tag + 5] === 19 && words[tag + 7] === 0 || words[tag + 5] === 27 && words[tag + 7] === 8) && words[tag + 6] === 0 && words[tag + 8] === width - 4 && words[tag + 9] === 19 && words[tag + 10] === 0;
  const padded = (aligned || plain) && words[tag + 1] === 9 && left === 2 && right === width - 2 && right > left;
  if (!padded && (left !== 0 || right !== width))
    return;
  let end = cell + 12;
  while (words[end] >= 32 || padded && words[end] === 10)
    end++;
  if (words[end] === 14)
    return cell;
}
function isRuledCell(words, offset) {
  return words[offset] === 28 && words[offset + 1] === 48 && words[offset + 2] === 12 && (words[offset + 6] === 255 || words[offset + 6] === 1) && words[offset + 11] === 31;
}
function isRecoverableRuledCell(words, i) {
  if (words[i] !== 28 || words[i + 1] !== 48 || words[i + 2] !== 12 || i + 12 >= words.length)
    return false;
  const closing = words[i + 11], next = words[i + 12];
  return words[i + 3] === 0 && words[i + 4] < words[i + 5] && words[i + 6] === 255 && words[i + 7] === 0 && words[i + 8] === 12 && words[i + 9] === 0 && words[i + 10] === 48 && (closing >= 32 && closing === next || closing === 9675 && next === 12288 || closing === 10 && next >= 12288);
}
function isEmptyRuledBoundary(words, offset) {
  return isRuledCell(words, offset) && words[offset + 4] === 0 && words[offset + 5] === 0 && (words[offset + 12] === 14 || words[offset + 12] === 12);
}
function visibleFieldEnd(words, start) {
  const control = [28, 0, 12, 0, 7];
  const field = [28, 1, 7, 0, 0, 3, 29];
  if (!control.every((value, i) => words[start + i] === value) || words[start + 6] !== 525 || words[start + 8] !== 12 || words[start + 9] !== 0 || words[start + 10] !== 0 || words[start + 11] !== 31 || !field.every((value, i) => words[start + 12 + i] === value))
    return;
  let end = start + 19;
  while (words[end] >= 32)
    end++;
  if (words[end] === 30 && words[end + 1] === 5 && words[end + 2] === 0 && words[end + 3] === 1 && words[end + 4] === 31)
    return end;
}
function hasBottomRule(words, offset) {
  const tag = extendedGeometryOffset(words, offset);
  const end = tag + words[tag + 1];
  let p = tag + 5;
  while (p + 4 <= end) {
    if (words[p + 2] !== 8 && words[p + 2] !== 36)
      return false;
    p += 4;
    if (p + 2 <= end && words[p] === 8 && words[p + 1] === 3)
      p += 2;
  }
  return p > tag + 5 && (p === end || p + 2 === end);
}
function readRuledRows(words, start, extra = false) {
  const rows = [];
  let cursor = start;
  const boundaries = [];
  const rowStarts = [];
  let firstRecoveredRow;
  let previousClosed = false;
  const extended = isExtendedRuledParagraph(words, start, words[start + 2]);
  const prefixed = words[start + 4] === 2 && words[start + 5] === 3 && words[start + 7] === 76;
  while (isRuledParagraph(words, cursor) && isExtendedRuledParagraph(words, cursor, words[cursor + 2]) === extended) {
    if (extended && words[extendedGeometryOffset(words, cursor) + 1] === 9 && standaloneRuledLineCell(words, cursor, "grid") !== void 0)
      break;
    let p = cursor + words[cursor + 2];
    if (extended && isEmptyRuledBoundary(words, p)) {
      if (words[p + 12] === 12)
        break;
      if (rows.length > 0 && boundaries.at(-1) !== rows.length)
        boundaries.push(rows.length);
      cursor = p + 13;
      continue;
    }
    const cells = [];
    let damaged = false;
    while (isRuledCell(words, p) || extended && isRecoverableRuledCell(words, p) || (prefixed || extra) && words[p] === 28 && words[p + 1] === 48 && words[p + 2] === 12 && (words[p + 6] === 0 || words[p + 6] === 2 || extra && words[p + 6] === 3) && words[p + 11] === 31) {
      const replaced = words[p + 11] !== 31;
      if (replaced)
        damaged = true;
      const left = words[p + 4], right = words[p + 5];
      p += 12;
      let text = "";
      while (true) {
        while (words[p] >= 32 || words[p] === 10)
          text += String.fromCharCode(words[p++]);
        if (words[p] !== 28)
          break;
        const end = visibleFieldEnd(words, p);
        if (end === void 0)
          break;
        for (let i = p + 19; i < end; i++)
          text += String.fromCharCode(words[i]);
        p = end + 5;
      }
      if (replaced && words[p] === 31 && (words[p + 1] === 14 || words[p + 1] === 28))
        p++;
      if (left === right && !text && cells.length === 1 && cells[0].right === left && isRuledCell(words, p) && words[p + 4] > left && words[p + 12] === 14)
        continue;
      if (left >= right)
        return;
      const previous2 = cells.at(-1);
      if (previous2?.left === left && previous2.right === right) {
        previous2.text += text;
        continue;
      }
      if (previous2 && (extended ? left <= previous2.right : left !== previous2.right + 2))
        return;
      cells.push({ left, right, text });
    }
    if (!cells.length || words[p] !== 14)
      break;
    const previous = rows.at(-1);
    if (previousClosed && previous && previous.length >= 2 && previous.length <= 64 && cells.length === previous.length && cells[0].left === previous[0].left && cells.at(-1).right === previous.at(-1).right && !cells.slice(1).some((cell) => previous.some((other) => other.left === cell.left)))
      break;
    const closed = extended && hasBottomRule(words, cursor);
    if (previousClosed && closed && cells.length === 1 && cells[0].text.trim() && followsBlankGrid(rows, boundaries, cells[0]))
      break;
    if (damaged) {
      const limit = firstRecoveredRow ?? rows.length;
      if (cells.length < 2 || !rows.some((row, index) => index < limit && row.length === cells.length && row.every((cell, i) => cell.left === cells[i].left && cell.right === cells[i].right)))
        break;
      firstRecoveredRow ??= rows.length;
    }
    rowStarts.push(cursor);
    rows.push(cells);
    previousClosed = false;
    if (closed) {
      boundaries.push(rows.length);
      const length = words[extendedGeometryOffset(words, cursor) + 1];
      previousClosed = length >= 5 + 4 * cells.length && (length - 5) % 4 === 0;
    }
    cursor = p + 1;
  }
  return { end: cursor, rows, extended, boundaries, rowStarts, firstRecoveredRow };
}
function followsBlankGrid(rows, boundaries, prompt) {
  const heading = rows[0];
  if (rows.length < 3 || boundaries.length !== rows.length || heading.length !== 1 || !heading[0].text.trim() || heading[0].left !== prompt.left || heading[0].right !== prompt.right)
    return false;
  const spans = rows[1];
  return spans.length === 2 && spans[0].left === prompt.left && spans[1].right === prompt.right && rows.slice(1).every((row) => row.length === spans.length && row.every((cell, i) => !cell.text.trim() && cell.left === spans[i].left && cell.right === spans[i].right));
}
function joinVerticalLabels(rows, boundaries) {
  for (let i = 1; i < boundaries.length; i++) {
    const start = boundaries[i - 1];
    let end = boundaries[i];
    const last = rows[end - 1];
    if (last.length === 2 && rows[start].length > 2 && last.every((cell) => !cell.text.trim()) && last[0].right === rows[start][0].right && last[1].left === rows[start].at(-1).left)
      end--;
    if (end - start < 3 || rows[start].length > 64)
      continue;
    const band = rows.slice(start, end);
    if (!band.every((row) => row.length === rows[start].length))
      continue;
    for (const [column, first] of rows[start].entries()) {
      if (first.right - first.left !== 4 || first.text.trim() || !band.every((row) => row[column].left === first.left && row[column].right === first.right))
        continue;
      const letters = band.map((row) => row[column].text.trim()).filter(Boolean);
      if (letters.length < 3 || !letters.every((letter) => new RegExp("^\\p{Script=Han}$", "u").test(letter)))
        continue;
      if (!band.some((row) => !row[column].text.trim() && !row[column + 1]?.text.trim()))
        continue;
      if (band.filter((row) => (row[column + 1]?.text.trim().length ?? 0) >= 2).length < 2)
        continue;
      first.text = letters.join("");
      for (let j = 1; j < band.length; j++)
        band[j][column].text = "\u2191M\u2191";
    }
  }
}
function reconstructGrid(rows, extended, boundaries = []) {
  if (rows.length < 2)
    return;
  const headerEnd = boundaries[0] ?? 0;
  const starts = [...new Set(rows.flatMap((row) => row.map((cell) => cell.left)))].sort((a, b) => a - b);
  const end = rows.reduce((right, row) => Math.max(right, row.at(-1).right), 0);
  const body = rows.slice(headerEnd);
  const alignedHeader = extended && headerEnd >= 3 && body.length >= 3 && body.every((row) => row.length === starts.length && row.every((cell, i) => cell.left === starts[i] && cell.right === body[0][i].right)) && rows[0][0].left === starts[0] && rows[0].at(-1).right === end;
  if (starts.length < 2 || starts.length > 64 || rows.some((row, i) => row[0].left !== starts[0] && !(alignedHeader && i < headerEnd) || !extended && row.at(-1).right !== end))
    return;
  const heading = rows.slice(0, headerEnd);
  const verticalHeading = extended && headerEnd >= 5 && headerEnd <= 9 && heading[0].length >= 5 && heading.every((row) => row.length === heading[0].length && row.every((cell, i) => cell.left === heading[0][i].left && cell.right === heading[0][i].right && (i === 0 || new RegExp("^\\p{Script=Han}?$", "u").test(cell.text.trim())))) && heading.slice(0, -1).every((row) => !row[0].text.trim()) && heading.at(-1)[0].text.trim().length >= 2 && heading[0].slice(1).every((_, i) => heading.filter((row) => row[i + 1].text.trim()).length >= 3);
  const grid = [];
  for (const row of rows) {
    const columns = [];
    for (const cell of row) {
      if (extended)
        while (starts[columns.length] < cell.left)
          columns.push("");
      if (starts[columns.length] !== cell.left)
        return;
      const text = cell.text.replace(/^\n+|\n+$/g, "").replace(/\n+/g, " ");
      columns.push(escapeTableCell(text));
      while (starts[columns.length] < cell.right)
        columns.push("\u2190M\u2190");
      const next = starts[columns.length];
      if (next === void 0) {
        if (cell.right !== end)
          return;
      } else if (extended ? next - cell.right < 2 && !(verticalHeading && next === cell.right) || next - cell.right > 4 : cell.right !== next - 2)
        return;
    }
    while (columns.length < starts.length)
      columns.push("");
    grid.push(columns);
  }
  if (verticalHeading) {
    const header = grid[0].map((cell, i) => cell === "\u2190M\u2190" ? cell : grid.slice(0, headerEnd).map((row) => row[i].trim()).join(""));
    for (let i = 1; i < boundaries.length; i++) {
      const start = boundaries[i - 1], end2 = boundaries[i];
      const band = rows.slice(start, end2);
      const first = band[0][0];
      if (first.text.trim() || !band.every((row) => row[0].left === first.left && row[0].right === first.right))
        continue;
      const width = first.right - first.left;
      let label;
      if (width === 4) {
        const letters = band.map((row) => row[0].text.trim()).filter(Boolean);
        if (letters.length < 4 || !letters.every((letter) => new RegExp("^(?:\\p{Script=Han}|\u306E)$", "u").test(letter)))
          continue;
        label = letters.join("");
      } else if (width === 8) {
        const lines = band.map((row) => row[0].text.replace(/\n$/, ""));
        if (!lines.every((line) => new RegExp("^(?:\\p{Script=Han}|\u3000){2}$", "u").test(line)))
          continue;
        const slots = lines.map((line) => [...line]);
        const columns = [0, 1].map((column) => slots.map((line) => line[column]).join("").replaceAll("\u3000", ""));
        if (columns.some((column) => [...column].length < 3))
          continue;
        label = columns.join("");
      } else {
        continue;
      }
      grid[start][0] = label;
      for (let row = start + 1; row < end2; row++)
        grid[row][0] = "\u2191M\u2191";
    }
    grid.splice(0, headerEnd, header);
  }
  return { grid, columnCount: starts.length };
}
function restoreSplitBlankFields(rows, boundaries) {
  const header = rows.find((row) => row.length > 1);
  if (!header)
    return rows;
  const matches = (a, b) => a.left === b.left && a.right === b.right;
  const dataRows = rows.filter((row) => row.length > 1);
  const oneLineHeader = dataRows.length === 3 && header.filter((cell) => cell.text.trim()).length >= 3;
  const headerStart = rows.indexOf(header);
  const headerLines = rows.slice(headerStart, headerStart + 3);
  const multilineHeader = dataRows.length === 5 && boundaries.includes(headerStart) && boundaries.includes(headerStart + 4) && rows[headerStart + 3]?.length === 1 && headerLines.every((line) => line.length === header.length && line.every((cell, i) => matches(cell, header[i]))) && header.slice(1).every((_, i) => headerLines.some((line) => line[i + 1].text.trim()));
  if (!oneLineHeader && !multilineHeader || rows.some((row) => row.length === 1 && (row[0].text.trim() || row[0].right !== header[0].right)))
    return rows;
  if (!rows.some((row) => row !== header && row.length === header.length && row.every((cell, i) => matches(cell, header[i]))))
    return rows;
  return rows.map((row) => {
    if (row.length !== header.length + 1)
      return row;
    const split = row.findIndex((cell, i) => i < header.length && !matches(cell, header[i]));
    if (split <= 0 || split >= header.length - 1)
      return row;
    const [left, right] = row.slice(split, split + 2);
    const field = header[split];
    if (left.left !== field.left || right.right !== field.right || right.left - left.right <= 4 || left.text.trim() || right.text.trim() || !(multilineHeader ? headerLines.some((line) => line[split].text.trim()) : field.text.trim()) || !row.slice(split + 2).every((cell, i) => matches(cell, header[split + 1 + i])))
      return row;
    return [...row.slice(0, split), { ...field, text: "" }, ...row.slice(split + 2)];
  });
}
function emptyMarginEnd(words, p, width, margin) {
  if (isRuledCell(words, p) && Math.abs(words[p + 4] - margin) <= 1 && words[p + 5] === width && words[p + 12] === 14)
    return p + 13;
}
function formRuleEnd(words, start, rule, width, margin) {
  if (!isRuledParagraph(words, start) || !isExtendedRuledParagraph(words, start, words[start + 2]) || words[start + 4] !== 143 || words[start + 6] !== width || words[start + 8] !== 1 || words[start + 9] !== rule || words[start + 11] !== 36 || words[start + words[start + 2] - 7] !== width - margin)
    return;
  let p = start + words[start + 2];
  if (words[p - 10] !== rule - 4 || words[p - 9] !== 0 || words[p - 8] !== 0)
    return;
  if (isRuledCell(words, p) && words[p + 4] === 0 && words[p + 5] === 0)
    p += 12;
  return emptyMarginEnd(words, p, width, margin);
}
function readFormText(words, p) {
  let plain = "", text = "";
  while (words[p] >= 32 || words[p] === 10 || words[p] === 28) {
    if (words[p] !== 28) {
      plain += String.fromCharCode(words[p++]);
      continue;
    }
    if (isRuledCell(words, p))
      break;
    const ruby = readRuby(words, p);
    if (ruby) {
      const base = escapeTableCell(ruby.base), reading = escapeTableCell(ruby.reading);
      text += escapeTableCell(plain) + `<ruby>${base}<rt>${reading}</rt></ruby>`;
      plain = "";
      p = ruby.end;
      continue;
    }
    const end = visibleFieldEnd(words, p);
    if (end === void 0)
      return;
    for (let j = p + 19; j < end; j++)
      plain += String.fromCharCode(words[j]);
    p = end + 5;
  }
  return { text: text + escapeTableCell(plain.trim()), end: p };
}
function readInsetForm(words, start) {
  const width = words[start + 6];
  const margin = width - words[start + words[start + 2] - 7];
  if (margin <= 0 || margin >= width)
    return;
  let p = formRuleEnd(words, start, 38, width, margin);
  if (p === void 0)
    return;
  const spans = [];
  const grid = [[], []];
  for (const [band, rule] of [39, 37].entries()) {
    const row = grid[band];
    let lines = 0;
    while (isRuledParagraph(words, p) && words[p + 4] === 143 && words[p + 6] === width && words[p + 8] === 1 && words[p + 9] === 35) {
      const count = (words[p + 5] - 7) / 4;
      if (!Number.isInteger(count) || count < 2 || count > 64 || spans.length && count !== spans.length)
        return;
      if (!isExtendedRuledParagraph(words, p, words[p + 2]) || words[p + words[p + 2] - 7] !== width - margin)
        return;
      const tag = p + 9;
      p += words[p + 2];
      if (words[p - 10] !== 35 || words[p - 9] !== 0 || words[p - 8] !== 0)
        return;
      for (let i = 0; i < count; i++) {
        const segment = tag + 4 * i;
        const left = words[p + 4], right = words[p + 5];
        const gap = words[segment + 3] - (right - left);
        if (!isRuledCell(words, p) || words[segment] !== 35 && words[segment] !== 19 || words[segment + 1] !== 0 || words[segment + 2] !== 0 || right <= left || right >= margin - 1 || gap < 0 || gap > 2 || i > 0 && left <= spans[i - 1].right)
          return;
        if (band === 0 && lines === 0)
          spans.push({ left, right });
        else if (spans[i].left !== left || spans[i].right !== right)
          return;
        const part = readFormText(words, p + 12);
        if (!part)
          return;
        row[i] ??= "";
        if (part.text)
          row[i] += (row[i] ? "<br>" : "") + part.text;
        p = part.end;
      }
      const next = emptyMarginEnd(words, p, width, margin);
      if (next === void 0)
        return;
      p = next;
      lines++;
    }
    if (!lines)
      return;
    const end = formRuleEnd(words, p, rule, width, margin);
    if (end === void 0)
      return;
    p = end;
  }
  if (grid[0].some((value) => !value))
    return;
  return { end: p, markdown: renderMarkdownTable(grid, spans.length), recovered: false };
}
function readFinalFormField(words, start) {
  const top = extendedGeometryOffset(words, start);
  if (words[top + 1] !== 23 || words[top + 5] !== 23 || words[top + 7] !== 20 || words[top + 9] !== 21 || words[top + 11] !== 20 || words[top + 13] !== 22 || words[top + 15] !== 20 || words[top + 17] !== 21 || words[top + 19] !== 20)
    return;
  const table = readRuledRows(words, start);
  if (!table || table.end !== words.length || table.rows.length < 5 || !table.extended)
    return;
  const rows = table.rows, first = rows[1], outer = rows[0], last = rows.at(-1);
  if (outer.length !== 1 || outer[0].text.trim() || first.length !== 3 || first[2].text.trim() || first[2].left !== outer[0].left || first[2].right !== outer[0].right || last.length !== 1 || last[0].text.trim() || last[0].left !== outer[0].left || last[0].right !== outer[0].right || words[top + 8] + words[top + 12] + 2 !== first[0].right - first[0].left || words[top + 16] + words[top + 20] + 2 !== first[1].right - first[1].left)
    return;
  const bottom = extendedGeometryOffset(words, table.rowStarts.at(-1));
  if (words[bottom + 1] !== 15 || words[bottom + 5] !== 21 || words[bottom + 7] !== 20 || words[bottom + 8] !== first[0].right - first[0].left || words[bottom + 9] !== 21 || words[bottom + 11] !== 20 || words[bottom + 12] !== first[1].right - first[1].left)
    return;
  const lines = rows.slice(1, -1);
  if (!lines.every((row) => row.length === 3 && !row[2].text.trim() && row.every((cell, i) => cell.left === first[i].left && cell.right === first[i].right)))
    return;
  const text = [0, 1].map((column) => lines.map((row) => row[column].text.trim()).filter(Boolean).join(" "));
  if (!text[0])
    return;
  return { end: table.end, markdown: renderMarkdownTable([["", ""], text.map(escapeTableCell)], 2), recovered: false };
}
function readFormFields(words, start) {
  const firstTag = extendedGeometryOffset(words, start);
  if (words[firstTag + 1] !== 17 || words[firstTag + 5] !== 22 || words[firstTag + 7] !== 20 || words[firstTag + 9] !== 22 || words[firstTag + 11] !== 20)
    return;
  const table = readRuledRows(words, start);
  if (!table || !table.extended || table.rows.length < 6 || table.rows[0].length !== 1)
    return;
  const margin = table.rows[0][0];
  const first = table.rows[1];
  if (margin.text.trim() || first.length !== 3 || first[2].text.trim() || first[2].left !== margin.left || first[2].right !== margin.right || words[firstTag + 8] !== first[0].right - first[0].left || words[firstTag + 12] !== first[1].right - first[1].left - 4)
    return;
  const grid = [["", ""]];
  let index = 1;
  while (index + 1 < table.rows.length) {
    const row = table.rows[index], border = table.rows[index + 1];
    if (row.length !== 3 || !row[0].text.trim() || row[2].text.trim() || !row.every((cell, i) => cell.left === first[i].left && cell.right === first[i].right) || border.length !== 1 || border[0].text.trim() || border[0].left !== margin.left || border[0].right !== margin.right)
      return;
    const tag = extendedGeometryOffset(words, table.rowStarts[index + 1]);
    const closed = words[tag + 1] === 15 && words[tag + 5] === 23 && words[tag + 7] === 20 && words[tag + 8] === first[0].right - first[0].left && words[tag + 9] === 21 && words[tag + 11] === 20 && words[tag + 12] === first[1].right - first[1].left;
    const middle = words[tag + 1] === 17 && words[tag + 5] === 23 && words[tag + 7] === 20 && words[tag + 8] === first[0].right - first[0].left && words[tag + 9] === 23 && words[tag + 11] === 20 && words[tag + 12] === first[1].right - first[1].left - 4;
    if (!closed && !middle)
      return;
    grid.push(row.slice(0, 2).map((cell) => escapeTableCell(cell.text.trim())));
    index += 2;
    if (closed) {
      const following = table.rows[index];
      if (grid.length < 3 || following?.length !== 2 || !following[0].text.trim() || following[1].text.trim() || following[0].left !== first[0].left || following[0].right !== first[1].right || following[1].left !== margin.left || following[1].right !== margin.right)
        return;
      return { end: table.rowStarts[index], markdown: renderMarkdownTable(grid, 2), recovered: false };
    }
  }
}
function readOpeningFormFields(words, start) {
  const tag = extendedGeometryOffset(words, start);
  if (words[tag + 1] !== 15 || words[tag + 5] !== 35 || words[tag + 7] !== 0 || words[tag + 9] !== 27 || words[tag + 11] !== 8 || words[tag + 13] !== 8 || words[tag + 14] !== 1)
    return;
  const table = readRuledRows(words, start, true);
  if (!table || !table.extended || table.rows.length < 8 || table.boundaries[0] !== 3 || table.boundaries[1] !== 6 || table.boundaries[2] !== 7)
    return;
  const first = table.rows[0], following = table.rows[7];
  if (first.length !== 3 || first[0].text.trim() || following.length !== 3 || following[0].text.trim() || following[0].left !== first[0].left || following[0].right !== first[0].right || following[1].left !== first[1].left || following[1].right >= first[1].right || following[2].left >= first[2].left || following[2].right !== first[2].right)
    return;
  const grid = [["", ""]];
  let begin = 0;
  for (const boundary of table.boundaries.slice(0, 3)) {
    const band = table.rows.slice(begin, boundary);
    if (!band.every((row, i) => {
      const t = extendedGeometryOffset(words, table.rowStarts[begin + i]);
      const closed = i === band.length - 1;
      const underlined = !closed && i === 0;
      return row.length === 3 && !row[0].text.trim() && row.every((cell, column) => cell.left === first[column].left && cell.right === first[column].right) && words[t + 5] === (closed ? 43 : 35) && words[t + 7] === (closed ? 8 : 0) && words[t + 8] === first[1].right - first[1].left + 1 && words[t + 9] === (closed || underlined ? 27 : 19) && words[t + 11] === (closed || underlined ? 8 : 0) && (words[t + 1] === 13 || words[t + 1] === 15 && words[t + 13] === 8 && words[t + 14] === 1) && words[t + 12] === first[2].right - first[2].left - (words[t + 1] === 15 ? 2 : 0);
    }))
      return;
    const text = [1, 2].map((column) => band.map((row) => row[column].text.trim()).filter(Boolean).join(" "));
    if (!text[0])
      return;
    grid.push(text.map(escapeTableCell));
    begin = boundary;
  }
  return { end: table.rowStarts[7], markdown: renderMarkdownTable(grid, 2), recovered: false };
}
function readMergedEntryGrid(words, start) {
  const top = extendedGeometryOffset(words, start);
  if (words[top + 1] !== 17 || words[top + 5] !== 35 || words[top + 7] !== 0 || words[top + 9] !== 27 || words[top + 11] !== 8 || words[top + 13] !== 8 || words[top + 14] !== 0 || words[top + 15] !== 8)
    return;
  const table = readRuledRows(words, start, true);
  if (!table || !table.extended || table.boundaries[0] !== 6 || table.rows.length < 7)
    return;
  const header = table.rows[0], first = table.rows[1], following = table.rows[6];
  if (header.length !== 3 || first.length !== 4 || following.length !== 3 || header[0].text.trim() || header[1].text.trim() || !header[2].text.trim() || first[0].text.trim() || first[0].left !== header[0].left || first[0].right !== header[0].right || first[1].left !== header[1].left || first[1].right !== header[1].right || first[2].left !== header[2].left || first[3].right !== header[2].right || first[3].left - first[2].right !== 2 || following[0].left !== first[0].left || following[0].right !== first[0].right || following[1].left !== first[1].left || following[1].right !== first[2].right || following[2].left !== first[3].left || following[2].right !== first[3].right)
    return;
  if (words[top + 8] !== first[1].right - first[1].left + 1 || words[top + 12] + words[top + 16] + 2 !== header[2].right - header[2].left)
    return;
  const lines = table.rows.slice(1, 6);
  if (!lines.every((row, i) => {
    const tag = extendedGeometryOffset(words, table.rowStarts[i + 1]);
    const closed = i === lines.length - 1;
    return row.length === 4 && !row[0].text.trim() && row.every((cell, column) => cell.left === first[column].left && cell.right === first[column].right) && words[tag + 1] === 23 && words[tag + 5] === (closed ? 43 : 35) && words[tag + 7] === (closed ? 8 : 0) && words[tag + 8] === first[1].right - first[1].left + 1 && words[tag + 9] === (i === 0 || closed ? 27 : 19) && words[tag + 11] === (i === 0 || closed ? 8 : 0) && words[tag + 12] === first[2].right - first[2].left && words[tag + 13] === 27 && words[tag + 15] === 8 && words[tag + 16] + words[tag + 20] + 6 === first[3].right - first[3].left && words[tag + 17] === 8 && words[tag + 18] === 0 && words[tag + 19] === 8;
  }))
    return;
  const left = lines.map((row) => row[1].text.trim()).filter(Boolean).join(" ");
  const middle = lines.map((row) => row[2].text.trim()).filter(Boolean).join(" ");
  if (!left || !middle)
    return;
  const grid = [[escapeTableCell(left), escapeTableCell(header[2].text.trim()), "\u2190M\u2190"]];
  lines.forEach((row, i) => grid.push(["\u2191M\u2191", i === 0 ? escapeTableCell(middle) : "\u2191M\u2191", escapeTableCell(row[3].text.trim())]));
  return { end: table.rowStarts[6], markdown: renderMarkdownTable(grid, 3), recovered: false };
}
function readMergedListField(words, start) {
  const top = extendedGeometryOffset(words, start);
  if (words[top + 1] !== 13 || words[top + 5] !== 35 || words[top + 7] !== 0 || words[top + 9] !== 19 || words[top + 11] !== 0)
    return;
  const table = readRuledRows(words, start, true);
  if (!table || !table.extended || table.boundaries[0] !== 5 || table.rows.length < 7)
    return;
  const first = table.rows[0], following = table.rows[5];
  if (first.length !== 3 || first[0].text.trim() || following.length !== 5 || following[0].left !== first[0].left || following[0].right !== first[0].right || following[1].left !== first[1].left || following[1].right !== first[1].right || following[2].left !== first[2].left || following[4].right !== first[2].right || words[top + 8] !== first[1].right - first[1].left + 1 || words[top + 12] !== first[2].right - first[2].left)
    return;
  const lines = table.rows.slice(0, 5);
  if (!lines.every((row, i) => {
    const tag = extendedGeometryOffset(words, table.rowStarts[i]);
    const closed = i === lines.length - 1;
    return row.length === 3 && !row[0].text.trim() && row.every((cell, column) => cell.left === first[column].left && cell.right === first[column].right) && row[2].text.trim() && words[tag + 1] === (closed ? 15 : 13) && words[tag + 5] === (closed ? 43 : 35) && words[tag + 7] === (closed ? 8 : 0) && words[tag + 8] === first[1].right - first[1].left + 1 && words[tag + 9] === (closed ? 27 : 19) && words[tag + 11] === (closed ? 8 : 0) && words[tag + 12] === first[2].right - first[2].left - (closed ? 2 : 0) && (!closed || words[tag + 13] === 8 && words[tag + 14] === 1);
  }))
    return;
  const label = lines.map((row) => row[1].text.trim()).filter(Boolean).join(" ");
  if (!label)
    return;
  const contents = lines.map((row) => row[2].text.trim()).join("\n");
  const grid = [["", ""], [escapeTableCell(label), escapeTableCell(contents)]];
  return { end: table.rowStarts[5], markdown: renderMarkdownTable(grid, 2), recovered: false };
}
function readFormFooter(words, start) {
  const top = extendedGeometryOffset(words, start);
  if (words[top + 1] !== 21 || words[top + 5] !== 35 || words[top + 7] !== 0 || ![9, 13, 17].every((offset) => words[top + offset] === 19 && words[top + offset + 2] === 0))
    return;
  const table = readRuledRows(words, start, true);
  if (!table || !table.extended || table.rows.length !== 3)
    return;
  const [first, second, border] = table.rows;
  if (first.length !== 5 || second.length !== 5 || border.length !== 1 || first[0].text.trim() || second[0].text.trim() || border[0].text.trim() || !second.every((cell, i) => cell.left === first[i].left && cell.right === first[i].right) || border[0].left !== first[0].left || border[0].right !== first[0].right || first.slice(1).filter((cell) => cell.text.trim()).length + second.slice(1).filter((cell) => cell.text.trim()).length < 2)
    return;
  const middle = extendedGeometryOffset(words, table.rowStarts[1]);
  const bottom = extendedGeometryOffset(words, table.rowStarts[2]);
  if (words[middle + 1] !== 21 || words[middle + 5] !== 35 || words[middle + 7] !== 0 || ![9, 13, 17].every((offset) => words[middle + offset] === 19 && words[middle + offset + 2] === 0) || words[bottom + 1] !== 23 || words[bottom + 5] !== 37 || words[bottom + 7] !== 20 || ![9, 13, 17].every((offset) => words[bottom + offset] === 21 && words[bottom + offset + 2] === 20) || !first.slice(1).every((cell, i) => {
    const width = cell.right - cell.left;
    const offset = 8 + i * 4;
    return words[top + offset] === width + (i === 0 ? 1 : 0) && words[middle + offset] === words[top + offset] && words[bottom + offset] === width + (i === 0 ? 1 : i === 3 ? -2 : 0);
  }) || words[bottom + 21] !== 20 || words[bottom + 22] !== 1)
    return;
  const fields = first.slice(1).map((cell, i) => escapeTableCell([cell.text.trim(), second[i + 1].text.trim()].filter(Boolean).join(" ")));
  return { end: table.end, markdown: renderMarkdownTable([fields], 4), recovered: false };
}
function readSegmentedHeaderGrid(words, start) {
  const tag = extendedGeometryOffset(words, start);
  if (words[tag + 1] !== 17 || words[tag + 7] !== 36 || words[tag + 9] !== 20)
    return;
  const table = readRuledRows(words, start, true);
  if (!table || !table.extended || table.rows.length < 9)
    return;
  const rows = table.rows;
  const margin = rows[0][0];
  const isMargin = (row) => row.length === 1 && !row[0].text.trim() && row[0].left === margin.left && row[0].right === margin.right;
  const group = rows[1], labels = rows[3];
  if (!isMargin(rows[0]) || !isMargin(rows[2]) || group.length !== 3 || labels.length !== 6 || group[0].text.trim() || !labels.slice(1).every((cell) => cell.text.trim()) || group[0].left !== margin.left || group[0].right !== margin.right || group[1].left !== labels[1].left || group[1].right !== labels[2].right || group[2].left !== labels[3].left || group[2].right !== labels[5].right || !group.slice(1).every((cell) => cell.text.trim()))
    return;
  const top = extendedGeometryOffset(words, table.rowStarts[0]);
  const middle = extendedGeometryOffset(words, table.rowStarts[2]);
  if (words[top + 1] !== 17 || words[top + 7] !== 36 || words[top + 9] !== 20 || words[top + 13] !== 20 || words[top + 10] !== group[1].right - group[1].left || words[top + 14] !== group[2].right - group[2].left - 2 || words[middle + 1] !== 29 || words[middle + 7] !== 36 || ![9, 13, 17, 21, 25].every((offset) => words[middle + offset] === 20) || !labels.slice(1).every((cell, i) => words[middle + 10 + i * 4] === cell.right - cell.left - (i === 4 ? 2 : 0)))
    return;
  const grid = [
    [escapeTableCell(group[1].text.trim()), "\u2190M\u2190", escapeTableCell(group[2].text.trim()), "\u2190M\u2190", "\u2190M\u2190"],
    labels.slice(1).map((cell) => escapeTableCell(cell.text.trim()))
  ];
  let index = 4;
  while (index + 1 < rows.length && isMargin(rows[index])) {
    const line = rows[index + 1];
    if (line.length !== labels.length || !line.every((cell, i) => cell.left === labels[i].left && cell.right === labels[i].right) || line[0].text.trim())
      break;
    const rule = extendedGeometryOffset(words, table.rowStarts[index]);
    if (words[rule + 1] !== 29 || words[rule + 7] !== 36 || ![9, 13, 17, 21, 25].every((offset) => words[rule + offset] === 20) || words[rule + 8] + words[rule + 10] !== labels[1].right - labels[1].left || !labels.slice(2).every((cell, i) => words[rule + 14 + i * 4] === cell.right - cell.left - (i === 3 ? 2 : 0)))
      return;
    grid.push(line.slice(1).map((cell) => escapeTableCell(cell.text.trim())));
    index += 2;
  }
  if (grid.length < 4 || !rows[index] || !isMargin(rows[index]) || !rows[index + 1])
    return;
  const bottom = extendedGeometryOffset(words, table.rowStarts[index]);
  if (words[bottom + 1] !== 33 || words[bottom + 7] !== 36 || ![9, 13, 17, 21, 25, 29].every((offset) => words[bottom + offset] === 20) || words[bottom + 8] + words[bottom + 10] !== labels[1].right - labels[1].left || words[bottom + 14] + words[bottom + 18] + 2 !== labels[2].right - labels[2].left || !labels.slice(3).every((cell, i) => words[bottom + 22 + i * 4] === cell.right - cell.left - (i === 2 ? 2 : 0)))
    return;
  return { end: table.rowStarts[index + 1], markdown: renderMarkdownTable(grid, 5), recovered: false };
}
function readPrefixedTwoColumnForm(words, start) {
  const table = readRuledRows(words, start);
  if (!table || table.rows.length < 7)
    return;
  const outer = table.rows[0];
  const first = table.rows[1];
  if (outer.length !== 1 || outer[0].text.trim() || first.length !== 3 || first[0].text.trim() || outer[0].left !== 0 || first[0].left !== 0 || first[0].right - first[0].left > 2 || first[1].left - first[0].right !== 2 || first[2].left - first[1].right !== 2 || outer[0].right - first[2].right !== 2)
    return;
  const top = extendedGeometryOffset(words, table.rowStarts[0]);
  const startsWithRule = words[top + 1] === 9 && words[top + 5] === 8 && words[top + 6] === outer[0].right - 7 && words[top + 7] === 8 && words[top + 8] === 1 && table.boundaries[0] === 1;
  const continuesOnPage = words[top + 1] === 7 && words[top + 5] === 8 && words[top + 6] === outer[0].right - 5 && table.boundaries[0] > 1;
  if (!startsWithRule && !continuesOnPage)
    return;
  const grid = [["", ""]];
  let end = 1;
  for (const boundary of table.boundaries.slice(startsWithRule ? 1 : 0)) {
    const band = table.rows.slice(end, boundary);
    if (!band.length || !band.every((row, index) => {
      const tag = extendedGeometryOffset(words, table.rowStarts[end + index]);
      const closed = index === band.length - 1;
      const style = closed ? 27 : 19;
      const line = closed ? 8 : 0;
      const rightWidth = first[2].right - first[2].left;
      const hasEndStyle = closed && words[tag + 1] === 15 && words[tag + 13] === 8 && words[tag + 14] === 1;
      if (!closed && row.length === 2 && row.every((cell) => !cell.text.trim()) && row[0].left === first[1].left + 2 && row[0].right === first[1].right && row[1].left === first[2].left && row[1].right === first[2].right && words[tag + 1] === 15 && words[tag + 5] === 36 && words[tag + 7] === 39 && words[tag + 8] === 0 && words[tag + 9] === 0 && words[tag + 10] === first[1].right - first[1].left && words[tag + 11] === 19 && words[tag + 12] === 0 && words[tag + 13] === 0 && words[tag + 14] === rightWidth)
        return true;
      const aligned = row.length === 3 && !row[0].text.trim() && row.every((cell, column) => cell.left === first[column].left && cell.right === first[column].right);
      const splitRule = closed && words[tag + 1] === 17 && words[tag + 5] === 27 && words[tag + 7] === 8 && words[tag + 9] === 8 && words[tag + 10] === 0 && words[tag + 11] === 8 && words[tag + 8] + words[tag + 12] + 2 === first[1].right - first[1].left && words[tag + 13] === 27 && words[tag + 15] === 8 && words[tag + 16] === rightWidth;
      if (aligned && splitRule)
        return true;
      return aligned && (words[tag + 1] === 13 || hasEndStyle) && words[tag + 5] === style && words[tag + 7] === line && words[tag + 8] === first[1].right - first[1].left && words[tag + 9] === style && words[tag + 11] === line && words[tag + 12] === rightWidth - (hasEndStyle ? 2 : 0);
    }))
      break;
    const text = [1, 2].map((column) => band.map((row) => row.length === 3 ? row[column].text.trim() : "").filter(Boolean).join(" "));
    if (!text[0])
      return;
    grid.push(text.map(escapeTableCell));
    end = boundary;
  }
  if (grid.length < 4)
    return;
  if (end === table.rows.length && continuesOnPage) {
    const paragraph = table.end;
    const next = paragraph + words[paragraph + 2] + 1;
    const cell = next + words[next + 2];
    if (words[paragraph] !== 28 || words[paragraph + 1] !== 16 || words[paragraph + words[paragraph + 2]] !== 10 || words[next] !== 28 || words[next + 1] !== 16)
      return;
    const nextGrid = isRuledParagraph(words, next) && isRuledCell(words, cell) && words[cell + 4] === outer[0].left && words[cell + 5] === outer[0].right;
    const nextText = words[cell] >= 32;
    if (!nextGrid && !nextText)
      return;
    return { end: table.end, markdown: renderMarkdownTable(grid, 2), recovered: false };
  }
  if (end === table.rows.length || table.rows[end].length !== 1 || table.rows[end][0].text.trim() || table.rows[end][0].left !== outer[0].left || table.rows[end][0].right !== outer[0].right)
    return;
  return { end: table.rowStarts[end], markdown: renderMarkdownTable(grid, 2), recovered: false };
}
function readPrefixedFormWithoutMargin(words, start) {
  const table = readRuledRows(words, start);
  if (!table || table.rows.length < 7 || table.boundaries[0] !== 1 || table.boundaries.at(-1) !== table.rows.length)
    return;
  const outer = table.rows[0], first = table.rows[1];
  if (outer.length !== 1 || outer[0].text.trim() || outer[0].left !== 0 || first.length !== 2 || first[0].left !== 2 || first[1].left - first[0].right !== 2 || outer[0].right - first[1].right !== 2)
    return;
  const top = extendedGeometryOffset(words, table.rowStarts[0]);
  if (words[top + 1] !== 11 || words[top + 5] !== 8 || words[top + 6] !== outer[0].right - 8 || words[top + 7] !== 8 || words[top + 8] !== 1 || words[top + 9] !== 8 || words[top + 10] !== 2)
    return;
  const grid = [["", ""]];
  let begin = 1;
  for (const boundary of table.boundaries.slice(1)) {
    const band = table.rows.slice(begin, boundary);
    if (!band.length || !band.every((row, index) => {
      const tag = extendedGeometryOffset(words, table.rowStarts[begin + index]);
      const closed = index === band.length - 1;
      const style = closed ? 27 : 19;
      const rule = closed ? 8 : 0;
      return row.length === 2 && row.every((cell, i) => cell.left === first[i].left && cell.right === first[i].right) && words[tag + 1] === (closed ? 17 : 13) && words[tag + 5] === style && words[tag + 7] === rule && words[tag + 8] === first[0].right - first[0].left && words[tag + 9] === style && words[tag + 11] === rule && words[tag + 12] === first[1].right - first[1].left - (closed ? 5 : 0) && (!closed || words[tag + 13] === 8 && words[tag + 14] === 1 && words[tag + 15] === 8 && words[tag + 16] === 2);
    }))
      return;
    const text = [0, 1].map((column) => band.map((row) => row[column].text.trim()).filter(Boolean).join(" "));
    if (!text[0])
      return;
    grid.push(text.map(escapeTableCell));
    begin = boundary;
  }
  if (grid.length < 4 || begin !== table.rows.length)
    return;
  return { end: table.end, markdown: renderMarkdownTable(grid, 2), recovered: false };
}
function readPrefixedGrid(words, start) {
  const table = readRuledRows(words, start);
  if (!table || table.rows.length < 7 || table.rows.length % 2 !== 1 || table.rows[0].length !== 1 || table.rows[0][0].text.trim())
    return;
  const top = extendedGeometryOffset(words, table.rowStarts[0]);
  const outer = table.rows[0][0];
  if (outer.left !== 0 || outer.right !== words[top + 2] || words[top + 1] !== 11 || words[top + 5] !== 8 || words[top + 6] !== outer.right - 6 || words[top + 7] !== 8 || words[top + 8] !== 1 || words[top + 9] !== 8)
    return;
  const rows = table.rows.slice(1);
  const spans = rows[0];
  if (spans.length !== 3 || !rows.every((row) => row.length === 3 && row.every((cell, i) => cell.left === spans[i].left && cell.right === spans[i].right)))
    return;
  const grid = [["", "", ""]];
  let parentStarted = false;
  for (let i = 0; i < rows.length; i += 2) {
    const first = rows[i], second = rows[i + 1];
    const a = extendedGeometryOffset(words, table.rowStarts[i + 1]);
    const b = extendedGeometryOffset(words, table.rowStarts[i + 2]);
    const width = spans.map((cell) => cell.right - cell.left);
    if (words[a + 1] !== 17 || words[b + 1] !== 21 || !width.every((value, column) => words[a + 5 + column * 4] === 19 && words[a + 7 + column * 4] === 0 && words[a + 8 + column * 4] === value) || words[b + 9] !== 27 || words[b + 11] !== 8 || words[b + 12] !== width[1] || words[b + 13] !== 27 || words[b + 15] !== 8 || words[b + 16] !== width[2] - 3 || words[b + 17] !== 8 || words[b + 18] !== 1 || words[b + 19] !== 8 || !first[1].text.trim() || second[1].text.trim())
      return;
    const label = [first[0].text, second[0].text].join("").replace(/\n/g, "").trim();
    if (label && parentStarted)
      return;
    if (label)
      parentStarted = true;
    else if (!parentStarted)
      return;
    grid.push([
      label || "\u2191M\u2191",
      first[1].text.trim(),
      [first[2].text.trim(), second[2].text.trim()].filter(Boolean).join(" ")
    ].map(escapeTableCell));
    if (words[b + 5] === 27 && words[b + 7] === 8 && words[b + 8] === width[0])
      parentStarted = false;
    else if (words[b + 5] !== 19 || words[b + 7] !== 0 || words[b + 8] !== width[0])
      return;
  }
  if (parentStarted)
    return;
  return { end: table.end, markdown: renderMarkdownTable(grid, 3), recovered: false };
}
function readRuledTable(words, start) {
  const prefixed = words[start + 4] === 2 && words[start + 5] === 3 && words[start + 7] === 76;
  if (prefixed)
    return readPrefixedTwoColumnForm(words, start) ?? readPrefixedFormWithoutMargin(words, start) ?? readPrefixedGrid(words, start);
  const finalField = readFinalFormField(words, start);
  if (finalField)
    return finalField;
  const fields = readFormFields(words, start);
  if (fields)
    return fields;
  const openingFields = readOpeningFormFields(words, start);
  if (openingFields)
    return openingFields;
  const mergedEntries = readMergedEntryGrid(words, start);
  if (mergedEntries)
    return mergedEntries;
  const mergedList = readMergedListField(words, start);
  if (mergedList)
    return mergedList;
  const footer = readFormFooter(words, start);
  if (footer)
    return footer;
  const segmented = readSegmentedHeaderGrid(words, start);
  if (segmented)
    return segmented;
  if (words[start + 4] === 143 && words[start + 9] === 38) {
    const form = readInsetForm(words, start);
    if (form)
      return form;
  }
  const table = readRuledRows(words, start);
  if (!table)
    return;
  let mergedBands = false;
  let rows = table.extended ? restoreSplitBlankFields(table.rows, table.boundaries) : table.rows;
  if (table.extended && rows.length >= 8 && rows[0].length === 2 && rows[0].every((cell) => !cell.text.trim())) {
    const separators = rows.flatMap((row, i) => row.length === 2 && row.every((cell) => !cell.text.trim()) ? [i] : []);
    const data = rows.find((row) => row.length === 6);
    const hasHorizontalRules = data && separators.every((index, position) => {
      const tag = extendedGeometryOffset(words, table.rowStarts[index]);
      const style = position === 0 ? 22 : position === separators.length - 1 ? 21 : 23;
      const widths = [
        data[1].right - data[1].left,
        data[2].right - data[2].left,
        data[3].right - data[3].left - 2,
        data[4].right - data[4].left
      ];
      const offsets = [5, 9, 13, 19];
      return words[tag + 1] === 25 && words[tag + 2] === data[5].right && offsets.every((offset, i) => words[tag + offset] === style && words[tag + offset + 1] === 0 && words[tag + offset + 2] === 20 && words[tag + offset + 3] === widths[i]) && words[tag + 17] === 20 && words[tag + 18] === 1;
    });
    if (data && hasHorizontalRules && separators.length >= 3 && separators[0] === 0 && separators.at(-1) === rows.length - 1 && !data[0].text.trim() && !data[5].text.trim() && rows.every((row) => row.length === 2 ? row.every((cell, i) => cell.left === data[i === 0 ? 0 : 5].left && cell.right === data[i === 0 ? 0 : 5].right && !cell.text.trim()) : row.length >= 3 && row.every((cell) => data.some((span) => span.left === cell.left && span.right === cell.right)) && row[0].left === data[0].left && row.at(-1).right === data[5].right && !row[0].text.trim() && !row.at(-1).text.trim()) && separators.slice(1).every((position, i) => {
      const band = rows.slice(separators[i] + 1, position);
      const populated = data.slice(1, 5).filter((span) => band.some((row) => row.some((cell) => cell.left === span.left && cell.text.trim())));
      return band.length >= 2 && populated.length >= 2;
    })) {
      const merged = separators.slice(1).map((position, i) => data.slice(1, 5).map((cell, column) => ({
        ...cell,
        text: rows.slice(separators[i] + 1, position).map((row) => row.find((item) => item.left === data[column + 1].left)?.text.trim() ?? "").filter(Boolean).join(" ")
      })));
      rows = [data.slice(1, 5).map((cell) => ({ ...cell, text: "" })), ...merged];
      mergedBands = true;
    }
  }
  const gridBoundaries = mergedBands ? [] : table.boundaries;
  joinVerticalLabels(rows, gridBoundaries);
  let reconstructed = reconstructGrid(rows, table.extended, gridBoundaries);
  let end = table.end;
  if (!reconstructed && table.extended && !mergedBands) {
    const split = table.boundaries[0];
    const first = rows[0], next = rows[split];
    if (split >= 3 && next?.length >= 4 && first.length >= 4 && first[0].left === next[0].left && first.at(-1).right === next.at(-1).right && next.slice(1).filter((cell) => !first.some((other) => other.left === cell.left)).length >= 3) {
      reconstructed = reconstructGrid(rows.slice(0, split), true);
      end = table.rowStarts[split];
    }
  }
  if (!reconstructed && table.extended && !mergedBands) {
    for (const split of table.boundaries) {
      const band = rows.slice(split, split + 3);
      if (split < 3 || band.length !== 3 || !table.boundaries.includes(split + 3))
        continue;
      const [label, ...blanks] = band;
      const span = label[0];
      if (label.length !== 1 || !span.text.trim() || !blanks.every((line) => line.length === 1 && !line[0].text.trim() && line[0].left === span.left && line[0].right === span.right))
        continue;
      const before = rows.slice(0, split);
      if (!before.every((line) => line.length >= 2 && line[0].left === span.left && line.at(-1).right === span.right))
        continue;
      reconstructed = reconstructGrid(before, true);
      if (reconstructed) {
        end = table.rowStarts[split];
        break;
      }
    }
  }
  if (!reconstructed && table.extended) {
    const first = rows[0];
    if (first?.length === 4 && rows[1] && !first[0].text.trim() && !first[3].text.trim() && first[0].right - first[0].left <= 4 && first[3].right - first[3].left <= 4 && first[1].text.trim() && first[2].text.trim()) {
      const divider = rows[1];
      const rule = extendedGeometryOffset(words, table.rowStarts[1]);
      const hasDivider = divider?.length === 2 && divider.every((cell, index) => {
        const margin = first[index === 0 ? 0 : 3];
        return cell.left === margin.left && cell.right === margin.right && !cell.text.trim();
      }) && words[rule + 1] >= 17 && words[rule + 9] === 23 && words[rule + 11] === 20 && words[rule + 13] === 23 && words[rule + 15] === 20;
      const dataStart = 2;
      let split = dataStart;
      while (split < rows.length && rows[split].length === 4 && rows[split].every((cell, index) => cell.left === first[index].left && cell.right === first[index].right && !cell.text.trim()))
        split++;
      const next = rows[split];
      if (hasDivider && split - dataStart >= 2 && next?.length === 1 && !next[0].text.trim() && next[0].left === first[3].left && next[0].right === first[3].right) {
        reconstructed = reconstructGrid([first, ...rows.slice(dataStart, split)].map((row) => row.slice(1, 3)), true);
        end = table.rowStarts[split];
      }
    }
  }
  if (!reconstructed)
    return;
  return {
    end,
    recovered: table.firstRecoveredRow !== void 0 && table.rowStarts[table.firstRecoveredRow] < end,
    markdown: renderMarkdownTable(reconstructed.grid, reconstructed.columnCount)
  };
}

// dist/markdown-renderer.js
function styleTags(flags) {
  if (!(flags & 2147483648))
    return [];
  const tags = [];
  const bold = flags >>> 26 & 3;
  const italic = flags >>> 28 & 3;
  if (bold === 1 || bold === 2)
    tags.push("strong");
  if (italic === 1 || italic === 2)
    tags.push("em");
  if (flags & 16)
    tags.push("ins");
  if (flags & 64)
    tags.push("del");
  return tags;
}
function escapeRubyText(text) {
  return text.replace(/[&<>`*_~]/g, (char) => `&#${char.charCodeAt(0)};`);
}
function renderMarkdown(words, options = {}) {
  return renderText(words, options);
}
function renderPlainText(words) {
  return renderText(words, { escapeMarkdown: false });
}
function renderText(words, { escapeMarkdown = true, styles, imagePaths, figureLines, notes, table, warnings }) {
  let out = "", hide = false;
  let prefix = "";
  let linkPending = false;
  let hasUnrenderedRuledCell = false;
  let recoveredRuledCell = false;
  let standaloneCell;
  const usedNotes = /* @__PURE__ */ new Map();
  let openTags = [];
  function flushPrefix() {
    if (!prefix)
      return;
    out += "" + prefix + "";
    prefix = "";
  }
  function closeStyles() {
    for (const tag of openTags.reverse())
      out += `</${tag}>`;
    openTags = [];
  }
  for (let i = 0; i < words.length; i++) {
    const c = words[i];
    if (c === 28) {
      const cls = words[i + 1];
      const len = words[i + 2];
      const comment = notes?.size ? readCommentReference(words, i) : void 0;
      const noteText = comment && notes?.get(comment.id);
      if (comment && noteText !== void 0) {
        closeStyles();
        usedNotes.set(comment.id, noteText);
        out += `[^comment-${comment.id + 1}]`;
        i = comment.end - 1;
        continue;
      }
      if (table?.offset === i) {
        closeStyles();
        out += `
${table.markdown.trimEnd().replaceAll("\n", "\x07")}
`;
      } else if (escapeMarkdown && figureLines?.has(i)) {
        closeStyles();
        out += out.endsWith("\u2500\u2500\u2500") ? "\u3000\u2500\u2500\u2500" : "\u2500\u2500\u2500";
      } else if (escapeMarkdown && isEmbeddedReference(words, i)) {
        const path = imagePaths?.get(words[i + 8]);
        if (path) {
          closeStyles();
          out += `![](${path})`;
        }
      }
      if (escapeMarkdown && !hide) {
        const ruby = readRuby(words, i);
        if (ruby) {
          flushPrefix();
          closeStyles();
          out += `<ruby>${escapeRubyText(ruby.base)}<rt>${escapeRubyText(ruby.reading)}</rt></ruby>`;
          i = ruby.end - 1;
          continue;
        }
      }
      if (escapeMarkdown && isHyperlinkStart(words, i))
        linkPending = true;
      if (escapeMarkdown && linkPending) {
        const link = readHyperlink(words, i);
        if (link) {
          const label = escapeMarkdownText(link.label);
          const target = link.target;
          flushPrefix();
          closeStyles();
          if (/^https?:\/\//i.test(target)) {
            const safe = encodeURI(target).replace(/[()]/g, (c2) => c2 === "(" ? "%28" : "%29");
            out += `[${label}](${safe})`;
          } else {
            out += `${label}`;
          }
          i = link.end - 1;
          linkPending = false;
          continue;
        }
      }
      const hidden = readVisibilityChange(words, i);
      if (hidden !== void 0) {
        hide = hidden;
        i += len - 1;
        continue;
      }
      if (!len || i + len > words.length || words[i + len - 1] !== 31) {
        if (!isRecoverableRuledCell(words, i))
          throw new Error("Unsupported or malformed text record");
        recoveredRuledCell = true;
        hasUnrenderedRuledCell = true;
        i += len - 1;
        continue;
      }
      if (escapeMarkdown && isRuledParagraph(words, i)) {
        const table2 = readRuledTable(words, i);
        if (table2) {
          closeStyles();
          if (table2.recovered)
            recoveredRuledCell = true;
          out += `
${table2.markdown.replaceAll("\n", "\x07")}
`;
          i = table2.end - 1;
          continue;
        }
      }
      if (escapeMarkdown && isRuledCell(words, i) && i !== standaloneCell && !isEmptyRuledBoundary(words, i)) {
        hasUnrenderedRuledCell = true;
      }
      if (escapeMarkdown && cls === 16) {
        standaloneCell = standaloneRuledLineCell(words, i);
        linkPending = false;
        const { style, listType, level } = readParagraphAttributes(words, i, i + len - 4);
        prefix = listType >= 0 && listType <= 2 && level > 0 && level <= 10 ? "    ".repeat(level - 1) + (listType === 1 ? "1. " : "- ") : style >= 1 && style <= 6 ? "#".repeat(style) + " " : "";
      }
      i += len - 1;
      continue;
    }
    if (isTextFieldEnd(words, i)) {
      hide = false;
      i += 4;
      continue;
    }
    if (hide)
      continue;
    if (c === 10 || c === 14 || c === 12) {
      closeStyles();
      out += escapeMarkdown ? String.fromCharCode(c) : "\n";
      prefix = "";
    } else if (c === 9) {
      out += "	";
    } else if (c >= 32) {
      flushPrefix();
      const nextTags = styles ? styleTags(styles[i] ?? 0) : [];
      if (nextTags.join() !== openTags.join()) {
        closeStyles();
        for (const tag of nextTags)
          out += `<${tag}>`;
        openTags = nextTags;
      }
      out += String.fromCharCode(c);
    }
  }
  closeStyles();
  if (!escapeMarkdown)
    return out.replace(/\r/g, "").replace(/\n*$/, "") + "\n";
  if (recoveredRuledCell) {
    warnings?.push("Recovered text after a ruled cell with a damaged closing marker; check against the source.");
  }
  if (hasUnrenderedRuledCell) {
    warnings?.push("Some ruled table cells were emitted as text; check table structure and reading order.");
  }
  return renderBlocks(out, usedNotes);
}
function renderBlockBody(body) {
  return body.split(/[\f\u000e]/).map((segment) => {
    const fragments = segment.split(/(\u0003<\/?(?:strong|em|ins|del)>\u0004|\u0005[^\u0006]*\u0006)/);
    const text = fragments.map((fragment) => {
      if (/^[\u0003\u0005]/.test(fragment))
        return fragment.slice(1, -1);
      return escapeMarkdownText(fragment);
    }).join("");
    return text.replace(/^(\s*)(#{1,6}\s|>\s|[-+*]\s|\d+[.)]\s)/, "$1\\$2");
  }).join("\n");
}
function renderBlocks(out, usedNotes) {
  const lines = out.replace(/\r/g, "").split("\n");
  const result = [];
  let previousList = false;
  for (const line of lines) {
    const match = line.match(/^\u0001([^\u0002]*)\u0002/);
    const prefix = match?.[1] ?? "";
    const body = renderBlockBody(line.slice(match?.[0].length ?? 0));
    const list = prefix.endsWith("- ") || prefix.endsWith("1. ");
    if (body.trim()) {
      if (result.length && !(previousList && list))
        result.push("");
      result.push(prefix + body.replaceAll("<strong>", "**").replaceAll("</strong>", "**").replaceAll("<em>", "*").replaceAll("</em>", "*").replaceAll("<del>", "~~").replaceAll("</del>", "~~"));
      previousList = list;
    }
  }
  if (usedNotes.size) {
    result.push("");
    for (const [id, noteText] of usedNotes) {
      const text = escapeMarkdownText(noteText).replace(/\n/g, "\n    ");
      result.push(`[^comment-${id + 1}]: ${text}`);
    }
  }
  return result.join("\n").replaceAll("\x07", "\n") + "\n";
}

// dist/notes.js
var import_cfb2 = __toESM(require_cfb(), 1);

// dist/binary.js
function u32(b, p) {
  if (p < 0 || p + 4 > b.length)
    throw new Error("Truncated JTD stream");
  return b.readUInt32BE(p);
}

// dist/notes.js
function readNotes(file) {
  const notes = /* @__PURE__ */ new Map();
  const stream = import_cfb2.default.find(file, "/Note")?.content;
  if (!stream)
    return notes;
  const bytes = Buffer.from(stream);
  if (bytes.length < 10 || u32(bytes, 0) !== 131074)
    return notes;
  const count = bytes.readUInt16BE(8);
  let offset = 10;
  for (let index = 0; index < count && offset + 154 <= bytes.length; index++) {
    const id = bytes.readUInt16BE(offset);
    const end = offset + 6 + u32(bytes, offset + 2);
    const textStart = offset + 154;
    if (end < textStart || end > bytes.length)
      break;
    const units = u32(bytes, offset + 149);
    if (u32(bytes, offset + 141) === 227 && u32(bytes, offset + 145) === 45 && units <= (end - textStart) / 2) {
      const text = bytes.toString("utf16le", textStart, textStart + units * 2).replace(/\r\n?/g, "\n").trim().replace(/[\u0000-\u0009\u000b-\u001f]/g, "");
      if (text)
        notes.set(id, text);
    }
    offset = end;
  }
  return notes;
}

// dist/text-boxes.js
var import_cfb3 = __toESM(require_cfb(), 1);

// dist/text-stream.js
function signature(b, s) {
  return b.subarray(0, 8).toString("ascii") === s;
}
function unpack(source) {
  if (!signature(source, "SsmgV.01"))
    throw new Error("Unsupported DocumentText format");
  const headerSize = 20;
  const entrySize = 20;
  const partCount = u32(source, 8);
  const blockSize = u32(source, 12);
  const blockCount = u32(source, 16);
  if (blockSize !== 256 || partCount > 65536 || blockCount > Math.floor((source.length - headerSize) / blockSize)) {
    throw new Error("Invalid block store");
  }
  let offset = headerSize + blockCount * blockSize;
  const parts = [];
  for (let index = 0; index < partCount; index++) {
    const id = u32(source, offset);
    const byteLength = u32(source, offset + 8);
    const referenceCount = u32(source, offset + 12);
    const repeatedCount = u32(source, offset + 16);
    offset += entrySize;
    if (id >= partCount || parts[id] || referenceCount !== repeatedCount || referenceCount > blockCount || byteLength > referenceCount * blockSize || offset + referenceCount * 4 > source.length) {
      throw new Error("Invalid block directory");
    }
    const chunks = [];
    for (let reference = 0; reference < referenceCount; reference++, offset += 4) {
      const block = u32(source, offset);
      if (block >= blockCount)
        throw new Error("Invalid block reference");
      const start = headerSize + block * blockSize;
      chunks.push(source.subarray(start, start + blockSize));
    }
    parts[id] = Buffer.concat(chunks).subarray(0, byteLength);
  }
  if (!parts[0])
    throw new Error("Missing text stream");
  return parts;
}
function* readPieces(parts) {
  const directory = parts[0];
  const count = u32(directory, 8);
  if (count > (directory.length - 12) / 8)
    throw new Error("Invalid piece list");
  for (let index = 0; index < count; index++) {
    const offset = 12 + index * 8;
    const wordCount = u32(directory, offset);
    const source = parts[u32(directory, offset + 4)];
    if (!source)
      throw new Error("Missing text piece");
    yield { source, wordCount };
  }
}
function textUnits(parts) {
  const first = parts[0];
  const words = [];
  function append(source, start, wordCount) {
    if (wordCount > (source.length - start) / 2)
      throw new Error("Truncated text");
    for (let index = 0; index < wordCount; index++) {
      words.push(source.readUInt16BE(start + index * 2));
    }
  }
  if (signature(first, "TextV.01")) {
    append(first, 12, u32(first, 8));
  } else if (signature(first, "QLSTV.01")) {
    for (const { source, wordCount } of readPieces(parts))
      append(source, 0, wordCount);
  } else {
    throw new Error("Unsupported text format");
  }
  return words;
}
function readCharacterStyles(parts, wordCount) {
  const source = parts[0];
  if (signature(source, "TextV.01"))
    return readPieceStyles(source, 12, wordCount);
  if (!signature(source, "QLSTV.01"))
    return;
  const styles = [];
  for (const piece of readPieces(parts)) {
    const pieceStyles = readPieceStyles(piece.source, 0, piece.wordCount);
    if (!pieceStyles)
      return;
    for (const flags of pieceStyles)
      styles.push(flags);
  }
  return styles.length === wordCount ? styles : void 0;
}
function readPieceStyles(source, textOffset, wordCount) {
  let offset = textOffset + wordCount * 2;
  const styles = [];
  let flags = 0;
  while (offset < source.length && styles.length < wordCount) {
    const event = source[offset++];
    if (event === 0) {
      if (offset + 4 > source.length)
        return;
      const count = source.readUInt32BE(offset);
      offset += 4;
      if (count > wordCount - styles.length)
        return;
      for (let i = 0; i < count; i++)
        styles.push(flags);
    } else if (event === 254) {
      while (offset < source.length && source[offset] !== 255) {
        if (offset + 2 > source.length)
          return;
        const id = source[offset++], length = source[offset++];
        if (offset + length > source.length)
          return;
        if (id === 20 && length === 4)
          flags = source.readUInt32BE(offset);
        offset += length;
      }
      if (offset + 2 > source.length || source[offset] !== 255 || source[offset + 1] !== 0)
        return;
      offset += 2;
      styles.push(flags);
    } else
      return;
  }
  return styles.length === wordCount ? styles : void 0;
}

// dist/text-boxes.js
function readTextFrames(file) {
  const frames = [];
  for (const record of frameRecords(file)) {
    if (record.readUInt16BE(8) !== 2 || record.length < 42)
      continue;
    frames.push({
      index: record.readUInt32BE(4),
      x: record.readInt32BE(26),
      y: record.readInt32BE(30),
      width: record.readUInt32BE(34),
      height: record.readUInt32BE(38)
    });
  }
  return frames;
}
function extractBoxTexts(file) {
  const entry = import_cfb3.default.find(file, "/LayoutBoxText");
  if (!entry?.content)
    return [];
  return unpack(Buffer.from(entry.content)).map((part) => {
    if (!part || !signature(part, "TextV.01"))
      return "";
    return renderPlainText(textUnits([part])).trim();
  });
}
function renderBoxGrid(texts, frames) {
  if (texts.length < 3 || texts.length !== frames.length || texts[0] !== "")
    return;
  const parent = frames[0];
  const cells = frames.slice(1).map((frame, index) => ({ ...frame, text: texts[index + 1] }));
  if (cells.some((cell) => !cell.width || !cell.height || cell.x < 0 || cell.y < 0 || cell.x + cell.width > parent.width || cell.y + cell.height > parent.height))
    return;
  const xs = [...new Set(cells.flatMap((cell) => [cell.x, cell.x + cell.width]))].sort((a, b) => a - b);
  const ys = [...new Set(cells.flatMap((cell) => [cell.y, cell.y + cell.height]))].sort((a, b) => a - b);
  if (xs.length < 3 || ys.length < 3 || xs.length > 65 || ys.length > 65)
    return;
  const rows = Array.from({ length: ys.length - 1 }, () => Array(xs.length - 1));
  for (const cell of cells) {
    const x = xs.indexOf(cell.x), y = ys.indexOf(cell.y);
    const width = xs.indexOf(cell.x + cell.width) - x;
    const height = ys.indexOf(cell.y + cell.height) - y;
    for (let row = y; row < y + height; row++) {
      for (let column = x; column < x + width; column++) {
        if (rows[row][column] !== void 0)
          return;
        if (column > x)
          rows[row][column] = "\u2190M\u2190";
        else if (row > y)
          rows[row][column] = "\u2191M\u2191";
        else
          rows[row][column] = escapeTableCell(cell.text);
      }
    }
  }
  if (rows.some((row) => row.includes(void 0)))
    return;
  const fillsFrame = xs[0] === 0 && ys[0] === 0 && xs.at(-1) === parent.width && ys.at(-1) === parent.height;
  return { markdown: renderMarkdownTable(rows, rows[0].length) + "\n", fillsFrame };
}
function renderTextBoxes(file, words, warnings) {
  try {
    const boxes = extractBoxTexts(file);
    if (!boxes.some(Boolean))
      return { appended: "" };
    const frames = readTextFrames(file);
    const grid = renderBoxGrid(boxes, frames);
    if (!grid) {
      const appended = "\n" + boxes.filter(Boolean).map(escapeMarkdownText).join("\n\n") + "\n";
      warnings.push("Text boxes are appended in storage order; their original position and table structure are not preserved.");
      return { appended };
    }
    if (!grid.fillsFrame) {
      warnings.push("The text box grid does not cover the frame; check the outer rows and columns.");
    }
    if (!frames.every((frame, index) => frame.index === index)) {
      warnings.push("Text box frame order is uncertain; check the assignment of text to cells.");
    }
    const offset = findOnlyEmbeddedReference(words);
    const inlineOffset = offset !== void 0 && words[offset + 8] === 0 && words[offset + 9] === 0 && !import_cfb3.default.find(file, "/EmbedItems/EmbeddingInfo") ? offset : void 0;
    if (inlineOffset === void 0) {
      warnings.push("A text box table was appended at the end because its body reference could not be identified.");
      return { appended: "\n" + grid.markdown };
    }
    return { appended: "", table: { offset: inlineOffset, markdown: grid.markdown } };
  } catch {
    warnings.push("Text boxes could not be extracted and may be missing.");
    return { appended: "" };
  }
}

// dist/index.js
var MAX_INPUT = 64 * 1024 * 1024;
function convertJtd(input, options) {
  if (input.byteLength > MAX_INPUT)
    throw new Error("Input exceeds 64 MiB limit");
  let file;
  try {
    file = import_cfb4.default.read(Buffer.from(input), { type: "buffer" });
  } catch {
    throw new Error("Invalid or unsupported compound file");
  }
  const rootEntry = import_cfb4.default.find(file, "/DocumentText");
  const sheets = rootEntry ? [] : file.FullPaths.flatMap((path, i) => /^[^/]+\/ObjectSheets\/DocSheet\/DOCS_[0-9]+\/DocumentText$/i.test(path) && file.FileIndex[i].type === 2 ? [file.FileIndex[i]] : []);
  if (!rootEntry && sheets.length > 1)
    throw new Error("Multiple document sheets are unsupported");
  if (!rootEntry && sheets.length === 1 && file.FullPaths.some((path) => /\/(?:Frame|Note|LayoutBoxText|FigureData|EmbedItems)(?:\/|$)/i.test(path))) {
    throw new Error("Document sheets with separate layout resources are unsupported");
  }
  const entry = rootEntry ?? sheets[0];
  if (!entry?.content)
    throw new Error("DocumentText stream not found; compressed or unsupported JTD");
  const parts = unpack(Buffer.from(entry.content));
  const words = textUnits(parts);
  const warnings = [];
  const notices = [];
  const { images, imagePaths } = options?.imagePath ? extractImages(file, (image) => options.imagePath(image), warnings) : { images: [], imagePaths: /* @__PURE__ */ new Map() };
  const figureLines = readFigureLines(file, words, notices, warnings);
  const { appended, table } = renderTextBoxes(file, words, warnings);
  const markdown = renderMarkdown(words, {
    styles: readCharacterStyles(parts, words.length),
    imagePaths,
    figureLines,
    notes: readNotes(file),
    warnings,
    table
  }) + appended;
  if (figureLines.size) {
    notices.push("Horizontal vector lines are represented by short text strokes at their body references; size and position are approximate.");
  }
  return { markdown, notices, warnings, images };
}

// dist/cli.js
var help = `miku-jtd2md - local-first Ichitaro JTD to Markdown converter

USAGE
  miku-jtd2md <input.jtd> [options]
  miku-jtd2md --help
  miku-jtd2md --version

CONTRACT
  Read one local JTD document (up to 64 MiB).
  Write UTF-8 Markdown to stdout by default. Notices, warnings and errors go to stderr.
  Use --out to save Markdown to a file. --summary adds text to stdout.
  When --out is omitted, --summary mixes summary text with Markdown.
  Parent directories are created. Existing files are protected.

OPTIONS
  --out <file>          Write Markdown to a new file.
  --assets-dir <dir>    Export embedded images and manifest.json to a new directory.
  --front-matter <mode>  include (default) or exclude YAML metadata.
  --summary             Print counts and warnings to stdout.
  --summary-out <file>  Write the summary to a new file.
  --verbose             Report input, output and elapsed time to stderr.
  --version             Show product name and version. Use alone.
  --help                Show this help. Use alone.

OUTPUTS
  Markdown with YAML metadata by default. Supported tables are placed
  at their detected position, or appended when the position is unknown.
  With --assets-dir, supported JPEG and PNG images are exported with a
  manifest. Links are relative to --out, or to the current directory for
  stdout. Extraction is experimental. Check the result against the source.

EXAMPLES
  miku-jtd2md sample.jtd
  miku-jtd2md sample.jtd --out results/sample.md --assets-dir results/assets
  miku-jtd2md sample.jtd --front-matter exclude --summary-out report.txt

EXIT CODES
  0  Success, help or version
  1  Invalid arguments, file or conversion error`;
async function main(args) {
  if (args.length === 1 && args[0] === "--help") {
    console.log(help);
    return;
  }
  const pkg = { "name": "miku-jtd2md", "version": "0.7.0" };
  if (args.length === 1 && args[0] === "--version") {
    console.log(pkg.name, pkg.version);
    return;
  }
  const { input, output, assetsDir, summaryPath, summary, verbose, mode } = parseCommand(args);
  const start = performance.now();
  if (verbose)
    console.error("verbose: reading", input);
  const result = convertJtd(await readFile(input), assetsDir ? {
    imagePath: (image) => imageMarkdownPath(image, assetsDir, output)
  } : void 0);
  const markdown = mode === "include" ? addFrontMatter(result.markdown, input, pkg) : result.markdown;
  const report = formatSummary(markdown, result.warnings, result.notices);
  await writeOutputFiles({ assetsDir, output, summaryPath, markdown, report, images: result.images });
  if (!output)
    process.stdout.write(markdown);
  if (summary)
    process.stdout.write(report);
  for (const notice of result.notices)
    console.error("Notice:", notice);
  for (const warning of result.warnings)
    console.error("Warning:", warning);
  if (verbose) {
    console.error("verbose: wrote", output ?? "stdout", "in", Math.round(performance.now() - start), "ms");
  }
}
main(process.argv.slice(2)).catch((error) => {
  console.error("Error:", error instanceof Error ? error.message : String(error));
  if (error instanceof UsageError)
    console.error("Run miku-jtd2md --help for usage.");
  process.exitCode = 1;
});
/*! Bundled license information:

cfb/cfb.js:
  (*! crc32.js (C) 2014-present SheetJS -- http://sheetjs.com *)
*/
