/*
    仅测试使用 不作为演示
    可能包含不完全兼容或不推荐使用的功能
*/

(async () =>
{
    const canvasElement = document.createElement("canvas");
    canvasElement.style.position = "absolute";
    canvasElement.style.left = "0";
    canvasElement.style.top = "0";
    canvasElement.style.height = "100%";
    canvasElement.style.width = "100%";
    document.body.style.margin = "0";
    document.body.appendChild(canvasElement);
    canvasElement.height = Math.floor(canvasElement.clientHeight * window.devicePixelRatio);
    canvasElement.width = Math.floor(canvasElement.clientWidth * window.devicePixelRatio);

    
})();