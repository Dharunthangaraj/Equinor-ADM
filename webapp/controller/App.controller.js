sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "com/demoproject/demo/model/formatter",
  "sap/ui/core/Fragment",
  "sap/ui/model/json/JSONModel",
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator"
], (BaseController, formatter, Fragment, JSONModel, Filter, FilterOperator) => {
  "use strict";

  return BaseController.extend("com.demoproject.demo.controller.App", {
    formatter: formatter,
      onInit() {
        var oModel = new JSONModel();
            oModel.loadData("/model/mockData/employee.json");
            this.getView().setModel(oModel, "employeeDetails");
      },
      
onOpenDialog: function () {
            var oView = this.getView();
            if (!this.oSubmitDialog) {
                this.oSubmitDialog = Fragment.load({
                    id: oView.getId(),
                    name: "com.demoproject.demo.fragment.SubmitDialog",
                    controller: this
                }).then(function (oDialog) {
                    oView.addDependent(oDialog);
                    return oDialog;
                });
            }

            this.oSubmitDialog.then(function (oDialog) {
                oDialog.open();
            });
        },

        onCloseDialog: function () {
            this.byId("idSubmitDialog").close();
        },
        applyCityFilter: function (sCity, bContains) {
      var oTable = this.byId("tblEmployees");              // CHANGED: uses table ID added in XML
      if (!oTable) {
        // Guard: table not rendered yet
        return;
      }
 
      var oBinding = oTable.getBinding("items");
      if (!oBinding) {
        return;
      }
 
      // Build filter
      var aFilters = [];
      if (sCity && sCity.trim()) {
        var sOp = bContains ? FilterOperator.Contains : FilterOperator.EQ;
        aFilters.push(new Filter("city", sOp, sCity.trim()));
      }
 
      // Apply filter to the 'items' aggregation
      oBinding.filter(aFilters, "Application");
 
      // Optional UX feedback
      if (aFilters.length) {
        MessageToast.show("Filtered by city: " + sCity);
      } else {
        MessageToast.show("City filter cleared");
      }
    },
 
    /**
     * Handler for the Clear Filter button in the header toolbar.
     * CHANGED: New method wired from the XML view
     */
    onClearCityFilter: function () {
      var oTable = this.byId("tblEmployees");
      if (!oTable) { return; }
 
      var oBinding = oTable.getBinding("items");
      if (oBinding) {
        oBinding.filter([], "Application");               // Clear all filters
      }
 
      MessageToast.show("City filter cleared");
    }
 

  });
});