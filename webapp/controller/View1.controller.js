sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/SelectDialog",
    "sap/m/StandardListItem",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (
    Controller,
    MessageToast,
    SelectDialog,
    StandardListItem,
    Filter,
    FilterOperator
) {
    "use strict";

    return Controller.extend("project2.controller.View1", {

        onInit: function () {
            this._oValueHelpDialog = null;
        },

        
        // SMART TABLE EVENTS
    

        onBeforeRebindTable: function (oEvent) {
            var oBindingParams = oEvent.getParameter("bindingParams");

            // Example: Default filter (show only available products)
            var oFilter = new Filter("Discontinued", FilterOperator.EQ, false);
            oBindingParams.filters.push(oFilter);
        },

        onRowPress: function (oEvent) {
            var oContext = oEvent.getParameter("rowContext");
            if (oContext) {
                var oData = oContext.getObject();
                MessageToast.show("Selected Product: " + oData.ProductName);
            }
        },

        
        // VALUE HELP (F4)
    

        onValueHelpRequest: function () {

            var that = this;

            if (!this._oValueHelpDialog) {

                this._oValueHelpDialog = new SelectDialog({
                    title: "Select Category",
                    multiSelect: false,

                    items: {
                        path: "/Categories",
                        template: new StandardListItem({
                            title: "{CategoryName}",
                            description: "{CategoryID}"
                        })
                    },

                    search: function (oEvent) {

                        var sValue = oEvent.getParameter("value");

                        var oFilter = new Filter(
                            "CategoryName",
                            FilterOperator.Contains,
                            sValue
                        );

                        oEvent.getSource().getBinding("items").filter([oFilter]);
                    },

                    confirm: function (oEvent) {

                        var oSelectedItem = oEvent.getParameter("selectedItem");

                        if (oSelectedItem) {

                            var sCategoryName = oSelectedItem.getTitle();
                            var sCategoryID = oSelectedItem.getDescription();

                            MessageToast.show(
                                "Selected: " + sCategoryName + " (ID: " + sCategoryID + ")"
                            );
                        }
                    }
                });

                this.getView().addDependent(this._oValueHelpDialog);
            }

            this._oValueHelpDialog.open();
        },

        // REFRESH TABLE
        

        onRefresh: function () {
            var oSmartTable = this.byId("smartTable");
            oSmartTable.rebindTable();
            MessageToast.show("Table Refreshed");
        },


        // AFTER TABLE BIND
        

        onDataReceived: function () {
            MessageToast.show("Data Loaded Successfully");
        }

    });
});