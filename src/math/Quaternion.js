/**
 * 四元数类
 */
export class Quaternion
{
    /**
     * 向量中的第个1值
     * @type {number}
     */
    x;
    /**
     * 向量中的第个2值
     * @type {number}
     */
    y;
    /**
     * 向量中的第个3值
     * @type {number}
     */
    z;
    /**
     * 向量中的第个4值
     * @type {number}
     */
    w;

    /**
     * @param {number} [x]
     * @param {number} [y]
     * @param {number} [z]
     * @param {number} [w]
     */
    constructor(x = 0, y = 0, z = 0, w = 1)
    {
        this.x = x;
        this.y = y;
        this.z = z;
        this.w = w;
    }

    /**
     * 球面线性插值
     * @param {Quaternion} q
     * @param {number} t 第一个四元数(this)的权重
     */
    slerp(q, t)
    {
        let ax = this.x, ay = this.y, az = this.z, aw = this.w;
        let bx = q.x, by = q.y, bz = q.z, bw = q.w;
        let cosHalfTheta = aw * bw + ax * bx + ay * by + az * bz;
        if (Math.abs(cosHalfTheta) >= 0.9997)
        {
            return new Quaternion(ax, ay, az, aw);
        }
        let halfTheta = Math.acos(cosHalfTheta);
        let sinHalfTheta = Math.sqrt(1.0 - (cosHalfTheta * cosHalfTheta));
        // 若夹角为180则结果不确定 可以绕任何与其垂直的轴旋转
        // if (Math.abs(sinHalfTheta) < 0.0003)
        // {
        //     return new Quaternion(
        //         (ax * 0.5 + bx * 0.5),
        //         (ay * 0.5 + by * 0.5),
        //         (az * 0.5 + bz * 0.5),
        //         (aw * 0.5 + bw * 0.5)
        //     );
        // }
        let ratioA = Math.sin((1 - t) * halfTheta) / sinHalfTheta;
        let ratioB = Math.sin(t * halfTheta) / sinHalfTheta;
        return new Quaternion(
            (ax * ratioA + bx * ratioB),
            (ay * ratioA + by * ratioB),
            (az * ratioA + bz * ratioB),
            (aw * ratioA + bw * ratioB)
        );
    }


    /**
     * 欧拉角到四元数
     * 旋转顺序ZYX
     * 单位为弧度
     * @param {number} x
     * @param {number} y
     * @param {number} z
     */
    static Euler2Quaternion(x, y, z)
    {
        return new Quaternion(
            Math.sin(x * 0.5) * Math.cos(y * 0.5) * Math.cos(z * 0.5) -
            Math.cos(x * 0.5) * Math.sin(y * 0.5) * Math.sin(z * 0.5),

            Math.cos(x * 0.5) * Math.sin(y * 0.5) * Math.cos(z * 0.5) +
            Math.sin(x * 0.5) * Math.cos(y * 0.5) * Math.sin(z * 0.5),

            Math.cos(x * 0.5) * Math.cos(y * 0.5) * Math.sin(z * 0.5) -
            Math.sin(x * 0.5) * Math.sin(y * 0.5) * Math.cos(z * 0.5),

            Math.cos(x * 0.5) * Math.cos(y * 0.5) * Math.cos(z * 0.5) +
            Math.sin(x * 0.5) * Math.sin(y * 0.5) * Math.sin(z * 0.5)
        );
    }

    /**
     * 四元数相乘
     * @param {Quaternion} q
     * @returns {Quaternion}
     */
    multiply(q)
    {
        return new Quaternion(
            this.x * q.w + this.y * q.z - this.z * q.y + this.w * q.x,
            -this.x * q.z + this.y * q.w + this.z * q.x + this.w * q.y,
            this.x * q.y - this.y * q.x + this.z * q.w + this.w * q.z,
            -this.x * q.x - this.y * q.y - this.z * q.z + this.w * q.w
        );
    }

    /**
     * 取共轭四元数
     * @returns {Quaternion}
     */
    conjugate()
    {
        return new Quaternion(
            -this.x,
            -this.y,
            -this.z,
            this.w
        );
    }


    /**
     * 归一化
     * 不改变原四元数
     * @returns {Quaternion}
     */
    normalize()
    {
        let multiple = 1 / Math.hypot(this.x, this.y, this.z, this.w);
        if (multiple != Infinity)
            return new Quaternion(
                this.x * multiple,
                this.y * multiple,
                this.z * multiple,
                this.w * multiple
            );
        else
            return new Quaternion();
    }
}

/**
 * 通过数组构造一个四元数类
 * @param {Array<number>} a
 * @returns {Quaternion}
 */
export function arrayToQuaternion(a)
{
    return new Quaternion(a[0], a[1], a[2], a[3]);
}