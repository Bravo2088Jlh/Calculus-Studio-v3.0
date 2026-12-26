import type { CourseChapter } from '../types'

export const ch8: CourseChapter = {
  "id": "tj-ch8",
  "number": 8,
  "title": "向量代数与空间解析几何",
  "subtitle": "用向量运算刻画空间中的平面、直线、曲面与曲线",
  "sections": [
    {
      "id": "tj-8-1",
      "chapterId": "tj-ch8",
      "number": "8.1",
      "title": "向量及其线性运算",
      "intro": "向量的概念、坐标表示、加法与数乘、模与方向余弦。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-8-1-01",
          "sectionId": "tj-8-1",
          "kind": "definition",
          "title": "向量及其线性运算",
          "brief": "既有大小又有方向的量称向量；坐标表示下加法、数乘按分量进行，模为分量平方和的算术根。",
          "body": [
            "向量：既有大小又有方向的量，记 $\\vec{a}$。大小称模 $|\\vec{a}|$；模为 1 称单位向量，模为 0 称零向量 $\\vec{0}$。",
            "坐标表示：$\\vec{a}=(a_x,a_y,a_z)=a_x\\vec{i}+a_y\\vec{j}+a_z\\vec{k}$。加法、数乘按分量进行：$\\vec{a}+\\vec{b}=(a_x+b_x,\\,a_y+b_y,\\,a_z+b_z)$，$\\lambda\\vec{a}=(\\lambda a_x,\\,\\lambda a_y,\\,\\lambda a_z)$。",
            "模与方向余弦：$|\\vec{a}|=\\sqrt{a_x^2+a_y^2+a_z^2}$；方向余弦 $\\cos\\alpha=\\frac{a_x}{|\\vec{a}|}$，$\\cos\\beta=\\frac{a_y}{|\\vec{a}|}$，$\\cos\\gamma=\\frac{a_z}{|\\vec{a}|}$，满足 $\\cos^2\\alpha+\\cos^2\\beta+\\cos^2\\gamma=1$。"
          ],
          "formulas": [
            "|\\vec{a}|=\\sqrt{a_x^2+a_y^2+a_z^2}",
            "\\cos^2\\alpha+\\cos^2\\beta+\\cos^2\\gamma=1"
          ],
          "tips": [
            "与非零向量 $\\vec{a}$ 同向的单位向量为 $\\frac{\\vec{a}}{|\\vec{a}|}$；方向余弦的平方和恒为 1。"
          ],
          "exampleIds": [
            "te-8-1-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§8.1"
        }
      ],
      "examples": [
        {
          "id": "te-8-1-01",
          "sectionId": "tj-8-1",
          "label": "例 1",
          "problem": "求向量 $\\vec{a}=(1,-2,2)$ 的模、方向余弦及同向单位向量。",
          "solution": [
            "$|\\vec{a}|=\\sqrt{1^2+(-2)^2+2^2}=\\sqrt{9}=3$。",
            "$\\cos\\alpha=\\frac{1}{3}$，$\\cos\\beta=-\\frac{2}{3}$，$\\cos\\gamma=\\frac{2}{3}$。",
            "同向单位向量 $\\frac{\\vec{a}}{|\\vec{a}|}=\\left(\\frac{1}{3},-\\frac{2}{3},\\frac{2}{3}\\right)$。"
          ],
          "answer": "模为 3，方向余弦为 $\\frac{1}{3},-\\frac{2}{3},\\frac{2}{3}$，同向单位向量 $\\left(\\frac{1}{3},-\\frac{2}{3},\\frac{2}{3}\\right)$。",
          "source": "同济《高等数学》（下册）",
          "pages": "§8.1"
        }
      ]
    },
    {
      "id": "tj-8-2",
      "chapterId": "tj-ch8",
      "number": "8.2",
      "title": "数量积 向量积 混合积",
      "intro": "三大向量运算：数量积判垂直求投影，向量积判平行求法向量，混合积判共面求体积。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-8-2-01",
          "sectionId": "tj-8-2",
          "kind": "formula",
          "title": "数量积（点积）",
          "brief": "$\\vec{a}\\cdot\\vec{b}=|\\vec{a}||\\vec{b}|\\cos\\theta=a_xb_x+a_yb_y+a_zb_z$；用于判垂直、求夹角与投影。",
          "body": [
            "定义：$\\vec{a}\\cdot\\vec{b}=|\\vec{a}||\\vec{b}|\\cos\\theta$（$\\theta$ 为夹角），坐标式 $a_xb_x+a_yb_y+a_zb_z$，结果是数量。",
            "垂直判定：$\\vec{a}\\perp\\vec{b}\\iff\\vec{a}\\cdot\\vec{b}=0$；夹角 $\\cos\\theta=\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|}$。",
            "投影：$\\vec{a}$ 在 $\\vec{b}$ 上的投影为 $\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$。物理上恒力做功 $W=\\vec{F}\\cdot\\vec{s}$。"
          ],
          "formulas": [
            "\\vec{a}\\cdot\\vec{b}=a_xb_x+a_yb_y+a_zb_z",
            "\\vec{a}\\perp\\vec{b}\\iff\\vec{a}\\cdot\\vec{b}=0"
          ],
          "tips": [
            "点积判定垂直（$=0$）；求夹角用 $\\cos\\theta=\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|}$，投影需除以被投影向量的模。"
          ],
          "exampleIds": [
            "te-8-2-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§8.2"
        },
        {
          "id": "tc-8-2-02",
          "sectionId": "tj-8-2",
          "kind": "formula",
          "title": "向量积（叉积）",
          "brief": "$\\vec{a}\\times\\vec{b}$ 是向量，模等于平行四边形面积，方向由右手法则确定；用于判平行、求法向量。",
          "body": [
            "定义：$\\vec{a}\\times\\vec{b}$ 是向量，模 $|\\vec{a}\\times\\vec{b}|=|\\vec{a}||\\vec{b}|\\sin\\theta$（以两向量为边的平行四边形面积），方向垂直于两者所在平面，服从右手法则。",
            "坐标式（行列式）：$\\vec{a}\\times\\vec{b}=\\begin{vmatrix}\\vec{i}&\\vec{j}&\\vec{k}\\\\a_x&a_y&a_z\\\\b_x&b_y&b_z\\end{vmatrix}$。",
            "平行判定：$\\vec{a}\\parallel\\vec{b}\\iff\\vec{a}\\times\\vec{b}=\\vec{0}$。叉积是构造平面法向量的基本操作；力矩 $\\vec{M}=\\vec{r}\\times\\vec{F}$。"
          ],
          "formulas": [
            "|\\vec{a}\\times\\vec{b}|=|\\vec{a}||\\vec{b}|\\sin\\theta",
            "\\vec{a}\\parallel\\vec{b}\\iff\\vec{a}\\times\\vec{b}=\\vec{0}"
          ],
          "tips": [
            "叉积判定平行（$=\\vec{0}$），与点积判垂直相反；叉积结果仍是向量，反交换 $\\vec{a}\\times\\vec{b}=-\\vec{b}\\times\\vec{a}$。"
          ],
          "exampleIds": [
            "te-8-2-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§8.2",
          "figure": {
            "src": "/figures/cross.svg",
            "caption": "向量积 $\\vec a\\times\\vec b$ 垂直于 $\\vec a,\\vec b$ 所在平面，模等于平行四边形面积 $|\\vec a||\\vec b|\\sin\\theta$，方向服从右手法则。"
          }
        },
        {
          "id": "tc-8-2-03",
          "sectionId": "tj-8-2",
          "kind": "formula",
          "title": "混合积",
          "brief": "$[\\vec{a}\\vec{b}\\vec{c}]=(\\vec{a}\\times\\vec{b})\\cdot\\vec{c}$ 等于三阶行列式，绝对值为平行六面体体积，为零则三向量共面。",
          "body": [
            "定义：$[\\vec{a}\\vec{b}\\vec{c}]=(\\vec{a}\\times\\vec{b})\\cdot\\vec{c}=\\begin{vmatrix}a_x&a_y&a_z\\\\b_x&b_y&b_z\\\\c_x&c_y&c_z\\end{vmatrix}$，结果是数量。",
            "几何意义：$|[\\vec{a}\\vec{b}\\vec{c}]|$ 等于以三向量为棱的平行六面体体积。",
            "共面判定：$\\vec{a},\\vec{b},\\vec{c}$ 共面 $\\iff[\\vec{a}\\vec{b}\\vec{c}]=0$（行列式为零即线性相关）。"
          ],
          "formulas": [
            "[\\vec{a}\\vec{b}\\vec{c}]=(\\vec{a}\\times\\vec{b})\\cdot\\vec{c}",
            "\\vec{a},\\vec{b},\\vec{c}\\text{ 共面}\\iff[\\vec{a}\\vec{b}\\vec{c}]=0"
          ],
          "tips": [
            "混合积为零判定三向量共面；其绝对值是平行六面体体积，四面体体积为其 $\\frac{1}{6}$。"
          ],
          "exampleIds": [
            "te-8-2-02"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§8.2"
        }
      ],
      "examples": [
        {
          "id": "te-8-2-01",
          "sectionId": "tj-8-2",
          "label": "例 1",
          "problem": "设 $\\vec{a}=(1,2,-1)$，$\\vec{b}=(2,-1,1)$，求 $\\vec{a}\\cdot\\vec{b}$、$\\vec{a}\\times\\vec{b}$ 及夹角余弦。",
          "solution": [
            "$\\vec{a}\\cdot\\vec{b}=1\\cdot2+2\\cdot(-1)+(-1)\\cdot1=2-2-1=-1$。",
            "$\\vec{a}\\times\\vec{b}=\\begin{vmatrix}\\vec{i}&\\vec{j}&\\vec{k}\\\\1&2&-1\\\\2&-1&1\\end{vmatrix}=(2\\cdot1-(-1)(-1),\\,(-1)\\cdot2-1\\cdot1,\\,1\\cdot(-1)-2\\cdot2)=(1,-3,-5)$。",
            "$|\\vec{a}|=\\sqrt{6}$，$|\\vec{b}|=\\sqrt{6}$，故 $\\cos\\theta=\\frac{-1}{6}$。"
          ],
          "answer": "$\\vec{a}\\cdot\\vec{b}=-1$，$\\vec{a}\\times\\vec{b}=(1,-3,-5)$，$\\cos\\theta=-\\frac{1}{6}$。",
          "source": "同济《高等数学》（下册）",
          "pages": "§8.2"
        },
        {
          "id": "te-8-2-02",
          "sectionId": "tj-8-2",
          "label": "例 2",
          "problem": "判断向量 $\\vec{a}=(1,2,-1)$，$\\vec{b}=(2,-1,1)$，$\\vec{c}=(3,1,0)$ 是否共面。",
          "solution": [
            "计算混合积 $[\\vec{a}\\vec{b}\\vec{c}]=\\begin{vmatrix}1&2&-1\\\\2&-1&1\\\\3&1&0\\end{vmatrix}$。",
            "按第一行展开：$=1\\cdot((-1)\\cdot0-1\\cdot1)-2\\cdot(2\\cdot0-1\\cdot3)+(-1)\\cdot(2\\cdot1-(-1)\\cdot3)$。",
            "$=-1+6-5=0$，故三向量共面。"
          ],
          "answer": "混合积为 0，三向量共面。",
          "source": "同济《高等数学》（下册）",
          "pages": "§8.2"
        }
      ]
    },
    {
      "id": "tj-8-3",
      "chapterId": "tj-ch8",
      "number": "8.3",
      "title": "平面及其方程",
      "intro": "点法式、一般式、截距式；两平面夹角与点到平面的距离。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-8-3-01",
          "sectionId": "tj-8-3",
          "kind": "method",
          "title": "平面的方程",
          "brief": "点法式 $A(x-x_0)+B(y-y_0)+C(z-z_0)=0$（法向量 $(A,B,C)$）；一般式、截距式与点到平面距离公式。",
          "body": [
            "点法式：过点 $(x_0,y_0,z_0)$、法向量 $\\vec{n}=(A,B,C)$ 的平面为 $A(x-x_0)+B(y-y_0)+C(z-z_0)=0$。",
            "一般式 $Ax+By+Cz+D=0$；截距式 $\\frac{x}{a}+\\frac{y}{b}+\\frac{z}{c}=1$（$a,b,c$ 为三轴上的截距）。",
            "两平面夹角 $\\cos\\theta=\\frac{|\\vec{n}_1\\cdot\\vec{n}_2|}{|\\vec{n}_1||\\vec{n}_2|}$；点 $(x_0,y_0,z_0)$ 到平面 $Ax+By+Cz+D=0$ 的距离 $d=\\frac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}$。"
          ],
          "formulas": [
            "A(x-x_0)+B(y-y_0)+C(z-z_0)=0",
            "d=\\frac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}"
          ],
          "tips": [
            "平面的「身份」由法向量确定；两平面夹角取法向量夹角的锐角（点积加绝对值）。"
          ],
          "exampleIds": [
            "te-8-3-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§8.3"
        }
      ],
      "examples": [
        {
          "id": "te-8-3-01",
          "sectionId": "tj-8-3",
          "label": "例 1",
          "problem": "求过点 $(1,2,-1)$ 且以 $\\vec{n}=(2,-1,3)$ 为法向量的平面方程，并求原点到该平面的距离。",
          "solution": [
            "点法式：$2(x-1)-(y-2)+3(z+1)=0$，化简得 $2x-y+3z+3=0$。",
            "原点 $(0,0,0)$ 到平面的距离 $d=\\frac{|3|}{\\sqrt{4+1+9}}=\\frac{3}{\\sqrt{14}}$。"
          ],
          "answer": "平面 $2x-y+3z+3=0$，距离 $\\frac{3}{\\sqrt{14}}$。",
          "source": "同济《高等数学》（下册）",
          "pages": "§8.3"
        }
      ]
    },
    {
      "id": "tj-8-4",
      "chapterId": "tj-ch8",
      "number": "8.4",
      "title": "空间直线及其方程",
      "intro": "一般式、对称式（点向式）、参数式；直线与平面的夹角及位置关系。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-8-4-01",
          "sectionId": "tj-8-4",
          "kind": "method",
          "title": "空间直线的方程",
          "brief": "一般式（两平面交线）、对称式 $\\frac{x-x_0}{m}=\\frac{y-y_0}{n}=\\frac{z-z_0}{p}$、参数式；方向向量决定直线方向。",
          "body": [
            "一般式：两平面交线 $\\begin{cases}A_1x+B_1y+C_1z+D_1=0\\\\A_2x+B_2y+C_2z+D_2=0\\end{cases}$，方向向量 $\\vec{s}=\\vec{n}_1\\times\\vec{n}_2$。",
            "对称式（点向式）：$\\frac{x-x_0}{m}=\\frac{y-y_0}{n}=\\frac{z-z_0}{p}$，$\\vec{s}=(m,n,p)$ 为方向向量；参数式 $x=x_0+mt,\\ y=y_0+nt,\\ z=z_0+pt$。",
            "直线与平面夹角 $\\sin\\varphi=\\frac{|\\vec{s}\\cdot\\vec{n}|}{|\\vec{s}||\\vec{n}|}$；$\\vec{s}\\cdot\\vec{n}=0$ 时直线平行于平面（或在平面内），$\\vec{s}\\parallel\\vec{n}$ 时直线垂直于平面。"
          ],
          "formulas": [
            "\\frac{x-x_0}{m}=\\frac{y-y_0}{n}=\\frac{z-z_0}{p}",
            "\\sin\\varphi=\\frac{|\\vec{s}\\cdot\\vec{n}|}{|\\vec{s}||\\vec{n}|}"
          ],
          "tips": [
            "直线方向是 $\\vec{s}$、平面方向是法向量 $\\vec{n}$：$\\vec{s}\\perp\\vec{n}$ 时直线平行于平面或在平面内（如 $x$ 轴在 $z=0$ 内），$\\vec{s}\\parallel\\vec{n}$ 时直线垂直平面——勿混淆。"
          ],
          "exampleIds": [
            "te-8-4-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§8.4"
        }
      ],
      "examples": [
        {
          "id": "te-8-4-01",
          "sectionId": "tj-8-4",
          "label": "例 1",
          "problem": "求直线 $L:\\frac{x-1}{1}=\\frac{y}{-1}=\\frac{z+2}{2}$ 与平面 $\\Pi:x-y+2z=1$ 的交点与夹角。",
          "solution": [
            "方向向量 $\\vec{s}=(1,-1,2)$，法向量 $\\vec{n}=(1,-1,2)$，$\\vec{s}=\\vec{n}$，故直线垂直于平面，夹角 $\\varphi=\\frac{\\pi}{2}$。",
            "参数化 $x=1+t,\\ y=-t,\\ z=-2+2t$，代入平面：$(1+t)-(-t)+2(-2+2t)=1$，即 $6t-3=1$，得 $t=\\frac{2}{3}$。",
            "交点为 $\\left(\\frac{5}{3},-\\frac{2}{3},-\\frac{2}{3}\\right)$。"
          ],
          "answer": "交点 $\\left(\\frac{5}{3},-\\frac{2}{3},-\\frac{2}{3}\\right)$，夹角 $\\frac{\\pi}{2}$。",
          "source": "同济《高等数学》（下册）",
          "pages": "§8.4"
        }
      ]
    },
    {
      "id": "tj-8-5",
      "chapterId": "tj-ch8",
      "number": "8.5",
      "title": "曲面及其方程",
      "intro": "旋转曲面、柱面、锥面的形成；九种二次曲面标准方程与截痕法。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-8-5-01",
          "sectionId": "tj-8-5",
          "kind": "definition",
          "title": "旋转曲面与柱面",
          "brief": "平面曲线绕定直线旋转得旋转曲面（绕轴坐标不变，另一坐标换为到轴距离）；母线沿准线平行移动得柱面。",
          "body": [
            "旋转曲面：$yOz$ 面上曲线 $f(y,z)=0$ 绕 $z$ 轴旋转，将 $y$ 换为 $\\pm\\sqrt{x^2+y^2}$，得 $f(\\pm\\sqrt{x^2+y^2},z)=0$。绕哪个轴旋转，该轴坐标保持不变。",
            "柱面：动直线（母线）沿定曲线（准线）平行移动形成。方程缺一个变量时，解集沿缺失变量的方向延伸；当横截面是适当的平面曲线时得到柱面，如 $x^2+y^2=R^2$（$R>0$）是母线平行于 $z$ 轴的圆柱面（$x^2+y^2=0$ 则只给出一条直线）。",
            "锥面：过定点的动直线沿定曲线移动形成，二次锥面 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=0$。"
          ],
          "formulas": [
            "f(y,z)=0\\text{ 绕 }z\\text{ 轴}\\ \\Rightarrow\\ f(\\pm\\sqrt{x^2+y^2},z)=0"
          ],
          "tips": [
            "旋转曲面：绕 $z$ 轴则 $z$ 不变、$y\\to\\pm\\sqrt{x^2+y^2}$；方程缺某变量即为母线平行于该轴的柱面。"
          ],
          "exampleIds": [
            "te-8-5-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§8.5"
        },
        {
          "id": "tc-8-5-02",
          "sectionId": "tj-8-5",
          "kind": "formula",
          "title": "二次曲面标准方程",
          "brief": "椭球面、单叶/双叶双曲面、椭圆/双曲抛物面、二次锥面等标准型，用截痕法认识其形状。",
          "body": [
            "椭球面 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1$；单叶双曲面 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=1$；双叶双曲面 $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=1$。",
            "椭圆抛物面 $z=\\frac{x^2}{a^2}+\\frac{y^2}{b^2}$；双曲抛物面（马鞍面）$z=\\frac{x^2}{a^2}-\\frac{y^2}{b^2}$；二次锥面 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=0$。",
            "认识曲面用截痕法：用平行于坐标面的平面去截，观察截线（椭圆、双曲线、抛物线）随高度的变化。"
          ],
          "formulas": [
            "\\frac{x^2}{a^2}+\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1\\ (\\text{椭球面})",
            "z=\\frac{x^2}{a^2}-\\frac{y^2}{b^2}\\ (\\text{马鞍面})"
          ],
          "tips": [
            "单叶双曲面「一项负」、双叶双曲面「两项负」；马鞍面 $z=x^2-y^2$ 沿两轴方向一凹一凸。"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§8.5",
          "figure": {
            "src": "/figures/quadric.svg",
            "caption": "常见二次曲面：椭球面、单叶双曲面、双曲抛物面（马鞍面）等，用平行坐标面的截痕法识别。"
          },
          "exampleIds": [
            "te-8-5-01"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-8-5-01",
          "sectionId": "tj-8-5",
          "label": "例 1",
          "problem": "求 $yOz$ 面上抛物线 $z=y^2$ 绕 $z$ 轴旋转所得旋转曲面的方程。",
          "solution": [
            "绕 $z$ 轴旋转，$z$ 不变，将 $y$ 换为 $\\pm\\sqrt{x^2+y^2}$。",
            "代入 $z=y^2$ 得 $z=(\\pm\\sqrt{x^2+y^2})^2=x^2+y^2$。",
            "即旋转抛物面 $z=x^2+y^2$。"
          ],
          "answer": "$z=x^2+y^2$（旋转抛物面）。",
          "source": "同济《高等数学》（下册）",
          "pages": "§8.5"
        }
      ]
    },
    {
      "id": "tj-8-6",
      "chapterId": "tj-ch8",
      "number": "8.6",
      "title": "空间曲线及其方程",
      "intro": "空间曲线的一般式与参数式；空间曲线在坐标面上的投影。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-8-6-01",
          "sectionId": "tj-8-6",
          "kind": "method",
          "title": "空间曲线与投影",
          "brief": "空间曲线用两曲面交线（一般式）或参数式表示；向坐标面投影需消去对应变量得投影柱面。",
          "body": [
            "一般式：两曲面交线 $\\begin{cases}F(x,y,z)=0\\\\G(x,y,z)=0\\end{cases}$；参数式 $x=x(t),\\ y=y(t),\\ z=z(t)$。",
            "向 $xOy$ 面投影：从方程组消去 $z$ 得投影柱面 $H(x,y)=0$，投影曲线为 $\\begin{cases}H(x,y)=0\\\\z=0\\end{cases}$。",
            "同理消去 $x$（或 $y$）得向 $yOz$（或 $xOz$）面的投影柱面。"
          ],
          "formulas": [
            "\\begin{cases}F(x,y,z)=0\\\\G(x,y,z)=0\\end{cases}\\xrightarrow{\\text{消 }z}\\begin{cases}H(x,y)=0\\\\z=0\\end{cases}"
          ],
          "tips": [
            "求投影曲线先消去被投影坐标变量得投影柱面，再联立该坐标面方程（如 $z=0$）。"
          ],
          "exampleIds": [
            "te-8-6-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§8.6"
        }
      ],
      "examples": [
        {
          "id": "te-8-6-01",
          "sectionId": "tj-8-6",
          "label": "例 1",
          "problem": "求曲线 $\\begin{cases}z=x^2+y^2\\\\z=2-x^2-y^2\\end{cases}$ 在 $xOy$ 面上的投影曲线。",
          "solution": [
            "两式相加消去 $x^2+y^2$：$2z=2$，即 $z=1$；代回得 $x^2+y^2=1$。",
            "投影柱面为 $x^2+y^2=1$，投影曲线为 $\\begin{cases}x^2+y^2=1\\\\z=0\\end{cases}$。"
          ],
          "answer": "投影曲线为 $xOy$ 面上的圆 $x^2+y^2=1$（$z=0$）。",
          "source": "同济《高等数学》（下册）",
          "pages": "§8.6"
        }
      ]
    }
  ]
}
