import type { CourseChapter } from '../types'

export const ch10: CourseChapter = {
  "id": "tj-ch10",
  "number": 10,
  "title": "重积分",
  "subtitle": "二重积分与三重积分：坐标系选择与累次积分",
  "sections": [
    {
      "id": "tj-10-1",
      "chapterId": "tj-ch10",
      "number": "10.1",
      "title": "二重积分的概念与性质",
      "intro": "二重积分的黎曼和定义、几何与物理意义、基本性质与中值定理。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-10-1-01",
          "sectionId": "tj-10-1",
          "kind": "definition",
          "title": "二重积分的概念与性质",
          "brief": "二重积分是黎曼和的极限，$f\\ge0$ 时几何上为曲顶柱体体积；具线性、区域可加、保序、估值与中值定理。",
          "body": [
            "定义：$\\iint_D f(x,y)d\\sigma=\\lim_{\\lambda\\to0}\\sum_{i=1}^n f(\\xi_i,\\eta_i)\\Delta\\sigma_i$。$f\\ge0$ 时表示以 $D$ 为底、$z=f(x,y)$ 为顶的曲顶柱体体积。",
            "物理意义：面密度为 $f(x,y)$ 的平面薄片的质量。",
            "性质：线性性、区域可加性、保序性、估值定理 $mS_D\\le\\iint_D f d\\sigma\\le MS_D$；设 $f$ 在有界闭的连通区域 $D$ 上连续，则中值定理 $\\iint_D f d\\sigma=f(\\xi,\\eta)S_D$（$S_D$ 为区域面积）。"
          ],
          "formulas": [
            "\\iint_D f(x,y)d\\sigma=\\lim_{\\lambda\\to0}\\sum_{i=1}^n f(\\xi_i,\\eta_i)\\Delta\\sigma_i"
          ],
          "tips": [
            "$f=1$ 时二重积分等于区域面积 $S_D$；估值定理用被积函数在区域上的最值乘以面积。"
          ],
          "exampleIds": [
            "te-10-1-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§10.1"
        }
      ],
      "examples": [
        {
          "id": "te-10-1-01",
          "sectionId": "tj-10-1",
          "label": "例 1",
          "problem": "估计 $I=\\iint_D (x^2+y^2)d\\sigma$ 的值，其中 $D:0\\le x\\le1,\\ 0\\le y\\le1$。",
          "solution": [
            "在 $D$ 上 $0\\le x^2+y^2\\le2$，面积 $S_D=1$。",
            "由估值定理 $0\\cdot1\\le I\\le2\\cdot1$，即 $0\\le I\\le2$。"
          ],
          "answer": "$0\\le I\\le2$。",
          "source": "同济《高等数学》（下册）",
          "pages": "§10.1"
        }
      ]
    },
    {
      "id": "tj-10-2",
      "chapterId": "tj-ch10",
      "number": "10.2",
      "title": "二重积分的计算法",
      "intro": "直角坐标下化二次积分（X型/Y型）与交换次序；极坐标计算。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-10-2-01",
          "sectionId": "tj-10-2",
          "kind": "method",
          "title": "直角坐标计算（X型/Y型）",
          "brief": "X型先 $y$ 后 $x$、Y型先 $x$ 后 $y$；选次序看哪种边界更简单、被积函数更易积。",
          "body": [
            "X型区域 $D:a\\le x\\le b,\\ \\varphi_1(x)\\le y\\le\\varphi_2(x)$：$\\iint_D f d\\sigma=\\int_a^b dx\\int_{\\varphi_1(x)}^{\\varphi_2(x)} f(x,y)dy$。",
            "Y型区域 $D:c\\le y\\le d,\\ \\psi_1(y)\\le x\\le\\psi_2(y)$：$\\iint_D f d\\sigma=\\int_c^d dy\\int_{\\psi_1(y)}^{\\psi_2(y)} f(x,y)dx$。",
            "交换积分次序：由积分限画出区域，重新按另一类型标边界。如 $\\iint e^{y^2}dxdy$ 须先对 $x$ 积分。"
          ],
          "formulas": [
            "\\iint_D f d\\sigma=\\int_a^b dx\\int_{\\varphi_1(x)}^{\\varphi_2(x)} f(x,y)dy"
          ],
          "tips": [
            "先积某变量导致不可积（如 $e^{y^2}$ 对 $y$）时交换次序；画区域是定限与换序的关键。"
          ],
          "exampleIds": [
            "te-10-2-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§10.2",
          "figure": {
            "src": "/figures/xregion.svg",
            "caption": "X 型区域：$a\\le x\\le b$，$\\varphi_1(x)\\le y\\le\\varphi_2(x)$，$\\iint_D f\\,d\\sigma=\\int_a^b dx\\int_{\\varphi_1(x)}^{\\varphi_2(x)} f\\,dy$（先 $y$ 后 $x$）。"
          }
        },
        {
          "id": "tc-10-2-02",
          "sectionId": "tj-10-2",
          "kind": "method",
          "title": "极坐标计算",
          "brief": "区域为圆/扇形/环或被积函数含 $x^2+y^2$ 时用极坐标，面积元素 $d\\sigma=\\rho\\,d\\rho\\,d\\theta$（勿忘 $\\rho$）。",
          "body": [
            "变换：$x=\\rho\\cos\\theta$，$y=\\rho\\sin\\theta$，$\\iint_D f(x,y)d\\sigma=\\iint_D f(\\rho\\cos\\theta,\\rho\\sin\\theta)\\rho\\,d\\rho\\,d\\theta$。",
            "面积元素 $d\\sigma=\\rho\\,d\\rho\\,d\\theta$，$\\rho$ 是极坐标的雅可比行列式——切勿遗漏。",
            "适用：积分区域为圆、扇形、环形，或被积函数含 $x^2+y^2$。"
          ],
          "formulas": [
            "d\\sigma=\\rho\\,d\\rho\\,d\\theta",
            "\\iint_D f d\\sigma=\\iint_D f(\\rho\\cos\\theta,\\rho\\sin\\theta)\\rho\\,d\\rho\\,d\\theta"
          ],
          "tips": [
            "极坐标必乘 $\\rho$ 因子；$x^2+y^2=\\rho^2$，圆形区域 $\\rho$ 从 0 到半径、$\\theta$ 扫过相应角度。"
          ],
          "exampleIds": [
            "te-10-2-02"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§10.2",
          "figure": {
            "src": "/figures/polar.svg",
            "caption": "极坐标面积元素 $d\\sigma=\\rho\\,d\\rho\\,d\\theta$，切勿遗漏 $\\rho$ 因子；圆/扇/环域或含 $x^2+y^2$ 时优先用极坐标。"
          }
        }
      ],
      "examples": [
        {
          "id": "te-10-2-01",
          "sectionId": "tj-10-2",
          "label": "例 1",
          "problem": "计算 $\\iint_D xy\\,d\\sigma$，其中 $D$ 由 $y=x$、$y=0$、$x=1$ 围成。",
          "solution": [
            "区域为 X型：$0\\le x\\le1$，$0\\le y\\le x$。",
            "$\\iint_D xy\\,d\\sigma=\\int_0^1 dx\\int_0^x xy\\,dy=\\int_0^1 x\\cdot\\frac{y^2}{2}\\Big|_0^x dx=\\int_0^1 \\frac{x^3}{2}dx$。",
            "$=\\frac{1}{2}\\cdot\\frac{x^4}{4}\\Big|_0^1=\\frac{1}{8}$。"
          ],
          "answer": "$\\frac{1}{8}$。",
          "source": "同济《高等数学》（下册）",
          "pages": "§10.2"
        },
        {
          "id": "te-10-2-02",
          "sectionId": "tj-10-2",
          "label": "例 2",
          "problem": "计算 $\\iint_D e^{x^2+y^2}d\\sigma$，其中 $D:x^2+y^2\\le a^2$。",
          "solution": [
            "区域为圆、被积函数含 $x^2+y^2$，换极坐标：$0\\le\\theta\\le2\\pi$，$0\\le\\rho\\le a$，$d\\sigma=\\rho\\,d\\rho\\,d\\theta$。",
            "$\\iint_D e^{x^2+y^2}d\\sigma=\\int_0^{2\\pi}d\\theta\\int_0^a e^{\\rho^2}\\rho\\,d\\rho=2\\pi\\cdot\\frac{1}{2}e^{\\rho^2}\\Big|_0^a$。",
            "$=\\pi(e^{a^2}-1)$。（直角坐标下 $\\int e^{x^2}dx$ 无法用初等函数表达。）"
          ],
          "answer": "$\\pi(e^{a^2}-1)$。",
          "source": "同济《高等数学》（下册）",
          "pages": "§10.2"
        }
      ]
    },
    {
      "id": "tj-10-3",
      "chapterId": "tj-ch10",
      "number": "10.3",
      "title": "三重积分",
      "intro": "直角坐标（投影法/截面法）、柱坐标与球坐标下化三重积分为三次积分。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-10-3-01",
          "sectionId": "tj-10-3",
          "kind": "method",
          "title": "直角坐标计算",
          "brief": "投影法先 $z$ 后 $xy$、截面法先 $xy$ 后 $z$，把三重积分化为三次积分。",
          "body": [
            "定义：$\\iiint_\\Omega f(x,y,z)dv=\\lim_{\\lambda\\to0}\\sum f(\\xi_i,\\eta_i,\\zeta_i)\\Delta v_i$。",
            "投影法（先 $z$ 后 $xy$）：$\\iiint_\\Omega f dv=\\iint_{D_{xy}}dxdy\\int_{z_1(x,y)}^{z_2(x,y)} f(x,y,z)dz$。",
            "截面法（先 $xy$ 后 $z$）：$\\iiint_\\Omega f dv=\\int_{c_1}^{c_2}dz\\iint_{D_z} f(x,y,z)dxdy$，适合截面面积易求的情形。"
          ],
          "formulas": [
            "\\iiint_\\Omega f dv=\\iint_{D_{xy}}dxdy\\int_{z_1(x,y)}^{z_2(x,y)} f dz"
          ],
          "tips": [
            "投影法「先一后二」、截面法「先二后一」；$f=1$ 时三重积分等于区域体积。"
          ],
          "exampleIds": [
            "te-10-3-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§10.3"
        },
        {
          "id": "tc-10-3-02",
          "sectionId": "tj-10-3",
          "kind": "method",
          "title": "柱坐标与球坐标",
          "brief": "柱坐标 $dv=\\rho\\,d\\rho\\,d\\theta\\,dz$（绕 $z$ 轴对称）；球坐标 $dv=r^2\\sin\\varphi\\,dr\\,d\\varphi\\,d\\theta$（球对称）。",
          "body": [
            "柱坐标：$(x,y,z)=(\\rho\\cos\\theta,\\rho\\sin\\theta,z)$，$dv=\\rho\\,d\\rho\\,d\\theta\\,dz$。适合圆柱、圆锥、旋转抛物面等绕 $z$ 轴对称区域。",
            "球坐标：$(x,y,z)=(r\\sin\\varphi\\cos\\theta,r\\sin\\varphi\\sin\\theta,r\\cos\\varphi)$，$dv=r^2\\sin\\varphi\\,dr\\,d\\varphi\\,d\\theta$。适合球体、锥体，被积函数含 $x^2+y^2+z^2$。",
            "$\\varphi$ 是从正 $z$ 轴算起的极角（$0\\le\\varphi\\le\\pi$），$\\theta$ 是 $xy$ 面内方位角——勿混淆。"
          ],
          "formulas": [
            "dv=\\rho\\,d\\rho\\,d\\theta\\,dz\\ (\\text{柱})",
            "dv=r^2\\sin\\varphi\\,dr\\,d\\varphi\\,d\\theta\\ (\\text{球})"
          ],
          "tips": [
            "球坐标体积元含 $r^2\\sin\\varphi$；$\\varphi$ 为极角（与 $z$ 轴夹角）、$\\theta$ 为方位角，$x^2+y^2+z^2=r^2$。"
          ],
          "exampleIds": [
            "te-10-3-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§10.3",
          "figure": {
            "src": "/figures/spherical.svg",
            "caption": "球坐标 $x=r\\sin\\varphi\\cos\\theta$，$y=r\\sin\\varphi\\sin\\theta$，$z=r\\cos\\varphi$，体积元素 $dv=r^2\\sin\\varphi\\,dr\\,d\\varphi\\,d\\theta$。"
          }
        }
      ],
      "examples": [
        {
          "id": "te-10-3-01",
          "sectionId": "tj-10-3",
          "label": "例 1",
          "problem": "计算 $\\iiint_\\Omega z\\,dv$，其中 $\\Omega$ 为上半球体 $x^2+y^2+z^2\\le1,\\ z\\ge0$。",
          "solution": [
            "用球坐标：$0\\le r\\le1$，$0\\le\\varphi\\le\\frac{\\pi}{2}$，$0\\le\\theta\\le2\\pi$，$z=r\\cos\\varphi$，$dv=r^2\\sin\\varphi\\,dr\\,d\\varphi\\,d\\theta$。",
            "$\\iiint_\\Omega z\\,dv=\\int_0^{2\\pi}d\\theta\\int_0^{\\pi/2}\\cos\\varphi\\sin\\varphi\\,d\\varphi\\int_0^1 r^3 dr=2\\pi\\cdot\\frac{1}{2}\\cdot\\frac{1}{4}$。",
            "$=\\frac{\\pi}{4}$。"
          ],
          "answer": "$\\frac{\\pi}{4}$。",
          "source": "同济《高等数学》（下册）",
          "pages": "§10.3"
        }
      ]
    },
    {
      "id": "tj-10-4",
      "chapterId": "tj-ch10",
      "number": "10.4",
      "title": "重积分的应用",
      "intro": "面积、体积、曲面面积、质心与转动惯量。",
      "sources": [
        "同济《高等数学》（下册）"
      ],
      "cards": [
        {
          "id": "tc-10-4-01",
          "sectionId": "tj-10-4",
          "kind": "method",
          "title": "重积分的应用",
          "brief": "面积 $\\iint_D d\\sigma$、体积 $\\iiint_\\Omega dv$、曲面面积 $\\iint\\sqrt{1+z_x^2+z_y^2}dxdy$、质心与转动惯量。",
          "body": [
            "平面面积 $A=\\iint_D d\\sigma$；空间体积 $V=\\iiint_\\Omega dv$ 或 $V=\\iint_D[z_{\\text{上}}-z_{\\text{下}}]d\\sigma$。",
            "曲面面积：$z=f(x,y)$ 在 $D$ 上，$S=\\iint_D\\sqrt{1+z_x^2+z_y^2}\\,dxdy$。",
            "质心 $\\bar{x}=\\frac{\\iiint x\\rho\\,dv}{\\iiint\\rho\\,dv}$（$\\rho=1$ 得形心）；转动惯量 $I_x=\\iiint(y^2+z^2)\\rho\\,dv$。"
          ],
          "formulas": [
            "S=\\iint_D\\sqrt{1+z_x^2+z_y^2}\\,dxdy",
            "\\bar{x}=\\frac{\\iiint x\\rho\\,dv}{\\iiint\\rho\\,dv}"
          ],
          "tips": [
            "曲面面积被积函数是 $\\sqrt{1+z_x^2+z_y^2}$（不是 1）；均匀物体令密度 $\\rho=1$ 求形心。"
          ],
          "exampleIds": [
            "te-10-4-01"
          ],
          "source": "同济《高等数学》（下册）",
          "pages": "§10.4"
        }
      ],
      "examples": [
        {
          "id": "te-10-4-01",
          "sectionId": "tj-10-4",
          "label": "例 1",
          "problem": "求旋转抛物面 $z=x^2+y^2$ 与平面 $z=1$ 所围立体的体积。",
          "solution": [
            "立体在 $xy$ 面投影 $D:x^2+y^2\\le1$，顶 $z=1$、底 $z=x^2+y^2$。",
            "$V=\\iint_D[1-(x^2+y^2)]d\\sigma$，换极坐标：$\\int_0^{2\\pi}d\\theta\\int_0^1(1-\\rho^2)\\rho\\,d\\rho$。",
            "$=2\\pi\\left[\\frac{\\rho^2}{2}-\\frac{\\rho^4}{4}\\right]_0^1=2\\pi\\cdot\\frac{1}{4}=\\frac{\\pi}{2}$。"
          ],
          "answer": "$\\frac{\\pi}{2}$。",
          "source": "同济《高等数学》（下册）",
          "pages": "§10.4"
        }
      ]
    }
  ]
}
