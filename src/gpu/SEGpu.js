/**
 * 引擎gpu上下文
 * 封装webgpu的api
 */
export class SEGpu
{
    /**
     * 当前上下文可用
     * @type {boolean}
     */
    avail = false;

    /**
     * gpu设备实例
     * @type {GPUDevice}
     */
    device = null;

    /**
     * 画布格式
     * @type {GPUTextureFormat}
     */
    canvasFormat = null;


    constructor()
    {
    }

    /**
     * 初始化
     */
    async init()
    {
        let adapter = await navigator.gpu.requestAdapter({
            powerPreference: "high-performance"
        }); // 优先获取高性能gpu适配器

        if (!adapter)
        {
            throw new Error("No appropriate GPUAdapter found.");
        }

        this.device = await adapter.requestDevice(); // 逻辑gpu设备上下文

        this.preferredCanvasFormat = navigator.gpu.getPreferredCanvasFormat(); // 画布的颜色格式

        this.avail = true;

        (async () =>
        { // 处理上下文丢失
            await this.device.lost;
            this.avail = false;
            this.init(); // 尝试重新初始化
        })();
    }
}