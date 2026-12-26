import type { CourseChapter } from '../types'

export const ch6: CourseChapter = {
  "id": "tj-ch6",
  "number": 6,
  "title": "定积分的应用",
  "subtitle": "元素法：把整体量写成微元积分，几何与物理应用",
  "sections": [
    {
      "id": "tj-6-1",
      "chapterId": "tj-ch6",
      "number": "6.1",
      "title": "定积分的元素法",
      "intro": "元素法（微元法）的思想与步骤：所求量对区间具有可加性，写出微元 $dU=f(x)\\,dx$ 再积分。",
      "sources": [
        "D6_1元素法.ppt"
      ],
      "cards": [
        {
          "id": "tc-6-1-01",
          "sectionId": "tj-6-1",
          "kind": "method",
          "title": "元素法的思想与步骤",
          "brief": "所求量对区间可加、微元可近似为 $f(x)\\,dx$ 时，整体量 $U=\\int_a^b f(x)\\,dx$。",
          "body": [
            "适用条件：所求量 $U$ 与区间 $[a,b]$ 有关，且对区间具有可加性（整体等于各部分之和）。",
            "步骤：选取积分变量与区间；在典型小区间 $[x,x+dx]$ 上写出微元 $dU=f(x)\\,dx$（以常代变、以直代曲）；积分 $U=\\int_a^b f(x)\\,dx$。",
            "元素法是面积、体积、弧长、功、压力等应用的统一框架，关键是正确写出微元。"
          ],
          "formulas": [
            "dU=f(x)\\,dx\\ \\Rightarrow\\ U=\\int_a^b f(x)\\,dx"
          ],
          "source": "D6_1元素法.ppt",
          "pages": "第 1–10 页",
          "tips": [
            "元素法三步：选变量定区间→求微元 $\\mathrm{d}U=f(x)\\mathrm{d}x$→积分 $U=\\int_a^b f(x)\\mathrm{d}x$；所求量须对区间具可加性。"
          ],
          "exampleIds": [
            "ex-tj-6-1-1"
          ]
        }
      ],
      "examples": [
        {
          "id": "ex-tj-6-1-1",
          "sectionId": "tj-6-1",
          "label": "例 1",
          "problem": "用元素法求由抛物线 $y=x^2$ 与直线 $y=x$ 所围图形的面积。",
          "solution": [
            "交点 $x^2=x$ 得 $x=0,1$；在 $[0,1]$ 上 $x\\ge x^2$。取积分变量 $x$，区间 $[0,1]$。",
            "面积微元 $dA=(x-x^2)dx$，积分 $A=\\int_0^1(x-x^2)dx=\\left[\\frac{x^2}{2}-\\frac{x^3}{3}\\right]_0^1=\\frac{1}{6}$。"
          ],
          "answer": "$A=\\frac{1}{6}$。",
          "source": "D6_1元素法.ppt"
        }
      ]
    },
    {
      "id": "tj-6-2",
      "chapterId": "tj-ch6",
      "number": "6.2",
      "title": "定积分在几何学上的应用",
      "intro": "平面图形的面积（直角坐标、极坐标）、旋转体与平行截面体的体积、平面曲线的弧长。",
      "sources": [
        "D6_2几何应用.ppt"
      ],
      "cards": [
        {
          "id": "tc-6-2-01",
          "sectionId": "tj-6-2",
          "kind": "formula",
          "title": "平面图形的面积",
          "brief": "直角坐标 $A=\\int_a^b|f-g|\\,dx$；极坐标扇形微元 $dA=\\frac{1}{2}r^2\\,d\\theta$。",
          "body": [
            "直角坐标：由 $y=f(x)$、$y=g(x)$ 与 $x=a$、$x=b$ 围成的面积 $A=\\int_a^b|f(x)-g(x)|\\,dx$。",
            "极坐标：曲边扇形面积微元 $dA=\\frac{1}{2}r^2(\\theta)\\,d\\theta$，故 $A=\\frac{1}{2}\\int_\\alpha^\\beta r^2(\\theta)\\,d\\theta$。",
            "选取积分变量以「微元易写、积分易算」为原则，必要时对 $y$ 积分。"
          ],
          "formulas": [
            "A=\\int_a^b|f(x)-g(x)|\\,dx,\\qquad A=\\frac{1}{2}\\int_\\alpha^\\beta r^2(\\theta)\\,d\\theta"
          ],
          "exampleIds": [
            "te-6-2-01"
          ],
          "source": "D6_2几何应用.ppt",
          "pages": "第 1–14 页",
          "tips": [
            "面积本质是“上减下”（或“右减左”）再积分；极坐标面积 $A=\\frac{1}{2}\\int_\\alpha^\\beta\\rho^2(\\theta)\\mathrm{d}\\theta$ 源于扇形面积微元。"
          ]
        },
        {
          "id": "tc-6-2-02",
          "sectionId": "tj-6-2",
          "kind": "formula",
          "title": "体积与弧长",
          "brief": "旋转体 $V=\\pi\\int_a^b f^2\\,dx$；平行截面体 $V=\\int_a^b A(x)\\,dx$；弧长 $s=\\int_a^b\\sqrt{1+y'^2}\\,dx$。",
          "body": [
            "旋转体体积：曲线 $y=f(x)$ 绕 $x$ 轴旋转，$V=\\pi\\int_a^b f^2(x)\\,dx$（圆盘法）。",
            "平行截面面积为已知的立体：$V=\\int_a^b A(x)\\,dx$。",
            "弧长：直角坐标 $s=\\int_a^b\\sqrt{1+y'^2}\\,dx$；参数方程 $s=\\int_\\alpha^\\beta\\sqrt{\\varphi'^2+\\psi'^2}\\,dt$；极坐标 $s=\\int_\\alpha^\\beta\\sqrt{r^2+r'^2}\\,d\\theta$。"
          ],
          "formulas": [
            "V=\\pi\\int_a^b f^2(x)\\,dx,\\qquad s=\\int_a^b\\sqrt{1+y'^2}\\,dx"
          ],
          "exampleIds": [
            "te-6-2-02"
          ],
          "source": "D6_2几何应用.ppt",
          "pages": "第 15–28 页",
          "tips": [
            "旋转体体积圆盘法 $V=\\pi\\int[f(x)]^2\\mathrm{d}x$（别忘平方）、柱壳法 $V=2\\pi\\int xf(x)\\mathrm{d}x$；弧长 $s=\\int\\sqrt{1+y'^2}\\mathrm{d}x$ 不同于面积。"
          ],
          "figure": {
            "src": "/figures/disk.svg",
            "caption": "旋转体体积（圆盘法）：垂直于 $x$ 轴的截面是半径 $|f(x)|$ 的圆盘，$dV=\\pi f(x)^2\\,dx$。"
          }
        }
      ],
      "examples": [
        {
          "id": "te-6-2-01",
          "sectionId": "tj-6-2",
          "label": "例 1",
          "problem": "求由抛物线 $y=x^2$ 与直线 $y=x$ 围成图形的面积。",
          "solution": [
            "求交点：$x^2=x$ 得 $x=0,1$。在 $[0,1]$ 上 $x\\ge x^2$。",
            "$A=\\int_0^1(x-x^2)\\,dx=\\left[\\frac{x^2}{2}-\\frac{x^3}{3}\\right]_0^1=\\frac{1}{2}-\\frac{1}{3}=\\frac{1}{6}$。"
          ],
          "answer": "$\\frac{1}{6}$。",
          "source": "D6_2几何应用.ppt",
          "pages": "第 6–9 页"
        },
        {
          "id": "te-6-2-02",
          "sectionId": "tj-6-2",
          "label": "例 2",
          "problem": "求曲线 $y=\\sqrt{x}$（$0\\le x\\le 1$）绕 $x$ 轴旋转所得旋转体的体积。",
          "solution": [
            "圆盘法：$V=\\pi\\int_0^1(\\sqrt{x})^2\\,dx=\\pi\\int_0^1 x\\,dx$。",
            "$=\\pi\\left[\\frac{x^2}{2}\\right]_0^1=\\frac{\\pi}{2}$。"
          ],
          "answer": "$\\frac{\\pi}{2}$。",
          "source": "D6_2几何应用.ppt",
          "pages": "第 18–21 页"
        }
      ]
    },
    {
      "id": "tj-6-3",
      "chapterId": "tj-ch6",
      "number": "6.3",
      "title": "定积分在物理学上的应用",
      "intro": "变力沿直线所作的功、水压力、引力等物理量的元素法计算。",
      "sources": [
        "D6_3物理应用.ppt"
      ],
      "cards": [
        {
          "id": "tc-6-3-01",
          "sectionId": "tj-6-3",
          "kind": "method",
          "title": "功、压力与引力的微元",
          "brief": "变力功 $W=\\int_a^b F(x)\\,dx$；水压力微元 $dP=\\rho g x\\cdot w(x)\\,dx$；引力按质点叠加积分。",
          "body": [
            "变力做功：力 $F(x)$ 沿直线从 $a$ 到 $b$ 所作的功 $W=\\int_a^b F(x)\\,dx$。",
            "水压力：深度 $x$ 处压强 $\\rho g x$，宽 $w(x)$ 的窄条受压力微元 $dP=\\rho g x\\,w(x)\\,dx$，积分得总压力。",
            "引力：把物体分成质点微元，用万有引力定律写出微元引力再按方向积分（注意矢量分解）。"
          ],
          "formulas": [
            "W=\\int_a^b F(x)\\,dx,\\qquad dP=\\rho g x\\,w(x)\\,dx"
          ],
          "exampleIds": [
            "te-6-3-01"
          ],
          "source": "D6_3物理应用.ppt",
          "pages": "第 1–14 页",
          "tips": [
            "物理应用核心是把物理公式在微观尺度线性化再积分：功 $W=\\int F(x)\\mathrm{d}x$，压力 $P=\\int\\rho g\\,h(x)w(x)\\mathrm{d}x$。"
          ]
        }
      ],
      "examples": [
        {
          "id": "te-6-3-01",
          "sectionId": "tj-6-3",
          "label": "例 1",
          "problem": "弹簧的弹力满足 $F=kx$（$x$ 为伸长量）。把弹簧从平衡位置拉长 $0.1\\,\\text{m}$ 需做功 $0.5\\,\\text{J}$，求再拉长 $0.1\\,\\text{m}$（从 $0.1$ 到 $0.2$）所做的功。",
          "solution": [
            "由 $W_1=\\int_0^{0.1}kx\\,dx=\\frac{k}{2}(0.1)^2=0.5$，得 $k=100\\,\\text{N/m}$。",
            "再拉长所做的功 $W_2=\\int_{0.1}^{0.2}100x\\,dx=50[x^2]_{0.1}^{0.2}=50(0.04-0.01)=1.5\\,\\text{J}$。"
          ],
          "answer": "$1.5\\,\\text{J}$。",
          "source": "D6_3物理应用.ppt",
          "pages": "第 4–8 页"
        }
      ]
    }
  ]
}
