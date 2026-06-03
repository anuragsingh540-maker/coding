/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["travelv2/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
