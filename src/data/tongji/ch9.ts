import type { CourseChapter } from '../types'

export const ch9: CourseChapter = {
  "id": "tj-ch9",
  "number": 9,
  "title": "多元函数微分法及其应用",
  "subtitle": "偏导数、全微分、链式法则、梯度与多元极值",
  "sections": [
    {
      "id": "tj-9-1",
      "chapterId": "tj-ch9",
      "number": "9.1",
      "title": "多元函数的基本概念",
      "intro": "多元函数的极限与连续：极限要求沿任何路径趋近都得同一值。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-9-1-01",
          "sectionId": "tj-9-1",
          "kind": "definition",
          "title": "多元函数的极限与连续",
          "brief": "二元函数极限要求沿任何路径趋近都得同一值；连续即极限值等于函数值。",
          "body": [
            "二元函数 $z=f(x,y)$：对平面点集 $D$ 内每一点 $(x,y)$，按法则对应唯一实数 $z$，$D$ 为定义域。",
            "极限：$\\lim_{(x,y)\\to(x_0,y_0)}f(x,y)=A$ 要求点 $(x,y)$ 以任何方式趋近 $(x_0,y_0)$ 时 $f$ 都趋于 $A$。沿两条不同路径得不同极限即可断定极限不存在。",
            "连续：$\\lim_{(x,y)\\to(x_0,y_0)}f(x,y)=f(x_0,y_0)$。多元初等函数在其定义区域内连续。"
          ],
          "formulas": [
            "\\lim_{(x,y)\\to(x_0,y_0)}f(x,y)=f(x_0,y_0)\\ (\\text{连续})"
          ],
          "tips": [
            "证极限不存在：找两条路径（如 $y=kx$、$y=x^2$）使极限不同；多元极限比一元严格，须所有路径一致。"
          ],
          "exampleIds": [
            "te-9-1-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§9.1"
        }
      ],
      "examples": [
        {
          "id": "te-9-1-01",
          "sectionId": "tj-9-1",
          "label": "例 1",
          "problem": "讨论 $f(x,y)=\\frac{xy}{x^2+y^2}$ 在 $(0,0)$ 处的极限是否存在。",
          "solution": [
            "沿 $y=kx$ 趋近：$f(x,kx)=\\frac{kx^2}{x^2+k^2x^2}=\\frac{k}{1+k^2}$。",
            "结果随 $k$ 变化（$k=0$ 得 0，$k=1$ 得 $\\frac{1}{2}$），不同路径极限不同。",
            "故 $\\lim_{(x,y)\\to(0,0)}f(x,y)$ 不存在。"
          ],
          "answer": "极限不存在。",
          "source": "同济《高等数学》（下册）",
          "pages": "§9.1"
        }
      ]
    },
    {
      "id": "tj-9-2",
      "chapterId": "tj-ch9",
      "number": "9.2",
      "title": "偏导数",
      "intro": "偏导数的定义与计算；混合偏导数相等定理。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-9-2-01",
          "sectionId": "tj-9-2",
          "kind": "definition",
          "title": "偏导数",
          "brief": "对某一变量求导时把其余变量视为常数；混偏导连续时与求导次序无关。",
          "body": [
            "定义：$f_x(x_0,y_0)=\\lim_{\\Delta x\\to0}\\frac{f(x_0+\\Delta x,y_0)-f(x_0,y_0)}{\\Delta x}$，即固定 $y$ 对 $x$ 的普通导数，记 $\\frac{\\partial z}{\\partial x}$、$z_x$。",
            "计算：对谁求偏导就把其他变量当常数，一元求导法则直接适用。",
            "混偏导相等定理：若 $f_{xy}$、$f_{yx}$ 在区域内连续，则 $f_{xy}=f_{yx}$（与求导次序无关）。"
          ],
          "formulas": [
            "f_x=\\frac{\\partial z}{\\partial x},\\quad f_{xy}=f_{yx}\\ (\\text{连续时})"
          ],
          "tips": [
            "偏导数存在 ≠ 可微（多元与一元不同）；求 $f_x$ 时把 $y$ 当常数。"
          ],
          "exampleIds": [
            "te-9-2-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§9.2",
          "figure": {
            "src": "/figures/partial.svg",
            "caption": "偏导数 $f_x(x_0,y_0)$ 是固定 $y=y_0$ 截曲面所得曲线在 $P$ 处的切线斜率，即沿 $x$ 方向的变化率。"
          }
        }
      ],
      "examples": [
        {
          "id": "te-9-2-01",
          "sectionId": "tj-9-2",
          "label": "例 1",
          "problem": "设 $z=x^2y+\\sin(xy)$，求 $\\frac{\\partial z}{\\partial x}$、$\\frac{\\partial z}{\\partial y}$ 及 $\\frac{\\partial^2 z}{\\partial x\\partial y}$。",
          "solution": [
            "$\\frac{\\partial z}{\\partial x}=2xy+y\\cos(xy)$（把 $y$ 当常数）。",
            "$\\frac{\\partial z}{\\partial y}=x^2+x\\cos(xy)$。",
            "$\\frac{\\partial^2 z}{\\partial x\\partial y}=\\frac{\\partial}{\\partial y}(2xy+y\\cos(xy))=2x+\\cos(xy)-xy\\sin(xy)$。"
          ],
          "answer": "$z_x=2xy+y\\cos(xy)$，$z_y=x^2+x\\cos(xy)$，$z_{xy}=2x+\\cos(xy)-xy\\sin(xy)$。",
          "source": "同济《高等数学》（下册）",
          "pages": "§9.2"
        }
      ]
    },
    {
      "id": "tj-9-3",
      "chapterId": "tj-ch9",
      "number": "9.3",
      "title": "全微分",
      "intro": "全微分的定义、可微的必要与充分条件、线性近似。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-9-3-01",
          "sectionId": "tj-9-3",
          "kind": "theorem",
          "title": "全微分与可微条件",
          "brief": "$dz=f_x\\,dx+f_y\\,dy$；偏导连续是可微的充分条件，可微必连续且偏导存在。",
          "body": [
            "全微分：若 $\\Delta z=f_x\\Delta x+f_y\\Delta y+o(\\rho)$（$\\rho=\\sqrt{\\Delta x^2+\\Delta y^2}$），则称可微，$dz=f_x\\,dx+f_y\\,dy$。",
            "关系：可微 $\\Rightarrow$ 连续且偏导存在；偏导存在 $\\not\\Rightarrow$ 可微；偏导连续 $\\Rightarrow$ 可微（充分条件）。",
            "近似：$\\Delta z\\approx dz=f_x\\Delta x+f_y\\Delta y$，用于误差估计与近似计算。"
          ],
          "formulas": [
            "dz=\\frac{\\partial z}{\\partial x}dx+\\frac{\\partial z}{\\partial y}dy"
          ],
          "tips": [
            "一元中可导=可微，多元中偏导存在未必可微；偏导连续才是可微的充分条件。"
          ],
          "exampleIds": [
            "te-9-3-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§9.3",
          "figure": {
            "src": "/figures/tangentplane.svg",
            "caption": "全微分 $dz=f_x\\,dx+f_y\\,dy$ 是切平面的增量，以切平面近似曲面（「以平代曲」），$\\Delta z\\approx dz$。"
          }
        }
      ],
      "examples": [
        {
          "id": "te-9-3-01",
          "sectionId": "tj-9-3",
          "label": "例 1",
          "problem": "求 $z=x^2y$ 在点 $(1,2)$ 处的全微分。",
          "solution": [
            "$z_x=2xy$，$z_y=x^2$；在 $(1,2)$ 处 $z_x=4$，$z_y=1$。",
            "故 $dz=4\\,dx+1\\,dy=4dx+dy$。"
          ],
          "answer": "$dz=4dx+dy$。",
          "source": "同济《高等数学》（下册）",
          "pages": "§9.3"
        }
      ]
    },
    {
      "id": "tj-9-4",
      "chapterId": "tj-ch9",
      "number": "9.4",
      "title": "多元复合函数的求导法则",
      "intro": "链式法则：全导数与偏导数情形，分叉图每条路径一项、所有路径求和。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-9-4-01",
          "sectionId": "tj-9-4",
          "kind": "method",
          "title": "链式法则",
          "brief": "画分叉图，每条从因变量到自变量的路径贡献一项（各层偏导相乘），所有路径求和。",
          "body": [
            "全导数：$z=f(u,v)$，$u=\\varphi(t)$，$v=\\psi(t)$，则 $\\frac{dz}{dt}=\\frac{\\partial z}{\\partial u}\\frac{du}{dt}+\\frac{\\partial z}{\\partial v}\\frac{dv}{dt}$。",
            "偏导链式：$z=f(u,v)$，$u=\\varphi(x,y)$，$v=\\psi(x,y)$，则 $\\frac{\\partial z}{\\partial x}=\\frac{\\partial z}{\\partial u}\\frac{\\partial u}{\\partial x}+\\frac{\\partial z}{\\partial v}\\frac{\\partial v}{\\partial x}$，对 $y$ 同理。",
            "规律：分叉图中每条路径对应一项乘积，路径数即项数——漏项是最常见错误。抽象函数 $f_u,f_v$ 仍保持原中间变量。"
          ],
          "formulas": [
            "\\frac{\\partial z}{\\partial x}=\\frac{\\partial z}{\\partial u}\\frac{\\partial u}{\\partial x}+\\frac{\\partial z}{\\partial v}\\frac{\\partial v}{\\partial x}"
          ],
          "tips": [
            "链式法则按分叉图「每条路径一项、所有路径求和」；求二阶偏导时 $f_u,f_v$ 仍是中间变量的函数，需再次链式。"
          ],
          "exampleIds": [
            "te-9-4-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§9.4"
        }
      ],
      "examples": [
        {
          "id": "te-9-4-01",
          "sectionId": "tj-9-4",
          "label": "例 1",
          "problem": "设 $w=f(x+y+z,\\,xyz)$，$f$ 具有二阶连续偏导数，求 $\\frac{\\partial w}{\\partial x}$。",
          "solution": [
            "令 $u=x+y+z$，$v=xyz$，则 $w=f(u,v)$。",
            "$\\frac{\\partial w}{\\partial x}=f_u\\cdot\\frac{\\partial u}{\\partial x}+f_v\\cdot\\frac{\\partial v}{\\partial x}=f_u\\cdot1+f_v\\cdot yz$。",
            "即 $\\frac{\\partial w}{\\partial x}=f_u+yz\\,f_v$（$f_u,f_v$ 仍为 $u,v$ 的函数）。"
          ],
          "answer": "$\\frac{\\partial w}{\\partial x}=f_u+yz\\,f_v$。",
          "source": "同济《高等数学》（下册）",
          "pages": "§9.4"
        }
      ]
    },
    {
      "id": "tj-9-5",
      "chapterId": "tj-ch9",
      "number": "9.5",
      "title": "隐函数的求导公式",
      "intro": "由 $F(x,y)=0$、$F(x,y,z)=0$ 确定的隐函数的求导公式。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-9-5-01",
          "sectionId": "tj-9-5",
          "kind": "formula",
          "title": "隐函数求导公式",
          "brief": "$F(x,y)=0$ 给 $\\frac{dy}{dx}=-\\frac{F_x}{F_y}$；$F(x,y,z)=0$ 给 $z_x=-\\frac{F_x}{F_z}$、$z_y=-\\frac{F_y}{F_z}$。",
          "body": [
            "一元隐函数：$F(x,y)=0$ 确定 $y=y(x)$，则 $\\frac{dy}{dx}=-\\frac{F_x}{F_y}$（$F_y\\neq0$）。",
            "二元隐函数：$F(x,y,z)=0$ 确定 $z=z(x,y)$，则 $\\frac{\\partial z}{\\partial x}=-\\frac{F_x}{F_z}$，$\\frac{\\partial z}{\\partial y}=-\\frac{F_y}{F_z}$（$F_z\\neq0$）。",
            "注意负号；也可方程两边直接对自变量求导（把 $y$ 或 $z$ 看作函数）再解出导数。"
          ],
          "formulas": [
            "\\frac{dy}{dx}=-\\frac{F_x}{F_y}",
            "\\frac{\\partial z}{\\partial x}=-\\frac{F_x}{F_z}"
          ],
          "tips": [
            "隐函数求导公式带负号 $-\\frac{F_x}{F_y}$，切勿漏；分母是对「因变量」的偏导。"
          ],
          "exampleIds": [
            "te-9-5-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§9.5"
        }
      ],
      "examples": [
        {
          "id": "te-9-5-01",
          "sectionId": "tj-9-5",
          "label": "例 1",
          "problem": "设 $x^2+y^2+z^2=4z$ 确定 $z=z(x,y)$，求 $\\frac{\\partial z}{\\partial x}$。",
          "solution": [
            "令 $F=x^2+y^2+z^2-4z$，则 $F_x=2x$，$F_z=2z-4$。",
            "$\\frac{\\partial z}{\\partial x}=-\\frac{F_x}{F_z}=-\\frac{2x}{2z-4}=\\frac{x}{2-z}$。"
          ],
          "answer": "$\\frac{\\partial z}{\\partial x}=\\frac{x}{2-z}$。",
          "source": "同济《高等数学》（下册）",
          "pages": "§9.5"
        }
      ]
    },
    {
      "id": "tj-9-6",
      "chapterId": "tj-ch9",
      "number": "9.6",
      "title": "多元函数微分学的几何应用",
      "intro": "空间曲线的切线与法平面；曲面的切平面与法线。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-9-6-01",
          "sectionId": "tj-9-6",
          "kind": "method",
          "title": "切线、法平面与切平面、法线",
          "brief": "空间曲线切向量 $(x',y',z')$；曲面 $F=0$ 的法向量 $(F_x,F_y,F_z)$，由此写切平面与法线。",
          "body": [
            "空间曲线 $x=x(t),y=y(t),z=z(t)$ 在 $t_0$ 处切向量 $(x'(t_0),y'(t_0),z'(t_0))$；切线为对称式，法平面以切向量为法向量。",
            "曲面 $F(x,y,z)=0$ 在点 $P_0$ 处法向量 $(F_x,F_y,F_z)|_{P_0}$；切平面 $F_x(x-x_0)+F_y(y-y_0)+F_z(z-z_0)=0$，法线以法向量为方向向量。",
            "显式曲面 $z=f(x,y)$ 可写 $F=f(x,y)-z$，法向量 $(f_x,f_y,-1)$。"
          ],
          "formulas": [
            "F_x(x-x_0)+F_y(y-y_0)+F_z(z-z_0)=0\\ (\\text{切平面})"
          ],
          "tips": [
            "曲线用切向量、曲面用法向量；显式 $z=f(x,y)$ 的法向量为 $(f_x,f_y,-1)$。"
          ],
          "exampleIds": [
            "te-9-6-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§9.6"
        }
      ],
      "examples": [
        {
          "id": "te-9-6-01",
          "sectionId": "tj-9-6",
          "label": "例 1",
          "problem": "求球面 $x^2+y^2+z^2=14$ 在点 $(1,2,3)$ 处的切平面与法线方程。",
          "solution": [
            "令 $F=x^2+y^2+z^2-14$，法向量 $(F_x,F_y,F_z)=(2x,2y,2z)$，在 $(1,2,3)$ 处为 $(2,4,6)$，可取 $(1,2,3)$。",
            "切平面：$1(x-1)+2(y-2)+3(z-3)=0$，即 $x+2y+3z=14$。",
            "法线：$\\frac{x-1}{1}=\\frac{y-2}{2}=\\frac{z-3}{3}$。"
          ],
          "answer": "切平面 $x+2y+3z=14$，法线 $\\frac{x-1}{1}=\\frac{y-2}{2}=\\frac{z-3}{3}$。",
          "source": "同济《高等数学》（下册）",
          "pages": "§9.6"
        }
      ]
    },
    {
      "id": "tj-9-7",
      "chapterId": "tj-ch9",
      "number": "9.7",
      "title": "方向导数与梯度",
      "intro": "方向导数的计算、梯度的定义及其与方向导数的关系。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-9-7-01",
          "sectionId": "tj-9-7",
          "kind": "formula",
          "title": "方向导数与梯度",
          "brief": "方向导数 $\\frac{\\partial f}{\\partial l}=f_x\\cos\\alpha+f_y\\cos\\beta$；梯度 $\\nabla f=(f_x,f_y)$ 指向增长最快方向且垂直等值线。",
          "body": [
            "方向导数：沿单位向量 $\\vec{l}=(\\cos\\alpha,\\cos\\beta)$ 方向，$\\frac{\\partial f}{\\partial l}=f_x\\cos\\alpha+f_y\\cos\\beta$（三元加 $f_z\\cos\\gamma$）。",
            "梯度：$\\operatorname{grad}f=\\nabla f=(f_x,f_y,f_z)$。核心关系 $\\frac{\\partial f}{\\partial l}=\\nabla f\\cdot\\vec{l}=|\\nabla f|\\cos\\varphi$。",
            "梯度方向是函数增长最快的方向，其模等于该方向的方向导数；梯度垂直于等值面（等高线）。"
          ],
          "formulas": [
            "\\frac{\\partial f}{\\partial l}=\\nabla f\\cdot\\vec{l}",
            "\\nabla f=(f_x,f_y,f_z)"
          ],
          "tips": [
            "求方向导数前方向向量必须单位化；梯度方向增长最快、垂直等值线，反方向下降最快。"
          ],
          "exampleIds": [
            "te-9-7-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§9.7",
          "figure": {
            "src": "/figures/gradient.svg",
            "caption": "梯度 $\\nabla f=(f_x,f_y)$ 垂直于等高线，指向 $f$ 增长最快的方向，其模等于该方向的方向导数。"
          }
        }
      ],
      "examples": [
        {
          "id": "te-9-7-01",
          "sectionId": "tj-9-7",
          "label": "例 1",
          "problem": "求 $f(x,y)=x^2+y^2$ 在点 $(1,1)$ 处沿方向 $\\vec{l}=(1,1)$ 的方向导数及梯度。",
          "solution": [
            "$f_x=2x$，$f_y=2y$，在 $(1,1)$ 处 $\\nabla f=(2,2)$。",
            "单位化 $\\vec{l}$：$\\vec{l}^0=\\left(\\frac{1}{\\sqrt2},\\frac{1}{\\sqrt2}\\right)$。",
            "方向导数 $\\frac{\\partial f}{\\partial l}=2\\cdot\\frac{1}{\\sqrt2}+2\\cdot\\frac{1}{\\sqrt2}=\\frac{4}{\\sqrt2}=2\\sqrt2$。"
          ],
          "answer": "梯度 $(2,2)$，方向导数 $2\\sqrt2$。",
          "source": "同济《高等数学》（下册）",
          "pages": "§9.7"
        }
      ]
    },
    {
      "id": "tj-9-8",
      "chapterId": "tj-ch9",
      "number": "9.8",
      "title": "多元函数的极值及其求法",
      "intro": "无条件极值的判别法；条件极值与拉格朗日乘数法。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-9-8-01",
          "sectionId": "tj-9-8",
          "kind": "method",
          "title": "无条件极值判别",
          "brief": "驻点 $\\nabla f=0$；二元记 $A=f_{xx},B=f_{xy},C=f_{yy}$，$D=AC-B^2$ 判别极值与鞍点。",
          "body": [
            "必要条件：可微函数极值点处 $f_x=f_y=0$（驻点）。",
            "充分条件（二元）：在驻点处记 $A=f_{xx}$，$B=f_{xy}$，$C=f_{yy}$，$D=AC-B^2$。$D>0,A>0$ 极小；$D>0,A<0$ 极大；$D<0$ 非极值（鞍点）；$D=0$ 判别失效。",
            "最值：比较区域内驻点与边界上的函数值。"
          ],
          "formulas": [
            "D=AC-B^2,\\quad A=f_{xx},\\ B=f_{xy},\\ C=f_{yy}"
          ],
          "tips": [
            "$D=AC-B^2>0$ 才是极值（$A>0$ 极小、$A<0$ 极大）；$D<0$ 是鞍点，$D=0$ 需另判。"
          ],
          "exampleIds": [
            "te-9-8-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§9.8",
          "figure": {
            "src": "/figures/saddle.svg",
            "caption": "鞍点：驻点但非极值。$z=x^2-y^2$ 沿 $x$ 上凹、沿 $y$ 上凸；二元判别 $D=AC-B^2<0$ 时为鞍点。"
          }
        },
        {
          "id": "tc-9-8-02",
          "sectionId": "tj-9-8",
          "kind": "method",
          "title": "拉格朗日乘数法",
          "brief": "条件极值构造 $L=f+\\lambda\\varphi$，解 $L_x=L_y=L_\\lambda=0$；几何上极值处 $\\nabla f$ 与 $\\nabla\\varphi$ 共线。",
          "body": [
            "求 $z=f(x,y)$ 在约束 $\\varphi(x,y)=0$ 下的极值：构造 $L(x,y,\\lambda)=f(x,y)+\\lambda\\varphi(x,y)$。",
            "解方程组 $L_x=f_x+\\lambda\\varphi_x=0$，$L_y=f_y+\\lambda\\varphi_y=0$，$L_\\lambda=\\varphi=0$，得可能的条件极值点。",
            "几何解释：极值点处 $\\nabla f=-\\lambda\\nabla\\varphi$，即目标函数与约束曲线的梯度共线（等高线与约束相切）。"
          ],
          "formulas": [
            "L(x,y,\\lambda)=f(x,y)+\\lambda\\varphi(x,y)"
          ],
          "tips": [
            "拉格朗日乘数法把条件极值化为无约束方程组；多个约束引入多个乘子，勿漏约束方程 $\\varphi=0$。"
          ],
          "exampleIds": [
            "te-9-8-02"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§9.8",
          "figure": {
            "src": "/figures/lagrangemult.svg",
            "caption": "拉格朗日乘数法：条件极值处目标等高线与约束 $g=0$ 相切，$\\nabla f=-\\lambda\\nabla g$（两梯度共线）。"
          }
        }
      ],
      "examples": [
        {
          "id": "te-9-8-01",
          "sectionId": "tj-9-8",
          "label": "例 1",
          "problem": "求 $f(x,y)=x^2+y^2-xy-x-y$ 的极值。",
          "solution": [
            "$f_x=2x-y-1=0$，$f_y=2y-x-1=0$，解得驻点 $(1,1)$。",
            "$A=f_{xx}=2$，$B=f_{xy}=-1$，$C=f_{yy}=2$，$D=AC-B^2=4-1=3>0$ 且 $A>0$，故为极小。",
            "极小值 $f(1,1)=1+1-1-1-1=-1$。"
          ],
          "answer": "在 $(1,1)$ 处取极小值 $-1$。",
          "source": "同济《高等数学》（下册）",
          "pages": "§9.8"
        },
        {
          "id": "te-9-8-02",
          "sectionId": "tj-9-8",
          "label": "例 2",
          "problem": "求 $z=xy$ 在约束 $x+y=1$ 下的极值。",
          "solution": [
            "构造 $L=xy+\\lambda(x+y-1)$。",
            "$L_x=y+\\lambda=0$，$L_y=x+\\lambda=0$，$L_\\lambda=x+y-1=0$。由前两式 $x=y$，代入约束得 $x=y=\\frac{1}{2}$。",
            "由约束 $y=1-x$，$z=x(1-x)$ 在 $x=\\frac{1}{2}$ 取最大值，故为条件极大值 $\\frac{1}{4}$。"
          ],
          "answer": "条件极大值 $\\frac{1}{4}$（在 $x=y=\\frac{1}{2}$ 处）。",
          "source": "同济《高等数学》（下册）",
          "pages": "§9.8"
        }
      ]
    }
  ]
}
