sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "com/demoproject/demo/model/formatter",
    "sap/ui/core/Fragment",
    "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator",
    "sap/ui/model/json/JSONModel"
], (Controller,formatter,Fragment,Filter,FilterOperator,JSONModel) => {
    "use strict";

    return Controller.extend("com.demoproject.demo.controller.MasterView", {
        formatter: formatter,  
        onInit() {
        },
        onSearchSupp: function (oEvent) {
      var sQuery = oEvent.getParameter("value") || oEvent.getParameter("query") || "";
      this._filterSuppDialogItems(oEvent.getSource(), sQuery);
    },
    onLiveChangeSupp: function (oEvent) {
      var sQuery = oEvent.getParameter("value") || "";
      this._filterSuppDialogItems(oEvent.getSource(), sQuery);
    },
    _filterSuppDialogItems: function (oDialog, sQuery) {
      var aFilters = [];
 
      if (sQuery) {
        aFilters = [
          new Filter("department", FilterOperator.Contains, sQuery)
        ];
aFilters = [ new Filter({ filters: aFilters, and: false }) ];
      }
 
      var oBinding = oDialog.getBinding("items");
      if (oBinding) {
        oBinding.filter(aFilters, "Application");
      }
    },
        onF4Help: function (oEvent) {
      this.inputField = oEvent.getSource().getId();
      let oModel = this.getView().getModel("employeeDetails")
      let aData = oModel.getProperty("/employeeDetails")
      let deepcopy = JSON.parse(JSON.stringify(aData))
      let oModelFrag = new JSONModel({ newSupp: deepcopy })

      if (!this.oDialog) {
        this.oDialog = Fragment.load({
          fragmentName: "com.demoproject.demo.fragment.SubmitDialog",
          controller: this

        }).then((dialog) => {
          this.oDialog = dialog;
          this.getView().addDependent(this.oDialog);
          this.getView().setModel(oModelFrag, "FragModel")
          this.oDialog.open();
        })

      } else {
        this.oDialog.open();
      }

    },
    applyCityFilter: function (sCity, bContains) {
      var oTable = this.byId("tblEmployees");
      if (!oTable) { return; }
 
      var oBinding = oTable.getBinding("items");
      if (!oBinding) { return; }
 
      var aFilters = [];
      var sQuery = (sCity || "").trim();
 
      if (sQuery) {
        var sOp = bContains ? FilterOperator.Contains : FilterOperator.EQ;
        aFilters.push(new Filter("city", sOp, sQuery));
      }
      oBinding.filter(aFilters, "Application");
    },
    onCitySearchLive: function (oEvent) {
      var sValue = oEvent.getParameter("newValue") || "";
      this.applyCityFilter(sValue,  true);
    },
 
    onCitySearchSubmit: function (oEvent) {
      var sValue = oEvent.getParameter("query") || "";
      this.applyCityFilter(sValue,  false);
    },

    });
});