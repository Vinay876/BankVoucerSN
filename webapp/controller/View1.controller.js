sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("project1.controller.View1", {
        onInit: function () {
        },

        onPrint: function () {
            debugger;
        
            var vAccDoc = this.getView().byId("accDocInput").getValue();
            var vCompCode = this.getView().byId("compCodeInput").getValue();
            var vFiscalYear = this.getView().byId("fiscalYearInput").getValue();

            // If all fields empty
             if (vAccDoc === "" || vCompCode === "" || vFiscalYear === "") {
                MessageBox.error("All Fields Are Mandatory");
            } else {
            sap.m.MessageToast.show("Fetching data...");

            
            var url = "/sap/bc/http/sap/ZHTTP_BANK_VOCHER";

              $.ajax({
                url: url,
                method: "POST",
                data: {
                    documentno:vAccDoc,
                    fiscal_year:vFiscalYear,
                    companycode: vCompCode
                },
                xhrFields: {
                    withCredentials: true
                },

               
                
                 success: function (result) {
                    console.log(url);
                    sap.ui.core.BusyIndicator.hide();
                    var pdfArray = result.split(",");

                    pdfArray.forEach(function (base64Pdf) {

                        var decodedPdfContent = atob(base64Pdf);
                        var byteArray = new Uint8Array(decodedPdfContent.length);

                        for (var i = 0; i < decodedPdfContent.length; i++) {
                            byteArray[i] = decodedPdfContent.charCodeAt(i);
                        }

                        var blob = new Blob([byteArray], { type: "application/pdf" });
                        var pdfUrl = URL.createObjectURL(blob);

                        window.open(pdfUrl);

                    });

                }.bind(this),

                error: function (xhr) {
                    sap.ui.core.BusyIndicator.hide();
                    MessageBox.error("Print Failed\n" + xhr.responseText);
                }
            });
        }
    }
    });
});