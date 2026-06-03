sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"travellistreport/test/integration/pages/ZC_TravelAList",
	"travellistreport/test/integration/pages/ZC_TravelAObjectPage"
], function (JourneyRunner, ZC_TravelAList, ZC_TravelAObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('travellistreport') + '/test/flp.html#app-preview',
        pages: {
			onTheZC_TravelAList: ZC_TravelAList,
			onTheZC_TravelAObjectPage: ZC_TravelAObjectPage
        },
        async: true
    });

    return runner;
});

