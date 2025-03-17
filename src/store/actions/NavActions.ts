// navActions.ts
export const setNavData = (assetId: string, data: number[]) => {
    return {
        type: 'SET_NAV_DATA',
        assetId,
        payload: data,
    }
};

export const setNavIndex = (assetId: string, index: number) => {
    return {
        type: 'SET_NAV_INDEX',
        assetId,
        payload: index,
    }
};

export const setCurrentNav = (assetId: string, nav: number) => {
    console.log(nav)
    return {
        type: 'SET_CURRENT_NAV',
        assetId,
        payload: nav,
    }
};

export const setNetChange = (assetId: string, change: number) => ({
    type: 'SET_NET_CHANGE',
    assetId,
    payload: change,
});

export const setPreviousNav = (assetId: string, nav: number) => ({
    type: 'SET_PREVIOUS_NAV',
    assetId,
    payload: nav,
});

export const startNavUpdates = (assetId: string) => ({
    type: 'START_NAV_UPDATES',
    assetId,
});
