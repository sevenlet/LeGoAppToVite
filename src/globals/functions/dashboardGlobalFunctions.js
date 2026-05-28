
export const dashboardGlobalFunctions = {
linkTo: (pageName) => {
window.open(window.moduleGlobalVariables.dashboardGlobalVariables.linkUrl + '?pageCode=' + pageName + '#/root', '_self')
},
};