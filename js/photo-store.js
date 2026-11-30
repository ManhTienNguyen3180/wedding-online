/* =====================================================================
 * Lưu trữ ảnh tuỳ chỉnh trong IndexedDB (dùng chung giữa set-anh.html và index.html)
 * ===================================================================== */
(function (global) {
  'use strict';

  var DB_NAME = 'wedding_photo_studio';
  var DB_VERSION = 1;
  var STORE_PHOTOS = 'photos';
  var STORE_TRAY = 'tray';

  function openDB() {
    return new Promise(function (resolve, reject) {
      if (!global.indexedDB) {
        reject(new Error('Trình duyệt không hỗ trợ IndexedDB'));
        return;
      }
      var req = global.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = function (e) {
        var db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_PHOTOS)) {
          db.createObjectStore(STORE_PHOTOS);
        }
        if (!db.objectStoreNames.contains(STORE_TRAY)) {
          db.createObjectStore(STORE_TRAY, { keyPath: 'id' });
        }
      };
      req.onsuccess = function (e) { resolve(e.target.result); };
      req.onerror = function (e) { reject(e.target.error || new Error('Không mở được IndexedDB')); };
    });
  }

  function withStore(storeName, mode, fn) {
    return openDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(storeName, mode);
        var store = tx.objectStore(storeName);
        var res;
        try {
          res = fn(store);
        } catch (err) {
          reject(err);
          return;
        }
        tx.oncomplete = function () { resolve(res && res.result !== undefined ? res.result : res); };
        tx.onerror = function () { reject(tx.error || new Error('Lỗi giao dịch IndexedDB')); };
      });
    });
  }

  function getAll() {
    return openDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(STORE_PHOTOS, 'readonly');
        var store = tx.objectStore(STORE_PHOTOS);
        var out = {};
        var req = store.openCursor();
        req.onsuccess = function (e) {
          var cursor = e.target.result;
          if (cursor) {
            out[cursor.key] = cursor.value;
            cursor.continue();
          } else {
            resolve(out);
          }
        };
        req.onerror = function () { reject(req.error); };
      });
    }).catch(function () { return {}; });
  }

  function set(key, dataUrl) {
    return withStore(STORE_PHOTOS, 'readwrite', function (store) {
      return store.put(dataUrl, key);
    });
  }

  function remove(key) {
    return withStore(STORE_PHOTOS, 'readwrite', function (store) {
      return store.delete(key);
    });
  }

  function clearAll() {
    return withStore(STORE_PHOTOS, 'readwrite', function (store) {
      return store.clear();
    });
  }

  function getTray() {
    return withStore(STORE_TRAY, 'readonly', function (store) {
      return store.getAll();
    }).catch(function () { return []; });
  }

  function addTrayItem(item) {
    return withStore(STORE_TRAY, 'readwrite', function (store) {
      return store.put(item);
    });
  }

  function removeTrayItem(id) {
    return withStore(STORE_TRAY, 'readwrite', function (store) {
      return store.delete(id);
    });
  }

  function clearTray() {
    return withStore(STORE_TRAY, 'readwrite', function (store) {
      return store.clear();
    });
  }

  /**
   * Áp dụng các ảnh đã lưu trong IndexedDB vào object cấu hình window.WEDDING.
   * Trả về Promise<boolean> cho biết có ảnh nào được ghi đè hay không.
   */
  function applyToConfig(config) {
    if (!config || !config.images) return Promise.resolve(false);
    return getAll().then(function (map) {
      var changed = false;
      Object.keys(map).forEach(function (key) {
        var val = map[key];
        if (!val) return;
        if (key === 'qr') {
          if (config.gift) {
            config.gift.qr = val;
            changed = true;
          }
          return;
        }
        var galMatch = /^(galleryA|galleryB)\.(\d+)$/.exec(key);
        if (galMatch) {
          var arr = config.images[galMatch[1]];
          var idx = parseInt(galMatch[2], 10);
          if (Array.isArray(arr) && idx >= 0) {
            arr[idx] = val;
            changed = true;
          }
          return;
        }
        if (Object.prototype.hasOwnProperty.call(config.images, key)) {
          config.images[key] = val;
          changed = true;
        }
      });
      return changed;
    });
  }

  global.WeddingPhotoStore = {
    getAll: getAll,
    set: set,
    remove: remove,
    clearAll: clearAll,
    getTray: getTray,
    addTrayItem: addTrayItem,
    removeTrayItem: removeTrayItem,
    clearTray: clearTray,
    applyToConfig: applyToConfig
  };
})(window);
