sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("travelv2.controller.View1", {
        onInit() {
        },

        onSearch() {
            const oSmartTable = this.byId("travelSmartTable");

            if (oSmartTable) {
                oSmartTable.rebindTable();
            }
        },

        onNavBack() {
            window.history.go(-1);
        }
    });
});