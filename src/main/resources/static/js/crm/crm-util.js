// exposing namespaces in global scope
window.crm = window.crm || {};
window.crm.util = window.crm.util || {};

// IIFE
(function (wd, doc, $, util, undefined) {

  util.isEmpty = function (val) {
    return val === null || val === undefined || val.toString().trim() === "";
  };

  util.isNotEmpty = function (val) {
    return !util.isEmpty(val);
  };

  util.isNull = function (val) {
    return val === null || val === undefined;
  };

  util.nonNull = function (val) {
    return !util.isNull(val);
  };

  util.toBoolean = function (val) {
    if (util.isEmpty(val)) {
      return false;
    }

    return !!val;
  };

  util.toDate = function (val) {
    if (util.isEmpty(val)) {
      return null;
    }

    let date = moment(val);
    if (!date.isValid()) {
      return null;
    }

    return date.format('YYYY/MM/DD');
  };

  util.toDateTime = function (val) {
    if (util.isEmpty(val)) {
      return null;
    }

    let date = moment(val);
    if (!date.isValid()) {
      return null;
    }

    return date.format('YYYY/MM/DD HH:mm:ss');
  };

  util.toNumber = function (val) {
    if (util.isEmpty(val)) {
      return null;
    }

    let numVal = Number(val);
    if (isNaN(numVal)) {
      return null;
    }

    return numVal;
  };

})(window, document, $, window.crm.util);
