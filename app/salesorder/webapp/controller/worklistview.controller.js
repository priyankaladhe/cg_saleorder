sap.ui.define([
    "sap/ui/core/mvc/Controller",
    'sap/ui/model/Filter',
    'sap/ui/model/FilterOperator'
], (Controller, Filter, FilterOperator) => {
    "use strict";

    return Controller.extend("salesorder.controller.worklistview", {
        onInit() {

            const oModel = new sap.ui.model.json.JSONModel({

                "OrderDetails": [],
                filters: {
                    ProductID: ""

                },
                "Products": []

            });
            this.getView().setModel(oModel, "oModel");

            const serviceUrl = this.getOwnerComponent().getModel().getServiceUrl();

            // Perform GET Call
            $.ajax({
                url: serviceUrl + "getdata",
                type: "POST",
                contentType: "application/json",
                success: function (response) {
                    const productList = response.value.map(item => ({
                        ProductID: item.ProductID
                    }));

                    oModel.setProperty('/OrderDetails', response.value);
                    oModel.setProperty("/Products", productList);
                    debugger;

                },
                error: function (oError) {
                    console.error("Error fetching data:", oError);
                }
            });
        },
        onSearch: function () {
            const filters = this.getView().getModel('oModel').getProperty('/filters');
            let tableFilters = [];
            if (filters.ProductID !== undefined && filters.ProductID !== null && filters.ProductID !== '') {

                tableFilters.push(new Filter({
                    path: "ProductID",
                    operator: FilterOperator.EQ,
                    value1: filters.ProductID
                }))
            }
            const oTable = this.byId("requestTable");
            const oBinding = oTable.getBinding("rows");

            if (oBinding) {
                oBinding.filter(tableFilters);
            } else {
                console.warn("Table binding not found.");
            }
        },
        onClear: function () {

            var oModel = this.getView().getModel('oModel');
            oModel.setProperty('/filters', {
                ProductID: ""
            });

            const oTable = this.getView().byId("requestTable");
            const oBinding = oTable.getBinding("rows");

            if (oBinding) {
                oBinding.filter([]);
            }

        }
    });
});