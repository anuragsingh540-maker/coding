sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'travellistreport',
            componentId: 'ZC_TravelAList',
            contextPath: '/ZC_TravelA'
        },
        CustomPageDefinitions
    );
});