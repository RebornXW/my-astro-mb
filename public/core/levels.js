/**
 * LumenBox Chapters & Levels Data (6 Chapters x 12 Slots = 72 Levels)
 * Maintained by lumenbox_editor.html.
 * Compatible with Browser (<script src="./core/levels.js">) and CommonJS / Mini-Programs.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.LUMENBOX_DATA = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof window !== "undefined" ? window : this), function () {
  "use strict";

  const CHAPTER_ORDER = [1,2,3,4,5,6];
  const SLOTS_PER_CHAPTER = 12;

  const CHAPTER_META = {
      "1": {
          "numStr": "01",
          "shortName": "初 雪",
          "title": "卷一 · 初雪",
          "bgDay": "linear-gradient(140deg, #E2F1FC 0%, #C6E2F6 54%, #DCEAF5 100%)",
          "bgNight": "linear-gradient(140deg, #1B3756 0%, #15263E 58%, #1F2A3E 100%)",
          "auraDay": "rgba(96, 184, 244, 0.44)",
          "auraNight": "rgba(90, 186, 248, 0.30)",
          "rewardName": "静谧青院",
          "rewardSwatch": "linear-gradient(135deg, #D5E2E6 0%, #7C9AA4 100%)",
          "rewardReqPlat": 12
      },
      "2": {
          "numStr": "02",
          "shortName": "琥 珀",
          "title": "卷二 · 琥珀",
          "bgDay": "linear-gradient(140deg, #FBF0D4 0%, #F3D69C 54%, #E6C798 100%)",
          "bgNight": "linear-gradient(140deg, #45311A 0%, #272230 62%, #1B2030 100%)",
          "auraDay": "rgba(244, 186, 82, 0.48)",
          "auraNight": "rgba(244, 182, 72, 0.30)",
          "rewardName": "影青玉",
          "rewardSwatch": "linear-gradient(135deg, #D2E8E2 0%, #3F7A73 100%)",
          "rewardReqPlat": 12
      },
      "3": {
          "numStr": "03",
          "shortName": "霜 晴",
          "title": "卷三 · 霜晴",
          "bgDay": "linear-gradient(132deg, #C3E1F7 0%, #D4E9F6 33%, #F3E9D8 55%, #F6D59B 100%)",
          "bgNight": "linear-gradient(132deg, #193B5C 0%, #1D314B 36%, #2C2938 56%, #4C351D 100%)",
          "auraDay": "rgba(116, 196, 246, 0.36)",
          "auraNight": "rgba(116, 198, 248, 0.28)",
          "rewardName": "暖木午后",
          "rewardSwatch": "linear-gradient(135deg, #F0E6D5 0%, #8F643E 100%)",
          "rewardReqPlat": 12
      },
      "4": {
          "numStr": "04",
          "shortName": "叠 影",
          "title": "卷四 · 叠影",
          "bgDay": "linear-gradient(142deg, #EEF6F5 0%, #D8EAE7 52%, #EFE8DC 100%)",
          "bgNight": "linear-gradient(142deg, #1B3338 0%, #172330 65%, #1E2434 100%)",
          "auraDay": "rgba(124, 208, 194, 0.38)",
          "auraNight": "rgba(96, 196, 184, 0.24)",
          "rewardName": "霜晶琉璃",
          "rewardSwatch": "linear-gradient(135deg, #E8FAFF 0%, #4EAEE2 100%)",
          "rewardReqPlat": 12
      },
      "5": {
          "numStr": "05",
          "shortName": "夕 照",
          "title": "第五卷 · 夕照",
          "bgDay": "linear-gradient(142deg, #FFF5E6 0%, #F7DBB7 54%, #EDD3BE 100%)",
          "bgNight": "linear-gradient(142deg, #3D281F 0%, #232234 64%, #1A1E2E 100%)",
          "auraDay": "rgba(250, 184, 112, 0.44)",
          "auraNight": "rgba(240, 158, 86, 0.26)",
          "rewardName": "星夜使者",
          "rewardSwatch": "linear-gradient(135deg, #2E3A58 0%, #F0C050 100%)",
          "rewardReqPlat": 12
      },
      "6": {
          "numStr": "06",
          "shortName": "终 幕",
          "title": "第六卷 · 终幕",
          "bgDay": "linear-gradient(180deg, #CFD9EC 0%, #E6E2DC 48%, #EED5A4 100%)",
          "bgNight": "linear-gradient(180deg, #1B2844 0%, #24263C 52%, #3E2F1B 100%)",
          "auraDay": "rgba(246, 204, 118, 0.46)",
          "auraNight": "rgba(246, 198, 92, 0.30)",
          "rewardName": "暮色微光",
          "rewardSwatch": "linear-gradient(135deg, #101520 0%, #E5A435 100%)",
          "rewardReqPlat": 12
      }
  };

  const LEVELS = [
    {
      id: 1, code: "1-1", chapter: 1, slot: 1,
      hint: "推动提灯可融化沿途冰墙，为木箱清出通路。",
      optimalSteps: 9, optimalPath: "RRLDLDRRR",
      map: [
        "#######",
        "#P.L..#",
        "#..#..#",
        "#.B.IX#",
        "#######"
      ]
    },
    {
      id: 2, code: "1-2", chapter: 1, slot: 2,
      hint: "自身也能挡光——走入光束，让水洼在背影里凝成雪箱。",
      optimalSteps: 4, optimalPath: "DRRR",
      map: [
        "#######",
        "#P....#",
        "S..C.X#",
        "#.....#",
        "#######"
      ]
    },
    {
      id: 3, code: "1-3", chapter: 1, slot: 3,
      hint: "雪箱入暗才会凝实——谁来替它挡住头顶那束光？",
      optimalSteps: 6, optimalPath: "DRRRRU",
      map: [
        "#####S##",
        "#.B....#",
        "#P###.##",
        "#..C.X.#",
        "########"
      ]
    },
    {
      id: 4, code: "1-4", chapter: 1, slot: 4,
      hint: "挪动折光镜可同时改写两处明暗，不妨先让雪箱就位。",
      optimalSteps: 17, optimalPath: "DDRRUUURDLLLDRRRR",
      map: [
        "########",
        "S...\\..#",
        "#P.....#",
        "#.B..IX#",
        "#.C.X..#",
        "########"
      ]
    },
    {
      id: 5, code: "1-5", chapter: 1, slot: 5,
      hint: "木箱既能入槽，也能替雪箱挡住来自右侧的阳光。",
      optimalSteps: 24, optimalPath: "DDRRRUULDDLLURDRRLLURURD",
      map: [
        "######",
        "#P#..#",
        "#.BC.#",
        "#X..XS",
        "######"
      ]
    },
    {
      id: 6, code: "1-6", chapter: 1, slot: 6,
      hint: "木箱与雪箱各归其位，最后不妨用自己的背影替雪箱遮光。",
      optimalSteps: 16, optimalPath: "DLLUURDRRULDDLLR",
      map: [
        "######",
        "#.XB.#",
        "#.CP.#",
        "S..XI#",
        "######"
      ]
    },
    {
      id: 13, code: "1-7", chapter: 1, slot: 7,
      hint: "雪箱起初化水在光中——绕到它左侧挡光凝结，再推入暗处。",
      optimalSteps: 19, optimalPath: "LLRRLDDRURULULDLDRR",
      map: [
        "######",
        "##..X#",
        "S.CP.#",
        "#..BX#",
        "#....#",
        "######"
      ]
    },
    {
      id: 14, code: "1-8", chapter: 1, slot: 8,
      hint: "两处凹槽都在光下——让木箱占住上方，正好替下方雪箱遮阳。",
      optimalSteps: 17, optimalPath: "ULURRRDLRDLLUULUR",
      map: [
        "###S##",
        "#..X.#",
        "#.CX.#",
        "#..B.#",
        "##PI.#",
        "######"
      ]
    },
    {
      id: 15, code: "1-9", chapter: 1, slot: 9,
      hint: "先让开光路融化下方冰墙以绕行，再移开折光镜让雪箱凝结。",
      optimalSteps: 22, optimalPath: "DDRRUURULDDLLURRLLDRRU",
      map: [
        "######",
        "##X..#",
        "SP\\..#",
        "#.CBX#",
        "#.I.##",
        "######"
      ]
    },
    {
      id: 16, code: "1-10", chapter: 1, slot: 10,
      hint: "窄道难错身——先让雪箱入光化水腾位，待木箱就位后再冻回。",
      optimalSteps: 35, optimalPath: "RRDDRRULDLDLUUURDRDDLLUDRRULULRDDLU",
      map: [
        "#######",
        "#P..###",
        "#XXCB.#",
        "##....S",
        "##....#",
        "#######"
      ]
    },
    {
      id: 17, code: "1-11", chapter: 1, slot: 11,
      hint: "先让雪箱入光化水以挪动提灯，融冰后记得避光护送雪箱。",
      optimalSteps: 35, optimalPath: "LLLUURDLDRRRDRULULULLDDRRULRRDLDRUR",
      map: [
        "#######",
        "#...###",
        "#XLBI.#",
        "#..CP.#",
        "###..X#",
        "#######"
      ]
    },
    {
      id: 18, code: "1-12", chapter: 1, slot: 12,
      hint: "将提灯下推可一并融化冰墙与雪箱以开路，归位前再把光移开。",
      optimalSteps: 37, optimalPath: "LLDURRRDLDDLLUDRRUURULLLDRURRDLULDDUL",
      map: [
        "#######",
        "#X.P..#",
        "#L.B..#",
        "#.IC###",
        "#.X.###",
        "#######"
      ]
    },
    {
      id: 8, code: "2-1", chapter: 2, slot: 1,
      hint: "暖珀见光凝实、入影归虚——遮住光，便可穿影绕到背后。",
      optimalSteps: 6, optimalPath: "DRRRRL",
      map: [
        "#######",
        "#PIII.#",
        "S..XF.#",
        "#.III.#",
        "#######"
      ]
    },
    {
      id: 7, code: "2-2", chapter: 2, slot: 2,
      hint: "暖珀离光便会虚化，挪动提灯一路接力照亮它的去路。",
      optimalSteps: 19, optimalPath: "RULURDDRULURDDRULUR",
      map: [
        "#######",
        "#.L...#",
        "#.....#",
        "#PF..X#",
        "#######"
      ]
    },
    {
      id: 9, code: "2-3", chapter: 2, slot: 3,
      hint: "珀墙同样畏影——挪开折光镜既可熄墙开路，也能让暖珀虚化穿身。",
      optimalSteps: 14, optimalPath: "RDLRRRLULDULLD",
      map: [
        "#######",
        "#VP...#",
        "#./.F.#",
        "#..X..#",
        "#S#####"
      ]
    },
    {
      id: 10, code: "2-4", chapter: 2, slot: 4,
      hint: "先借折光镜照实暖珀，再让木箱与折光镜接力护送两箱入槽。",
      optimalSteps: 26, optimalPath: "ULDLDRLURULDDLLURDRLRRULUL",
      map: [
        "#######",
        "S...\\.#",
        "#.XB.P#",
        "#X.F..#",
        "#######"
      ]
    },
    {
      id: 11, code: "2-5", chapter: 2, slot: 5,
      hint: "两束阳光纵横交错——利用木箱与自身遮光，助暖珀跨光转向。",
      optimalSteps: 19, optimalPath: "URRRDULDLRRRDLLUURD",
      map: [
        "###S###",
        "#.....#",
        "#P.FB.#",
        "#.X.X.#",
        "####S##"
      ]
    },
    {
      id: 12, code: "2-6", chapter: 2, slot: 6,
      hint: "折光镜要兼顾两处位置，留意借自身遮光穿身绕到暖珀背后。",
      optimalSteps: 24, optimalPath: "RDRDLUULLDRRLLLRRURDURDL",
      map: [
        "#####S#",
        "#..P..#",
        "#.F/B.#",
        "#..XX.#",
        "#######"
      ]
    },
    {
      id: 19, code: "2-7", chapter: 2, slot: 7,
      hint: "先借折光镜护送暖珀就位，最后挪动提灯点亮两箱终局。",
      optimalSteps: 18, optimalPath: "RRRDULRLDRDRDLLLUU",
      map: [
        "#######",
        "#P..FX#",
        "##.B/V#",
        "##LX..#",
        "#.....#",
        "#######"
      ]
    },
    {
      id: 20, code: "2-8", chapter: 2, slot: 8,
      hint: "隔墙挡路时，让提灯与折光镜合力将光线拐进另一侧照亮凹槽。",
      optimalSteps: 19, optimalPath: "DDDRUDRRUURDUULLLDD",
      map: [
        "#######",
        "#P...X#",
        "#....F#",
        "#.L#./#",
        "#.....#",
        "#######"
      ]
    },
    {
      id: 21, code: "2-9", chapter: 2, slot: 9,
      hint: "提灯与折光镜需先后错位配合，先保暖珀过道，再腾位送木箱。",
      optimalSteps: 33, optimalPath: "DRDDLULLDRULLUURRRDLDLLRDRUURRDDL",
      map: [
        "#######",
        "#.B.PX#",
        "#.#X..#",
        "#..F\\.#",
        "#V..L.#",
        "#######"
      ]
    },
    {
      id: 22, code: "2-10", chapter: 2, slot: 10,
      hint: "窄廊空间紧俏——先把木箱移开腾出转圜，再用提灯与折光镜引光。",
      optimalSteps: 37, optimalPath: "LLULLDRRLDDRUUDRRULLDLULUURDURDDULDDR",
      map: [
        "#######",
        "#...###",
        "#...###",
        "#...BP#",
        "##./FX#",
        "##XL.##",
        "#######"
      ]
    },
    {
      id: 23, code: "2-11", chapter: 2, slot: 11,
      hint: "移开光源可令珀墙归虚通行，折光镜需在两处切换光路。",
      optimalSteps: 35, optimalPath: "LLULLDRDRLUURDRRDDLURULDLULLUURDURD",
      map: [
        "#######",
        "#...###",
        "#VF.###",
        "#.X.BP#",
        "##X\\..#",
        "###.L.#",
        "#######"
      ]
    },
    {
      id: 24, code: "2-12", chapter: 2, slot: 12,
      hint: "先挪提灯令珀墙归虚腾出空间，终局前再把光引回暖珀所在凹槽。",
      optimalSteps: 40, optimalPath: "LRUULDRDDLLURDRULURLURUDLDDRRURULDDLLURU",
      map: [
        "#######",
        "###X.##",
        "#./F..#",
        "#.BX..#",
        "#.LP..#",
        "#.V.###",
        "#######"
      ]
    },
    {
      id: 25, code: "3-1", chapter: 3, slot: 1,
      hint: "雪箱喜暗、暖珀喜光——各自顺着明暗归位，最后用背影定格雪箱。",
      optimalSteps: 8, optimalPath: "RRUULLRR",
      map: [
        "######",
        "S.C.X#",
        "#....#",
        "#PF.XS",
        "######"
      ]
    },
    {
      id: 26, code: "3-2", chapter: 3, slot: 2,
      hint: "暖珀挡光能替雪箱撑起一片阴凉，试试让两箱互相借影前行。",
      optimalSteps: 17, optimalPath: "RUULDULLRDDRURULD",
      map: [
        "###S##",
        "#.XF.S",
        "#..C.#",
        "#..PX#",
        "######"
      ]
    },
    {
      id: 27, code: "3-3", chapter: 3, slot: 3,
      hint: "善用自身遮光切换暖珀虚实，穿身绕后方能将它送入光下凹槽。",
      optimalSteps: 18, optimalPath: "DDLLLRLURURRDDLUUR",
      map: [
        "######",
        "#..XPS",
        "#.C..#",
        "#.FX.S",
        "######"
      ]
    },
    {
      id: 28, code: "3-4", chapter: 3, slot: 4,
      hint: "提灯一动，明暗同变——先借光送暖珀就位，再避光收拢雪箱。",
      optimalSteps: 23, optimalPath: "RRRULLULLRLDDRUURDRUDRU",
      map: [
        "#######",
        "#.X.X.#",
        "#.F...#",
        "#...CL#",
        "#.P...#",
        "#######"
      ]
    },
    {
      id: 29, code: "3-5", chapter: 3, slot: 5,
      hint: "折光镜与提灯交替控光，既要替雪箱留影，也要替暖珀保光。",
      optimalSteps: 23, optimalPath: "LLDDRUUDDLUDRRULLUURDDR",
      map: [
        "#######",
        "#..X..#",
        "#....P#",
        "#.VF\\L#",
        "#...CX#",
        "#######"
      ]
    },
    {
      id: 30, code: "3-6", chapter: 3, slot: 6,
      hint: "冰墙需光融、雪箱需暗凝，先挪提灯破冰再分头安顿冷暖两箱。",
      optimalSteps: 24, optimalPath: "RRRULLULDRURDDRRLULDULLD",
      map: [
        "#######",
        "#....##",
        "#ICL..#",
        "#P.XF.#",
        "#..X.##",
        "#######"
      ]
    },
    {
      id: 31, code: "3-7", chapter: 3, slot: 7,
      hint: "融冰与化珀彼此牵制——先让暖珀入位，再借提灯移位定格雪箱。",
      optimalSteps: 21, optimalPath: "RRRDDLUULLDDRRDRURULL",
      map: [
        "#######",
        "#P.X..#",
        "#IXF.L#",
        "#.C...#",
        "###..V#",
        "#######"
      ]
    },
    {
      id: 32, code: "3-8", chapter: 3, slot: 8,
      hint: "挪动折光镜即可兼顾化珀门与融冰墙，切记冷暖两箱须分明暗归槽。",
      optimalSteps: 27, optimalPath: "DDRRRDRULLUDRRULULLRDRDDLUU",
      map: [
        "#####S#",
        "#P.XX.#",
        "#.IFC.#",
        "#../..#",
        "###..V#",
        "#######"
      ]
    },
    {
      id: 33, code: "3-9", chapter: 3, slot: 9,
      hint: "折光镜两面皆可引光，提灯移位时留心同步切换冰墙与暖珀状态。",
      optimalSteps: 31, optimalPath: "LLLULUDRRUULDRDLRRRLLDLUDLURUDL",
      map: [
        "#######",
        "#.X.###",
        "#/..I.#",
        "#CL.F.#",
        "#X...P#",
        "#######"
      ]
    },
    {
      id: 34, code: "3-10", chapter: 3, slot: 10,
      hint: "两盏提灯互为补充——先收拢雪箱，再以双灯交错接力护送暖珀。",
      optimalSteps: 31, optimalPath: "UURRRRRDLDDRULLLLUURRRDURDDLLRR",
      map: [
        "########",
        "#..C..X#",
        "#..#.FL#",
        "#P.XL..#",
        "#####..#",
        "########"
      ]
    },
    {
      id: 35, code: "3-11", chapter: 3, slot: 11,
      hint: "冰墙与珀墙同在场上，借提灯与折光镜错位切光，逐一打开通路。",
      optimalSteps: 32, optimalPath: "RRRDDLLLUURRRDLULDLDDLLURDRRUULD",
      map: [
        "########",
        "###P...#",
        "###.V\\C#",
        "#....LX#",
        "#..FIX.#",
        "########"
      ]
    },
    {
      id: 36, code: "3-12", chapter: 3, slot: 12,
      hint: "双提灯控光余地大——先清出中路安顿雪箱，再聚光照亮暖珀入槽。",
      optimalSteps: 33, optimalPath: "ULUULRRDDULLLLURRLDDDRRURULRULDDD",
      map: [
        "########",
        "#V..L..#",
        "#...XCL#",
        "#.#.#F.#",
        "#..X.IP#",
        "########"
      ]
    },
    {
      id: 901, code: "4-1", chapter: 4, slot: 1,
      hint: "格中有物占据时，珀墙会被压制暂不凝实——借此把雪箱送过去。",
      optimalSteps: 20, optimalPath: "UURRRDLLULLDDRUULRRR",
      map: [
        "#######",
        "S...VX#",
        "#...C.#",
        "#.P##.#",
        "#######"
      ]
    },
    {
      id: 902, code: "4-2", chapter: 4, slot: 2,
      hint: "趁珀墙归虚时将暖珀推入占格压制，再补光凝实便可越门入槽。",
      optimalSteps: 21, optimalPath: "DLDLUULLDRRURRDLULRDL",
      map: [
        "#######",
        "#.XV.P#",
        "#IL.F.#",
        "#.#...#",
        "#######"
      ]
    },
    {
      id: 903, code: "4-3", chapter: 4, slot: 3,
      hint: "遮光令珀墙归虚后，用箱子占格压制即可稳稳借道通行。",
      optimalSteps: 14, optimalPath: "DRRUULLDRRURLL",
      map: [
        "#######",
        "#XV...S",
        "#PBCX.#",
        "#.....#",
        "#######"
      ]
    },
    {
      id: 904, code: "4-4", chapter: 4, slot: 4,
      hint: "暖珀与雪箱可彼此压制重叠——先借遮光穿身，再错开落位。",
      optimalSteps: 18, optimalPath: "LLDLLURURDDLLRRRLL",
      map: [
        "#######",
        "##....#",
        "#.C..P#",
        "#XFI.XS",
        "#######"
      ]
    },
    {
      id: 41, code: "4-5", chapter: 4, slot: 5,
      hint: "珀墙与雪箱皆可被占格压制，借木箱遮光与压制交替腾挪。",
      optimalSteps: 17, optimalPath: "RULLDLLURDRURLDLU",
      map: [
        "###S###",
        "##XX.##",
        "#.B.C.#",
        "#..VP.#",
        "#######"
      ]
    },
    {
      id: 42, code: "4-6", chapter: 4, slot: 6,
      hint: "先借自身遮光踏过珀墙，再用木箱与雪箱轮番压制打通窄道。",
      optimalSteps: 23, optimalPath: "DRURRRDLLULDLRLDRURRURD",
      map: [
        "#######",
        "#PV...#",
        "#.C.B.#",
        "#..X#X#",
        "##S####"
      ]
    },
    {
      id: 43, code: "4-7", chapter: 4, slot: 7,
      hint: "提灯与折光镜交替切光，善用占格压制避开窄道死角。",
      optimalSteps: 44, optimalPath: "DDRRULRRULDRDLLLLURUDRRURDLLLURRDLDLLRURRDLL",
      map: [
        "#######",
        "##PI..#",
        "#.F/L.#",
        "#X.XC.#",
        "#######"
      ]
    },
    {
      id: 44, code: "4-8", chapter: 4, slot: 8,
      hint: "融冰与归虚环环相扣——先借压制稳住冰墙与暖珀，再分头入槽。",
      optimalSteps: 42, optimalPath: "DLLULURURDRDDLLUUDDRURULLRULLLDRRRDRULULLR",
      map: [
        "#######",
        "#XIFX.#",
        "#..C..#",
        "#.VL.P#",
        "##....#",
        "#######"
      ]
    },
    {
      id: 45, code: "4-9", chapter: 4, slot: 9,
      hint: "冰墙与珀墙堵住要道，借助箱子占格压制，让冷暖两箱顺次错身。",
      optimalSteps: 40, optimalPath: "RDRRULUDDLUUULLDRURDLDRLURRURLDDRDLUULUR",
      map: [
        "#######",
        "#..XVX#",
        "#.LIF##",
        "##PC..#",
        "###...#",
        "#######"
      ]
    },
    {
      id: 46, code: "4-10", chapter: 4, slot: 10,
      hint: "善用自身遮光与箱体压制，先替雪箱清出暗路，再引光照实暖珀。",
      optimalSteps: 42, optimalPath: "RRDLLURUDDDLLUUULDRRDRUDDLLLURUULDDRDRRRLL",
      map: [
        "#######",
        "#..#X.#",
        "#LIPFV#",
        "#...C.#",
        "#.X...#",
        "#######"
      ]
    },
    {
      id: 47, code: "4-11", chapter: 4, slot: 11,
      hint: "两道冰墙与珀墙相隔——以提灯控光配合占格压制，逐段打通。",
      optimalSteps: 40, optimalPath: "UUULLDRDLLLDRURRDLULLDRRLLUURRDRLDRUULUR",
      map: [
        "#######",
        "#.I..X#",
        "#..CV.#",
        "#.IF.X#",
        "#.L..P#",
        "#######"
      ]
    },
    {
      id: 48, code: "4-12", chapter: 4, slot: 12,
      hint: "先将雪箱送入冰墙格压制借道，终局再借提灯远程唤醒入槽暖珀。",
      optimalSteps: 45, optimalPath: "DDLLUUURRDLULDDLDRRUUULDRDDLLURRRRDLLURLLLDRR",
      map: [
        "#######",
        "##.FX##",
        "##ILP.#",
        "#.CV.X#",
        "#.....#",
        "#######"
      ]
    },
    {
      id: 49, code: "5-1", chapter: 5, slot: 1,
      hint: "单向射灯只照亮朝向一侧，绕到灯前便可遮光穿身或逆推调位。",
      optimalSteps: 13, optimalPath: "DRRRLLRURDURD",
      map: [
        "#######",
        "#P....#",
        "#.<F..#",
        "#...X.#",
        "#######"
      ]
    },
    {
      id: 50, code: "5-2", chapter: 5, slot: 2,
      hint: "射灯背面天然成影——逆推射灯错开光束，便可让雪箱在暗处凝结。",
      optimalSteps: 11, optimalPath: "LLDRRRURDDL",
      map: [
        "#######",
        "#..P..#",
        "#.C...#",
        "#...>X#",
        "#######"
      ]
    },
    {
      id: 51, code: "5-3", chapter: 5, slot: 3,
      hint: "射灯正面照亮暖珀、背面护住雪箱，找准一处同时兼顾两者的站位。",
      optimalSteps: 19, optimalPath: "DDRLUURRDULLDRDRLUR",
      map: [
        "######",
        "#..###",
        "#P..##",
        "#.vC.#",
        "#.FXX#",
        "######"
      ]
    },
    {
      id: 52, code: "5-4", chapter: 5, slot: 4,
      hint: "逆推射灯既能移位又能瞬间遮光，借此交替唤醒雪箱与暖珀。",
      optimalSteps: 27, optimalPath: "URDLDRRDRUULLULDRDRRLULDULD",
      map: [
        "######",
        "#..###",
        "#PC>X#",
        "#..F.#",
        "#.X..#",
        "######"
      ]
    },
    {
      id: 53, code: "5-5", chapter: 5, slot: 5,
      hint: "先借射灯融冰开路，再逆推错开光路，让雪箱与暖珀各得明暗。",
      optimalSteps: 25, optimalPath: "LLUURURDDLRURRDLLRULLDULD",
      map: [
        "#######",
        "#...###",
        "#.C...#",
        "#.>IFX#",
        "#.XP###",
        "#######"
      ]
    },
    {
      id: 54, code: "5-6", chapter: 5, slot: 6,
      hint: "射灯既可替暖珀引光，也能以背影护雪——善用逆推遮光切换状态。",
      optimalSteps: 28, optimalPath: "RDLDDRRUURRDLLDLULRLURRRLLRD",
      map: [
        "#######",
        "#P..###",
        "#.C.X.#",
        "#..F<.#",
        "#..X###",
        "#######"
      ]
    },
    {
      id: 55, code: "5-7", chapter: 5, slot: 7,
      hint: "逆推射灯可令珀墙归虚通行，终局时让射灯正面照珀、背面护雪。",
      optimalSteps: 34, optimalPath: "RRRDDLRUULDLLDDRURRDRULULLLRRDLDLU",
      map: [
        "#######",
        "#P....#",
        "#XV<X.#",
        "#.FC..#",
        "#..#..#",
        "#######"
      ]
    },
    {
      id: 56, code: "5-8", chapter: 5, slot: 8,
      hint: "射灯自身也能替固定太阳挡光——让它身兼光源与遮阳盾两职。",
      optimalSteps: 31, optimalPath: "DRDDUUULRRRDLULDRLULDDDRUULURRD",
      map: [
        "#######",
        "#PFX..#",
        "#.<...#",
        "#XC#.##",
        "#....##",
        "##S####"
      ]
    },
    {
      id: 57, code: "5-9", chapter: 5, slot: 9,
      hint: "结合太阳与单向射灯的光影边界，逆推调位即可同时安顿两箱。",
      optimalSteps: 33, optimalPath: "LUURDLDRRDRURULLLDRRULDLUDLUDRRDR",
      map: [
        "#######",
        "#.X.###",
        "#.>F..#",
        "#.PCX.#",
        "###...#",
        "####S##"
      ]
    },
    {
      id: 58, code: "5-10", chapter: 5, slot: 10,
      hint: "射灯既要融冰照珀，又要与太阳错开给雪箱留影，切忌堵死退路。",
      optimalSteps: 37, optimalPath: "DDRRDRRULLDLUULRDRUUDDRDLUDLUURULDDRU",
      map: [
        "#######",
        "#P.X###",
        "#.F.###",
        "#.C.v.#",
        "#XI...#",
        "###S###"
      ]
    },
    {
      id: 59, code: "5-11", chapter: 5, slot: 11,
      hint: "善用自身遮光与逆推射灯，在冰墙与两束光线之间替两箱腾出转圜。",
      optimalSteps: 42, optimalPath: "URRDRDLUURRLLUDRDLLLURDLDRLUURRDLDRUURLLLD",
      map: [
        "#######",
        "###.###",
        "S.C.FX#",
        "#PI^..#",
        "#X....#",
        "#######"
      ]
    },
    {
      id: 60, code: "5-12", chapter: 5, slot: 12,
      hint: "射灯与太阳交错控场——先借逆推遮光破开珀墙与冰墙，再归位收官。",
      optimalSteps: 42, optimalPath: "DDDRRULUULLDRRDDLURUULLDRURDLRDLDRURRUULDU",
      map: [
        "#######",
        "S.P.IX#",
        "#.FV.C#",
        "##.^X.#",
        "##....#",
        "#######"
      ]
    },
    {
      id: 61, code: "6-1", chapter: 6, slot: 1,
      hint: "双折光镜可将射灯光线多次拐弯，绕过隔墙融冰并照实暖珀。",
      optimalSteps: 34, optimalPath: "RRRRULDLLDDRRULDRLLULUURRDDDLURULU",
      map: [
        "#######",
        "#...v.#",
        "#P....#",
        "#.I//##",
        "#X.F.##",
        "#######"
      ]
    },
    {
      id: 62, code: "6-2", chapter: 6, slot: 2,
      hint: "借双折光镜与逆推射灯交替控光，在冰墙与珀墙之间为雪箱开路。",
      optimalSteps: 42, optimalPath: "DDDLUDLUURDLULLDRRDRRULDLULURUDURDDLLRULLD",
      map: [
        "#######",
        "#.#I\\P#",
        "#.V...#",
        "#.\\C<.#",
        "#X#...#",
        "#######"
      ]
    },
    {
      id: 63, code: "6-3", chapter: 6, slot: 3,
      hint: "双折光镜分工引导阳光，先融冰通达全域，再错位安顿冷暖两箱。",
      optimalSteps: 34, optimalPath: "RULULLDRLURURRDLDUULLLDRRRRDULLLLD",
      map: [
        "#####S#",
        "#.....#",
        "#.CFX.#",
        "#I.\\./#",
        "#X##P.#",
        "#######"
      ]
    },
    {
      id: 64, code: "6-4", chapter: 6, slot: 4,
      hint: "提灯与折光镜协同切换冰珀两墙，留意折光镜两面皆可借光。",
      optimalSteps: 41, optimalPath: "DLDLDLUDRRUUULLDLDRRDRUURULRDLLLURDRDLLUU",
      map: [
        "#######",
        "#./.IP#",
        "#.....#",
        "#X.LC##",
        "#..V.##",
        "#######"
      ]
    },
    {
      id: 65, code: "6-5", chapter: 6, slot: 5,
      hint: "挪动折光镜既能断旧光开珀门，也能引新光融冰墙并照亮暖珀。",
      optimalSteps: 37, optimalPath: "LDLLLURRDRRULDLLURDRRDLLDLULURRLDULUR",
      map: [
        "#######",
        "#.LX.P#",
        "#..F/.#",
        "#..IV.#",
        "##..###",
        "#######"
      ]
    },
    {
      id: 66, code: "6-6", chapter: 6, slot: 6,
      hint: "借提灯与折光镜同时照应冰墙与珀墙，冷暖两箱需顺次入槽。",
      optimalSteps: 31, optimalPath: "DLLLULURDRDRLRRULLULURLDRDDLUUR",
      map: [
        "#######",
        "#XC..##",
        "#I..###",
        "#VL./P#",
        "##XF..#",
        "#######"
      ]
    },
    {
      id: 67, code: "6-7", chapter: 6, slot: 7,
      hint: "两面折光镜接力引来右侧阳光，先护送暖珀，再撤光定格雪箱。",
      optimalSteps: 33, optimalPath: "DDDRULURDRULURRRLLDDLDRRRLLULLDRR",
      map: [
        "########",
        "#PXF...#",
        "#.\\I...#",
        "#...##.#",
        "#.\\CX..S",
        "########"
      ]
    },
    {
      id: 68, code: "6-8", chapter: 6, slot: 8,
      hint: "双镜串联潜望折光可探入暗室融冰，之后再拆分光路各顾两箱。",
      optimalSteps: 42, optimalPath: "ULLLLLUDRRRUULLDLDRRDRUURDRDLUULDLRLLUURRD",
      map: [
        "########",
        "#...I..#",
        "#/\\#...#",
        "#..CFX.#",
        "#...X.P#",
        "#S######"
      ]
    },
    {
      id: 69, code: "6-9", chapter: 6, slot: 9,
      hint: "折光镜横亘光路中央——移位即可断旧开新，兼顾融冰与暖珀。",
      optimalSteps: 36, optimalPath: "UULDLLUURDLDRDULUURDRLRRDLDLURLLUDRU",
      map: [
        "###S###",
        "#.X.###",
        "#I.C/.#",
        "#X.F..#",
        "###..P#",
        "#######"
      ]
    },
    {
      id: 70, code: "6-10", chapter: 6, slot: 10,
      hint: "空间紧凑、冰珀交错，先借提灯与压制清出中庭，再分明暗收官。",
      optimalSteps: 49, optimalPath: "URUULDLDRDRULULLRLDRRUURDRDLDLUDRRULLLURURDLDDRUU",
      map: [
        "#######",
        "###X.I#",
        "#.FL.V#",
        "#.CX..#",
        "###P..#",
        "#######"
      ]
    },
    {
      id: 71, code: "6-11", chapter: 6, slot: 11,
      hint: "两盏单向射灯配折光镜控光，善用背影护雪与正面照珀的互补。",
      optimalSteps: 41, optimalPath: "RDRRRDRUULDLLDDLURUULLDRRDDLUUURRRDLLULDL",
      map: [
        "########",
        "#PX..v.#",
        "#>/..CI#",
        "#VF.#X.#",
        "##..##.#",
        "########"
      ]
    },
    {
      id: 72, code: "6-12", chapter: 6, slot: 12,
      hint: "终局迷阵需提灯与折光镜长线调度，先破珀墙腾位，再分头归槽。",
      optimalSteps: 59, optimalPath: "ULLLUURRRDDDRRULDLULLLUURRRDDLLRDRRULLLLDRRULDLUUDRRRRDLLLU",
      map: [
        "########",
        "#X...###",
        "#.##C###",
        "#XFV.L.#",
        "#.\\.P..#",
        "########"
      ]
    }
  ];

  return {
    version: 1,
    chapterOrder: CHAPTER_ORDER,
    slotsPerChapter: SLOTS_PER_CHAPTER,
    chapters: CHAPTER_META,
    levels: LEVELS
  };
});
