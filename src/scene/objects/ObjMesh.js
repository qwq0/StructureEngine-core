/**
 * 物体的面数据
 */
export class ObjMesh
{
    /**
     * 顶点坐标向量
     * 每个顶点3个数字 表示此顶点xyz
     * 当不适用顶点索引模式时 每三个顶点(共9个数字)表示一个三角面
     * @type {Float32Array}
     */
    pos = null;

    /**
     * 顶点索引数组
     * 可以没有此数组 若此数组不存在则表示不使用顶点索引模式
     * 每个面3个数字 表示pos中对应的点
     * @type {Uint32Array}
     */
    ind = null;

    /**
     * 法线方向向量
     * 每个顶点3个 表示法线方向xyz
     * @type {Float32Array}
     */
    normal = null;

    /**
     * 顶点坐标数组中顶点的个数
     * @type {number}
     */
    posLen = 0;

    /**
     * 纹理
     * @type {import("../texture/Texture").Texture}
     */
    tex = null;

    /**
     * 纹理坐标向量
     * 每个顶点2个 表示纹理坐标uv
     * @type {Float32Array}
     */
    texPos = null;

    /**
     * 此物体的渲染模式
     * @type {number}
     */
    mode = 0;

    /**
     * 此物体被遮挡
     * 当物体实例化渲染时无效
     * 当关闭遮挡剔除时不会被更新且无效
     * @type {boolean}
     */
    occluded = false;

    /**
     * @param {Float32Array | Array<number>} pos
     * @param {import("../texture/Texture").Texture} tex
     * @param {Float32Array | Array<number>} texPos
     * @param {Float32Array | Array<number>} normal
     * @param {number} [mode]
     * @param {Uint32Array | Array<number>} [ind]
     */
    constructor(pos, tex, texPos, normal, mode = 0, ind = null)
    {
        if (pos instanceof Float32Array)
            this.pos = pos;
        else
            this.pos = new Float32Array(pos);

        if (mode == 0) // 三角形
            this.posLen = Math.floor(pos.length / 3);
        else
            throw "drawMode error";

        this.tex = tex;

        if (texPos instanceof Float32Array)
            this.texPos = texPos;
        else
            this.texPos = new Float32Array(texPos);

        if (normal instanceof Float32Array)
            this.normal = normal;
        else
            this.normal = new Float32Array(normal);

        this.mode = mode;

        if (ind)
        {
            if (ind instanceof Uint32Array)
                this.ind = ind;
            else
                this.ind = new Uint32Array(ind);
        }
    }
}