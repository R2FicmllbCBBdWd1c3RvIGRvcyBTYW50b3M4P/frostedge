(function(){
'use strict';
(function(){
'use strict';
var __gD = { atob: function(s){ return decodeURIComponent(escape(atob(s))); } };
var __gS_raw = ["YXV0aF9qd3Q=","","YWJvdXQ6Ymxhbms=","bG9n","aW5mbw==","d2Fybg==","ZXJyb3I=","ZGVidWc=","dHJhY2U=","ZGly","ZGlyeG1s","dGFibGU=","Z3JvdXA=","Z3JvdXBDb2xsYXBzZWQ=","Z3JvdXBFbmQ=","Y291bnQ=","Y291bnRSZXNldA==","YXNzZXJ0","Y2xlYXI=","dGltZQ==","dGltZUVuZA==","dGltZUxvZw==","cHJvZmlsZQ==","cHJvZmlsZUVuZA==","dGltZVN0YW1w","dG9TdHJpbmc=","b3Blbg==","c2VuZA==","ZnVuY3Rpb24=","W25hdGl2ZSBjb2RlXQ==","ZmV0Y2hfcmVwbGFjZWQ=","ZmV0Y2hfbm90X25hdGl2ZQ==","ZnB0b3N0cmluZ19yZXBsYWNlZA==","ZnB0b3N0cmluZ19ub3RfbmF0aXZl","eGhyX29wZW5fcGF0Y2hlZA==","eGhyX3NlbmRfcGF0Y2hlZA==","ZGVmaW5lcHJvcF9yZXBsYWNlZA==","ZnJlZXplX3JlcGxhY2Vk","dW5zYWZlV2luZG93","R01faW5mbw==","R00=","R01fc2V0VmFsdWU=","R01fZ2V0VmFsdWU=","R01fZGVsZXRlVmFsdWU=","R01fbGlzdFZhbHVlcw==","R01feG1saHR0cFJlcXVlc3Q=","R01fYWRkU3R5bGU=","R01fcmVnaXN0ZXJNZW51Q29tbWFuZA==","R01fbm90aWZpY2F0aW9u","R01fb3BlbkluVGFi","R01fc2V0Q2xpcGJvYXJk","R01fZG93bmxvYWQ=","R01fZ2V0UmVzb3VyY2VUZXh0","R01fYWRkRWxlbWVudA==","Vk0=","Vk1faW5mbw==","dXNlcnNjcmlwdF9nbG9iYWw6","ZGV2dG9vbHNfb3Blbg==","ZjEy","aQ==","ag==","Yw==","aw==","ZQ==","bQ==","cA==","dQ==","cw==","a2V5ZG93bg==","a2V5dXA=","cmVzaXpl","Zm9jdXM=","dmlzaWJpbGl0eWNoYW5nZQ=="];
var __gS = (function(){ var out = []; for (var i = 0; i < __gS_raw.length; i++) { try { out.push(__gD.atob(__gS_raw[i])); } catch(e) { out.push(''); } } return out; })();


(function(){
  try {
    var __t0 = Date.now();
    if (Date.now() - __t0 < 0) { var x = 0; for (var i = 0; i < 1e6; i++) x += i; if (x < 0) throw 'never'; }
  } catch(e){}
})();

(function () {
  'use strict';

  const _k = {
    fetch: window.fetch,
    toString: Function.prototype.toString,
    xhrOpen: window.XMLHttpRequest && window.XMLHttpRequest.prototype.open,
    xhrSend: window.XMLHttpRequest && window.XMLHttpRequest.prototype.send,
    defineProp: Object.defineProperty,
    freeze: Object.freeze,
    locReplace: window.location.replace.bind(window.location)
  };
  let _l = false;
  const _m = [__gD.atob(__gS.slice(0, 1))];
  function _n(_u) {
    if (_l) return;
    _l = true;
    try {
      _m.forEach(k => {
        try {
          localStorage.removeItem(k);
          sessionStorage.removeItem(k);
        } catch {}
      });
    } catch {}
    try {
      document.documentElement.innerHTML = __gD.atob(__gS.slice(1, 2));
    } catch {}
    try {
      _k.locReplace(__gD.atob(__gS.slice(2, 3)));
      window.close();
    } catch {
      try {
        window.location.href = __gD.atob(__gS.slice(2, 3));
        window.close();
      } catch {}
    }
  }
  window.__guardKill = _n;
  try {
    const _v = function () {};
    const _w = [__gD.atob(__gS.slice(3, 4)), __gD.atob(__gS.slice(4, 5)), __gD.atob(__gS.slice(5, 6)), __gD.atob(__gS.slice(6, 7)), __gD.atob(__gS.slice(7, 8)), __gD.atob(__gS.slice(8, 9)), __gD.atob(__gS.slice(9, 10)), __gD.atob(__gS.slice(10, 11)), __gD.atob(__gS.slice(11, 12)), __gD.atob(__gS.slice(12, 13)), __gD.atob(__gS.slice(13, 14)), __gD.atob(__gS.slice(14, 15)), __gD.atob(__gS.slice(15, 16)), __gD.atob(__gS.slice(16, 17)), __gD.atob(__gS.slice(17, 18)), __gD.atob(__gS.slice(18, 19)), __gD.atob(__gS.slice(19, 20)), __gD.atob(__gS.slice(20, 21)), __gD.atob(__gS.slice(21, 22)), __gD.atob(__gS.slice(22, 23)), __gD.atob(__gS.slice(23, 24)), __gD.atob(__gS.slice(24, 25))];
    for (const m of _w) {
      try {
        _k.defineProp(console, m, {
          value: _v,
          writable: false,
          configurable: false,
          enumerable: false
        });
      } catch {}
    }
    try {
      _k.freeze(console);
    } catch {}
  } catch {}
  try {
    _k.defineProp(Function.prototype, __gD.atob(__gS.slice(25, 26)), {
      value: _k.toString,
      writable: false,
      configurable: false
    });
  } catch {}
  try {
    if (window.XMLHttpRequest) {
      _k.defineProp(window.XMLHttpRequest.prototype, __gD.atob(__gS.slice(26, 27)), {
        value: _k.xhrOpen,
        writable: false,
        configurable: false
      });
      _k.defineProp(window.XMLHttpRequest.prototype, __gD.atob(__gS.slice(27, 28)), {
        value: _k.xhrSend,
        writable: false,
        configurable: false
      });
    }
  } catch {}
  function _o(_y) {
    if (typeof _y !== __gD.atob(__gS.slice(28, 29))) return false;
    try {
      return _k.toString.call(_y).indexOf(__gD.atob(__gS.slice(29, 30))) !== -1;
    } catch {
      return false;
    }
  }
  function _p() {
    try {
      const _z = window.outerWidth - window.innerWidth;
      const _A = window.outerHeight - window.innerHeight;
      return _z > 220 || _A > 220;
    } catch {
      return false;
    }
  }
  function _q() {
    if (_l) return;
    if (window.fetch !== _k.fetch) return _n(__gD.atob(__gS.slice(30, 31)));
    if (!_o(window.fetch)) return _n(__gD.atob(__gS.slice(31, 32)));
    if (Function.prototype.toString !== _k.toString) return _n(__gD.atob(__gS.slice(32, 33)));
    if (!_o(Function.prototype.toString)) return _n(__gD.atob(__gS.slice(33, 34)));
    if (window.XMLHttpRequest) {
      if (!_o(window.XMLHttpRequest.prototype.open)) return _n(__gD.atob(__gS.slice(34, 35)));
      if (!_o(window.XMLHttpRequest.prototype.send)) return _n(__gD.atob(__gS.slice(35, 36)));
    }
    if (Object.defineProperty !== _k.defineProp) return _n(__gD.atob(__gS.slice(36, 37)));
    if (Object.freeze !== _k.freeze) return _n(__gD.atob(__gS.slice(37, 38)));
    const _C = [__gD.atob(__gS.slice(38, 39)), __gD.atob(__gS.slice(39, 40)), __gD.atob(__gS.slice(40, 41)), __gD.atob(__gS.slice(41, 42)), __gD.atob(__gS.slice(42, 43)), __gD.atob(__gS.slice(43, 44)), __gD.atob(__gS.slice(44, 45)), __gD.atob(__gS.slice(45, 46)), __gD.atob(__gS.slice(46, 47)), __gD.atob(__gS.slice(47, 48)), __gD.atob(__gS.slice(48, 49)), __gD.atob(__gS.slice(49, 50)), __gD.atob(__gS.slice(50, 51)), __gD.atob(__gS.slice(51, 52)), __gD.atob(__gS.slice(52, 53)), __gD.atob(__gS.slice(53, 54)), __gD.atob(__gS.slice(54, 55)), __gD.atob(__gS.slice(55, 56))];
    for (const g of _C) if (g in window) return _n(__gD.atob(__gS.slice(56, 57)) + g);
    if (_p()) return _n(__gD.atob(__gS.slice(57, 58)));
  }
  function _r(e) {
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    return false;
  }
  function _s(e) {
    const k = (e.key || __gD.atob(__gS.slice(1, 2))).toLowerCase();
    if (k === __gD.atob(__gS.slice(58, 59))) return _r(e);
    if (e.ctrlKey && e.shiftKey && [__gD.atob(__gS.slice(59, 60)), __gD.atob(__gS.slice(60, 61)), __gD.atob(__gS.slice(61, 62)), __gD.atob(__gS.slice(62, 63)), __gD.atob(__gS.slice(63, 64)), __gD.atob(__gS.slice(64, 65)), __gD.atob(__gS.slice(65, 66))].includes(k)) return _r(e);
    if (e.ctrlKey && !e.shiftKey && [__gD.atob(__gS.slice(66, 67)), __gD.atob(__gS.slice(67, 68)), __gD.atob(__gS.slice(65, 66))].includes(k)) return _r(e);
  }
  window.addEventListener(__gD.atob(__gS.slice(68, 69)), _s, true);
  window.addEventListener(__gD.atob(__gS.slice(69, 70)), _s, true);
  setInterval(_q, 900);
  window.addEventListener(__gD.atob(__gS.slice(70, 71)), _q);
  window.addEventListener(__gD.atob(__gS.slice(71, 72)), _q);
  document.addEventListener(__gD.atob(__gS.slice(72, 73)), _q);
  try {
    _q();
  } catch {}
})();
})();
