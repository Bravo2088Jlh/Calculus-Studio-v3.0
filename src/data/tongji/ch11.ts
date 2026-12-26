import type { CourseChapter } from '../types'

export const ch11: CourseChapter = {
  "id": "tj-ch11",
  "number": 11,
  "title": "曲线积分与曲面积分",
  "subtitle": "两类曲线/曲面积分与格林、高斯、斯托克斯公式",
  "sections": [
    {
      "id": "tj-11-1",
      "chapterId": "tj-ch11",
      "number": "11.1",
      "title": "对弧长的曲线积分",
      "intro": "第一类曲线积分的定义、计算与方向无关性。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-11-1-01",
          "sectionId": "tj-11-1",
          "kind": "formula",
          "title": "对弧长的曲线积分（第一类）",
          "brief": "$\\int_L f ds=\\int_\\alpha^\\beta f(x(t),y(t))\\sqrt{x'^2+y'^2}dt$；与方向无关，用于曲线构件质量。",
          "body": [
            "定义：$\\int_L f(x,y)ds=\\lim\\sum f(\\xi_i,\\eta_i)\\Delta s_i$，物理上为线密度 $f$ 的曲线构件质量。",
            "计算：参数化 $x=x(t),y=y(t)$（$\\alpha\\le t\\le\\beta$），$\\int_L f ds=\\int_\\alpha^\\beta f(x(t),y(t))\\sqrt{x'^2(t)+y'^2(t)}dt$。",
            "与方向无关：$\\int_{L(AB)}f ds=\\int_{L(BA)}f ds$；弧长元素 $ds=\\sqrt{x'^2+y'^2}dt$。"
          ],
          "formulas": [
            "\\int_L f ds=\\int_\\alpha^\\beta f(x(t),y(t))\\sqrt{x'^2+y'^2}dt"
          ],
          "tips": [
            "第一类曲线积分与方向无关；$ds$ 换成 $\\sqrt{x'^2+y'^2}dt$，积分下限须小于上限。"
          ],
          "exampleIds": [
            "te-11-1-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§11.1"
        }
      ],
      "examples": [
        {
          "id": "te-11-1-01",
          "sectionId": "tj-11-1",
          "label": "例 1",
          "problem": "计算 $\\int_L (x+y)\\,ds$，其中 $L$ 为直线 $y=x$ 上从 $(0,0)$ 到 $(1,1)$ 的线段。",
          "solution": [
            "以 $x$ 为参数：$y=x$，$ds=\\sqrt{1+1^2}dx=\\sqrt2\\,dx$，$0\\le x\\le1$。",
            "$\\int_L(x+y)ds=\\int_0^1 (x+x)\\sqrt2\\,dx=\\sqrt2\\int_0^1 2x\\,dx=\\sqrt2\\cdot x^2\\Big|_0^1$。",
            "$=\\sqrt2$。"
          ],
          "answer": "$\\sqrt2$。",
          "source": "同济《高等数学》（下册）",
          "pages": "§11.1"
        }
      ]
    },
    {
      "id": "tj-11-2",
      "chapterId": "tj-ch11",
      "number": "11.2",
      "title": "对坐标的曲线积分",
      "intro": "第二类曲线积分的定义、计算与方向相关性。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-11-2-01",
          "sectionId": "tj-11-2",
          "kind": "formula",
          "title": "对坐标的曲线积分（第二类）",
          "brief": "$\\int_L Pdx+Qdy=\\int_\\alpha^\\beta[Px'+Qy']dt$；与方向有关（反向取负），用于变力做功。",
          "body": [
            "定义：$\\int_L Pdx+Qdy$，物理上为变力 $\\vec{F}=(P,Q)$ 沿曲线做的功。",
            "计算：参数化后 $\\int_L Pdx+Qdy=\\int_\\alpha^\\beta[P(x(t),y(t))x'(t)+Q(x(t),y(t))y'(t)]dt$，下限对应起点、上限对应终点。",
            "与方向有关：$\\int_{L(AB)}Pdx+Qdy=-\\int_{L(BA)}Pdx+Qdy$。两类关系：$\\int_L Pdx+Qdy=\\int_L(P\\cos\\alpha+Q\\cos\\beta)ds$。"
          ],
          "formulas": [
            "\\int_L Pdx+Qdy=\\int_\\alpha^\\beta[Px'(t)+Qy'(t)]dt"
          ],
          "tips": [
            "第二类曲线积分与方向有关，反向取负号；参数积分下限对应起点、上限对应终点（不必下限小于上限）。"
          ],
          "exampleIds": [
            "te-11-2-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§11.2"
        }
      ],
      "examples": [
        {
          "id": "te-11-2-01",
          "sectionId": "tj-11-2",
          "label": "例 1",
          "problem": "计算 $\\int_L xy\\,dx$，其中 $L$ 为抛物线 $y=x^2$ 上从 $(0,0)$ 到 $(1,1)$ 的一段。",
          "solution": [
            "以 $x$ 为参数，$y=x^2$，$x$ 从 0 到 1。",
            "$\\int_L xy\\,dx=\\int_0^1 x\\cdot x^2\\,dx=\\int_0^1 x^3 dx=\\frac{x^4}{4}\\Big|_0^1$。",
            "$=\\frac{1}{4}$。"
          ],
          "answer": "$\\frac{1}{4}$。",
          "source": "同济《高等数学》（下册）",
          "pages": "§11.2"
        }
      ]
    },
    {
      "id": "tj-11-3",
      "chapterId": "tj-ch11",
      "number": "11.3",
      "title": "格林公式及其应用",
      "intro": "格林公式；平面上曲线积分与路径无关的等价条件。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-11-3-01",
          "sectionId": "tj-11-3",
          "kind": "theorem",
          "title": "格林公式",
          "brief": "$\\oint_L Pdx+Qdy=\\iint_D(Q_x-P_y)dxdy$，$L$ 为 $D$ 的正向边界（沿 $L$ 走 $D$ 在左侧）。",
          "body": [
            "格林公式：$\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dxdy=\\oint_L Pdx+Qdy$，$L$ 是闭区域 $D$ 的正向边界。",
            "正向：沿 $L$ 行走时 $D$ 在左侧（外边界逆时针、内边界顺时针）。条件：$P,Q$ 在 $D$ 上具一阶连续偏导。",
            "应用：化闭路线积分为二重积分；面积 $A=\\frac{1}{2}\\oint_L xdy-ydx$；判定路径无关。"
          ],
          "formulas": [
            "\\oint_L Pdx+Qdy=\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dxdy"
          ],
          "tips": [
            "格林公式要求 $L$ 为正向闭边界（$D$ 在左侧）；非闭合曲线可补线成闭再用公式。"
          ],
          "exampleIds": [
            "te-11-3-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§11.3",
          "figure": {
            "src": "/figures/green.svg",
            "caption": "格林公式 $\\oint_L P\\,dx+Q\\,dy=\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dxdy$，$L$ 取正向（沿 $L$ 行走 $D$ 在左侧）。"
          }
        },
        {
          "id": "tc-11-3-02",
          "sectionId": "tj-11-3",
          "kind": "theorem",
          "title": "曲线积分与路径无关的条件",
          "brief": "单连通区域内 $P_y=Q_x$、闭路积分为零、与路径无关、$Pdx+Qdy$ 为全微分四者等价。",
          "body": [
            "在单连通区域 $D$ 内（$P,Q$ 一阶偏导连续），下列等价：① $\\frac{\\partial P}{\\partial y}=\\frac{\\partial Q}{\\partial x}$；② 沿任一闭曲线 $\\oint_L Pdx+Qdy=0$；③ 积分与路径无关；④ $Pdx+Qdy=du$ 是某函数全微分。",
            "此时可选最方便路径（如折线）计算，或求势函数 $u(x,y)=\\int_{(x_0,y_0)}^{(x,y)}Pdx+Qdy$。",
            "注意：复连通区域中即使 $P_y=Q_x$ 也不保证路径无关。"
          ],
          "formulas": [
            "\\frac{\\partial P}{\\partial y}=\\frac{\\partial Q}{\\partial x}\\iff\\text{路径无关（单连通）}"
          ],
          "tips": [
            "路径无关四条件等价，但仅限单连通区域；复连通（有洞）时 $P_y=Q_x$ 未必路径无关。"
          ],
          "exampleIds": [
            "te-11-3-02"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§11.3",
          "figure": {
            "src": "/figures/green.svg",
            "caption": "路径无关 ⇔ $\\frac{\\partial Q}{\\partial x}=\\frac{\\partial P}{\\partial y}$（单连通域），此时 $P\\,dx+Q\\,dy$ 为某函数的全微分，积分只依赖端点。"
          }
        }
      ],
      "examples": [
        {
          "id": "te-11-3-01",
          "sectionId": "tj-11-3",
          "label": "例 1",
          "problem": "用格林公式计算 $\\oint_L (x^2-y)dx+(x+y^2)dy$，$L$ 为圆 $x^2+y^2=1$ 逆时针方向。",
          "solution": [
            "$P=x^2-y$，$Q=x+y^2$，$\\frac{\\partial Q}{\\partial x}=1$，$\\frac{\\partial P}{\\partial y}=-1$，故 $Q_x-P_y=2$。",
            "由格林公式 $\\oint_L=\\iint_D 2\\,dxdy=2\\cdot S_D=2\\pi$（$D$ 为单位圆，面积 $\\pi$）。"
          ],
          "answer": "$2\\pi$。",
          "source": "同济《高等数学》（下册）",
          "pages": "§11.3"
        },
        {
          "id": "te-11-3-02",
          "sectionId": "tj-11-3",
          "label": "例 2",
          "problem": "验证在右半平面内 $\\frac{-y\\,dx+x\\,dy}{x^2+y^2}$ 是某函数的全微分，并求该函数。",
          "solution": [
            "$P=\\frac{-y}{x^2+y^2}$，$Q=\\frac{x}{x^2+y^2}$，算得 $\\frac{\\partial P}{\\partial y}=\\frac{y^2-x^2}{(x^2+y^2)^2}=\\frac{\\partial Q}{\\partial x}$。",
            "右半平面单连通，故为全微分。沿折线 $(1,0)\\to(x,0)\\to(x,y)$ 积分：$u=\\int_1^x 0\\,dx+\\int_0^y\\frac{x}{x^2+y^2}dy$。",
            "$=\\arctan\\frac{y}{x}\\Big|_0^y=\\arctan\\frac{y}{x}$（即极角 $\\theta$）。"
          ],
          "answer": "$u(x,y)=\\arctan\\frac{y}{x}$。",
          "source": "同济《高等数学》（下册）",
          "pages": "§11.3"
        }
      ]
    },
    {
      "id": "tj-11-4",
      "chapterId": "tj-ch11",
      "number": "11.4",
      "title": "对面积的曲面积分",
      "intro": "第一类曲面积分的定义与投影计算法。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-11-4-01",
          "sectionId": "tj-11-4",
          "kind": "formula",
          "title": "对面积的曲面积分（第一类）",
          "brief": "$\\iint_\\Sigma f dS$，投影到 $xOy$ 面时 $dS=\\sqrt{1+z_x^2+z_y^2}dxdy$；与侧无关，用于曲面质量。",
          "body": [
            "定义：$\\iint_\\Sigma f(x,y,z)dS$，物理上为面密度 $f$ 的曲面构件质量。",
            "计算：$\\Sigma:z=z(x,y)$ 投影到 $xOy$ 面区域 $D$，$\\iint_\\Sigma f dS=\\iint_D f(x,y,z(x,y))\\sqrt{1+z_x^2+z_y^2}dxdy$。",
            "与侧无关（第一类）；面积元素 $dS=\\sqrt{1+z_x^2+z_y^2}dxdy$。"
          ],
          "formulas": [
            "dS=\\sqrt{1+z_x^2+z_y^2}\\,dxdy"
          ],
          "tips": [
            "第一类曲面积分与侧无关；投影到哪个坐标面就用对应的 $dS$ 表达式，勿漏根号因子。"
          ],
          "exampleIds": [
            "te-11-4-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§11.4"
        }
      ],
      "examples": [
        {
          "id": "te-11-4-01",
          "sectionId": "tj-11-4",
          "label": "例 1",
          "problem": "求锥面 $z=\\sqrt{x^2+y^2}$ 被柱面 $x^2+y^2=1$ 截出部分的面积。",
          "solution": [
            "$z_x=\\frac{x}{\\sqrt{x^2+y^2}}$，$z_y=\\frac{y}{\\sqrt{x^2+y^2}}$，$1+z_x^2+z_y^2=1+\\frac{x^2+y^2}{x^2+y^2}=2$。",
            "$dS=\\sqrt2\\,dxdy$，投影 $D:x^2+y^2\\le1$。",
            "面积 $=\\iint_D\\sqrt2\\,dxdy=\\sqrt2\\cdot\\pi=\\sqrt2\\pi$。"
          ],
          "answer": "$\\sqrt2\\pi$。",
          "source": "同济《高等数学》（下册）",
          "pages": "§11.4"
        }
      ]
    },
    {
      "id": "tj-11-5",
      "chapterId": "tj-ch11",
      "number": "11.5",
      "title": "对坐标的曲面积分",
      "intro": "第二类曲面积分的定义、侧的选取与分项投影计算。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-11-5-01",
          "sectionId": "tj-11-5",
          "kind": "formula",
          "title": "对坐标的曲面积分（第二类）",
          "brief": "$\\iint_\\Sigma Pdydz+Qdzdx+Rdxdy$；与侧有关，分项投影到对应坐标面，用于流量。",
          "body": [
            "定义：$\\iint_\\Sigma Pdydz+Qdzdx+Rdxdy$，物理上为流速场 $\\vec{A}=(P,Q,R)$ 通过曲面的流量。",
            "与侧有关：指定曲面的侧（上/下、前/后、左/右），不同侧差一负号。",
            "计算：分项投影。如 $\\iint_\\Sigma Rdxdy=\\pm\\iint_{D_{xy}}R(x,y,z(x,y))dxdy$，取上侧为正、下侧为负。两类关系用方向余弦联系。"
          ],
          "formulas": [
            "\\iint_\\Sigma Rdxdy=\\pm\\iint_{D_{xy}}R(x,y,z(x,y))dxdy"
          ],
          "tips": [
            "第二类曲面积分必须明确侧：$Rdxdy$ 投影到 $xOy$ 面，上侧正、下侧负；侧反则整体取负。"
          ],
          "exampleIds": [
            "te-11-5-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§11.5"
        }
      ],
      "examples": [
        {
          "id": "te-11-5-01",
          "sectionId": "tj-11-5",
          "label": "例 1",
          "problem": "计算 $\\iint_\\Sigma z\\,dxdy$，其中 $\\Sigma$ 为平面 $z=1$ 被 $x^2+y^2=1$ 截出部分的上侧。",
          "solution": [
            "取上侧，投影到 $xOy$ 面 $D:x^2+y^2\\le1$，$z=1$。",
            "$\\iint_\\Sigma z\\,dxdy=+\\iint_D 1\\,dxdy=S_D=\\pi$。"
          ],
          "answer": "$\\pi$。",
          "source": "同济《高等数学》（下册）",
          "pages": "§11.5"
        }
      ]
    },
    {
      "id": "tj-11-6",
      "chapterId": "tj-ch11",
      "number": "11.6",
      "title": "高斯公式与斯托克斯公式",
      "intro": "高斯公式（闭曲面→三重积分）与斯托克斯公式（空间闭路→曲面积分）。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-11-6-01",
          "sectionId": "tj-11-6",
          "kind": "theorem",
          "title": "高斯公式",
          "brief": "$\\oiint_\\Sigma Pdydz+Qdzdx+Rdxdy=\\iiint_\\Omega(P_x+Q_y+R_z)dv$，$\\Sigma$ 为闭曲面外侧。",
          "body": [
            "高斯公式（散度定理）：$\\iiint_\\Omega\\left(\\frac{\\partial P}{\\partial x}+\\frac{\\partial Q}{\\partial y}+\\frac{\\partial R}{\\partial z}\\right)dv=\\oiint_\\Sigma Pdydz+Qdzdx+Rdxdy$。",
            "条件：$\\Omega$ 为闭区域，$\\Sigma$ 为其边界曲面的外侧（法向量朝外）；$P,Q,R$ 一阶偏导连续。",
            "散度 $\\operatorname{div}\\vec{A}=P_x+Q_y+R_z$ 表示源强度；物理上内部源总量 = 边界净流出量。"
          ],
          "formulas": [
            "\\oiint_\\Sigma Pdydz+Qdzdx+Rdxdy=\\iiint_\\Omega(P_x+Q_y+R_z)dv"
          ],
          "tips": [
            "高斯公式要求闭曲面取外侧；非闭曲面可补面成闭再用公式，最后减去补面积分。"
          ],
          "exampleIds": [
            "te-11-6-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§11.6",
          "figure": {
            "src": "/figures/gauss.svg",
            "caption": "高斯公式 $\\oiint_{\\Sigma} P\\,dydz+Q\\,dzdx+R\\,dxdy=\\iiint_{\\Omega}\\left(\\frac{\\partial P}{\\partial x}+\\frac{\\partial Q}{\\partial y}+\\frac{\\partial R}{\\partial z}\\right)dv$，$\\Sigma$ 取外侧。"
          }
        },
        {
          "id": "tc-11-6-02",
          "sectionId": "tj-11-6",
          "kind": "theorem",
          "title": "斯托克斯公式",
          "brief": "空间闭曲线积分化为曲面积分，旋度 $\\operatorname{rot}\\vec{A}=\\nabla\\times\\vec{A}$；侧与曲线方向符合右手法则。",
          "body": [
            "斯托克斯公式：$\\oint_\\Gamma Pdx+Qdy+Rdz=\\iint_\\Sigma\\left(\\frac{\\partial R}{\\partial y}-\\frac{\\partial Q}{\\partial z}\\right)dydz+\\left(\\frac{\\partial P}{\\partial z}-\\frac{\\partial R}{\\partial x}\\right)dzdx+\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dxdy$。",
            "$\\Sigma$ 是以 $\\Gamma$ 为边界的曲面，侧与 $\\Gamma$ 方向符合右手法则。",
            "旋度 $\\operatorname{rot}\\vec{A}=\\nabla\\times\\vec{A}=\\begin{vmatrix}\\vec{i}&\\vec{j}&\\vec{k}\\\\\\frac{\\partial}{\\partial x}&\\frac{\\partial}{\\partial y}&\\frac{\\partial}{\\partial z}\\\\P&Q&R\\end{vmatrix}$，表示旋转趋势。"
          ],
          "formulas": [
            "\\operatorname{rot}\\vec{A}=\\nabla\\times\\vec{A}"
          ],
          "tips": [
            "斯托克斯公式把空间闭路线积分化为曲面积分；曲面侧与曲线方向须符合右手法则。"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§11.6",
          "exampleIds": [
            "te-11-6-01"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-11-6-01",
          "sectionId": "tj-11-6",
          "label": "例 1",
          "problem": "用高斯公式计算 $\\oiint_\\Sigma x\\,dydz+y\\,dzdx+z\\,dxdy$，$\\Sigma$ 为球面 $x^2+y^2+z^2=a^2$ 外侧。",
          "solution": [
            "$P=x,Q=y,R=z$，$P_x+Q_y+R_z=3$。",
            "由高斯公式 $\\oiint_\\Sigma=\\iiint_\\Omega 3\\,dv=3V_\\Omega=3\\cdot\\frac{4}{3}\\pi a^3$。",
            "$=4\\pi a^3$。"
          ],
          "answer": "$4\\pi a^3$。",
          "source": "同济《高等数学》（下册）",
          "pages": "§11.6"
        }
      ]
    },
    {
      "id": "tj-11-7",
      "chapterId": "tj-ch11",
      "number": "11.7",
      "title": "场论初步",
      "optional": true,
      "intro": "选学：通量与散度、环流量与旋度的概念及其物理意义。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-11-7-01",
          "sectionId": "tj-11-7",
          "kind": "definition",
          "title": "通量、散度、环流量与旋度",
          "brief": "通量 $\\iint_\\Sigma\\vec{A}\\cdot\\vec{n}dS$、散度 $\\operatorname{div}\\vec{A}$；环流量 $\\oint_\\Gamma\\vec{A}\\cdot d\\vec{r}$、旋度 $\\operatorname{rot}\\vec{A}$。",
          "body": [
            "通量：$\\iint_\\Sigma\\vec{A}\\cdot\\vec{n}\\,dS$ 表示场穿过曲面的总量；散度 $\\operatorname{div}\\vec{A}=P_x+Q_y+R_z$ 是单位体积的净流出量（源强度）。",
            "环流量：$\\oint_\\Gamma\\vec{A}\\cdot d\\vec{r}$ 表示场沿闭曲线的旋转总量；旋度 $\\operatorname{rot}\\vec{A}=\\nabla\\times\\vec{A}$ 描述局部旋转趋势。",
            "三大公式统一表达：内部微分量（散度/旋度）的积分 = 边界上的通量/环量。"
          ],
          "formulas": [
            "\\operatorname{div}\\vec{A}=\\frac{\\partial P}{\\partial x}+\\frac{\\partial Q}{\\partial y}+\\frac{\\partial R}{\\partial z}"
          ],
          "tips": [
            "散度是数量（源强度）、旋度是向量（涡旋强度）；梯度、散度、旋度是梯度算子的三种作用。"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§11.7",
          "exampleIds": [
            "ex-tj-11-7-1"
          ]
        }
      ],
      "examples": [
        {
          "id": "ex-tj-11-7-1",
          "sectionId": "tj-11-7",
          "label": "例 1",
          "problem": "设向量场 $\\vec{A}=(x^2,\\,yz,\\,z^2)$，求 $\\operatorname{div}\\vec{A}$ 与 $\\operatorname{rot}\\vec{A}$。",
          "solution": [
            "散度 $\\operatorname{div}\\vec{A}=\\frac{\\partial}{\\partial x}x^2+\\frac{\\partial}{\\partial y}(yz)+\\frac{\\partial}{\\partial z}z^2=2x+z+2z=2x+3z$。",
            "旋度 $\\operatorname{rot}\\vec{A}=\\left(\\frac{\\partial R}{\\partial y}-\\frac{\\partial Q}{\\partial z},\\ \\frac{\\partial P}{\\partial z}-\\frac{\\partial R}{\\partial x},\\ \\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)=(0-y,\\ 0,\\ 0)=(-y,0,0)$。"
          ],
          "answer": "$\\operatorname{div}\\vec{A}=2x+3z$，$\\operatorname{rot}\\vec{A}=(-y,0,0)$。",
          "source": "同济《高等数学》（下册）"
        }
      ]
    }
  ]
}
