sap.ui.define([
    "sap/ui/core/UIComponent",
    "com/demoproject/demo/model/models"
], (UIComponent, models) => {
    "use strict";

    return UIComponent.extend("com.demoproject.demo.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            UIComponent.prototype.init.apply(this, arguments);

            this.setModel(models.createDeviceModel(), "device");

            this.getRouter().initialize();
        }
    });
});