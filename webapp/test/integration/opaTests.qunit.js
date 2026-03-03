/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["purchaseorderoverview/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
