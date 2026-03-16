sap.ui.define([], function () {
  "use strict";

  function pad2(n) {
    return (n < 10 ? "0" : "") + n;
  }

  function parseToDate(v) {
    if (v == null || v === "") return null;

    if (typeof v === "string" && /^\/Date\((\d+)\)\/$/.test(v)) {
      try {
        return new Date(Number(v.match(/^\/Date\((\d+)\)\/$/)[1]));
      } catch (e) { return null; }
    }

    if (typeof v === "number") {
      const d = new Date(v);
      return isNaN(d.getTime()) ? null : d;
    }

    if (typeof v === "string") {
      const d = new Date(v);
      return isNaN(d.getTime()) ? null : d;
    }
    if (v instanceof Date) {
      return isNaN(v.getTime()) ? null : v;
    }

    return null;
  }

  return {
    formatDateDMY: function (value) {
      const d = parseToDate(value);
      if (!d) return "";
      return pad2(d.getDate()) + "-" + pad2(d.getMonth() + 1) + "-" + d.getFullYear();
    },
    
    formatSalaryState: function (salary) {
      var n = Number(salary);
      if (isNaN(n)) return "None";
      return n > 60000 ? "Success" : "Error";
    },
   
    formatSalaryText: function (salary) {
      if (salary == null || salary === "") return "";
      return "₹ " + Number(salary).toLocaleString("en-IN");
    }
  };

  
  
});