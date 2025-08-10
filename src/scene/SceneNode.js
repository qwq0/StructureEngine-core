import { Mat4 } from "../math/Mat4.js";
import { SceneObject } from "./objects/SceneObject.js";

/**
 * 场景节点类
 */
export class SceneNode
{
    /**
     * 子节点
     * @type {Array<SceneNode>}
     */
    child = [];

    /**
     * 局部矩阵
     */
    #localMat = Mat4.iden();

    /**
     * 世界矩阵
     */
    #worldMat = Mat4.iden();

    /**
     * 矩阵需要更新标记
     */
    #matNeedUpdate = null;

    /**
     * 此节点上的物体
     * @type {SceneObject}
     */
    object = null;


    /**
     * 更新世界矩阵
     * @param {Mat4} parentMat
     */
    updateMat(parentMat)
    {
        let nowWorldMat = parentMat.multiply(this.#localMat);
        this.#worldMat = nowWorldMat;
        for (let o of this.child)
        {
            if (o.#matNeedUpdate)
            {
                o.updateMat(nowWorldMat);
            }
        }
    }
}