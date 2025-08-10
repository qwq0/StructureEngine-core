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


    const adapter = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance"
    }); // gpu适配器

    if (!adapter)
    {
        throw new Error("No appropriate GPUAdapter found.");
    }

    const device = await adapter.requestDevice(); // 逻辑gpu设备上下文

    const canvasContext = canvasElement.getContext("webgpu"); // 画布上下文

    const canvasFormat = navigator.gpu.getPreferredCanvasFormat(); // 画布的颜色格式

    canvasContext.configure({
        device: device,
        format: canvasFormat
    }); // 配置画布

    // 命令编码器
    const commandEncoder = device.createCommandEncoder();

    { // 渲染流程
        const pass = commandEncoder.beginRenderPass({
            colorAttachments: [{
                view: canvasContext.getCurrentTexture().createView(),
                loadOp: "clear",
                storeOp: "store",
            }]
        });


        { // 渲染流程 - 绘制图形
            const vertices = new Float32Array([
                -0.8, -0.8,
                0.8, -0.8,
                0.8, 0.8,

                -0.8, -0.8,
                0.8, 0.8,
                -0.8, 0.8,
            ]);

            // 顶点缓冲区
            const vertexBuffer = device.createBuffer({
                label: "Cell vertices",
                size: vertices.byteLength,
                usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST,
            });

            device.queue.writeBuffer(vertexBuffer, 0, vertices);

            const vertexBufferLayout = {
                arrayStride: 8,
                attributes: [
                    {
                        /** @type {GPUVertexFormat} */
                        format: "float32x2",
                        offset: 0,
                        shaderLocation: 0
                    }
                ],
            };

            const cellShaderModule = device.createShaderModule({
                label: "Cell shader",
                code: `
                    @vertex
                    fn vertexMain(@location(0) pos: vec2f) -> @builtin(position) vec4f
                    {
                        return vec4f(pos.x, pos.y, 0, 1);
                    }
    
                    @fragment
                    fn fragmentMain() -> @location(0) vec4f
                    {
                        return vec4f(1, 0, 0, 1);
                    }
                `
            });

            const cellPipeline = device.createRenderPipeline({
                label: "Cell pipeline",
                layout: "auto",
                vertex: {
                    module: cellShaderModule,
                    entryPoint: "vertexMain",
                    buffers: [vertexBufferLayout]
                },
                fragment: {
                    module: cellShaderModule,
                    entryPoint: "fragmentMain",
                    targets: [{
                        format: canvasFormat
                    }]
                }
            });


            pass.setPipeline(cellPipeline);
            pass.setVertexBuffer(0, vertexBuffer);
            pass.draw(vertices.length / 2);
        }


        pass.end();

        let commandBuffer = commandEncoder.finish(); // 获取编码后的命令缓冲区
        device.queue.submit([ // 提交命令
            commandBuffer
        ]);
    }
})();