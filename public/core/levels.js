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
      hint: "先把太阳灯向右推一格融化寒冰墙，再把木箱推进终点凹槽。",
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
      hint: "走入太阳光束，用你自己的背影把水洼冻成雪箱，再一路护送入槽。",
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
      hint: "太阳在头顶，人走开影子就没了——先把木箱推到太阳正下方当遮阳伞。",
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
      hint: "参考思路：推雪箱 → 雪箱化水 → 雪箱凝结 → 自身成荫 → … → 镜子双位折光。",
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
      hint: "参考思路：推雪箱 → 雪箱化水 → 推木箱 → 雪箱凝结 → … → 远程唤醒。",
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
      hint: "参考思路：冰墙结冰 → 自身成荫 → 冰墙融水 → 自身成荫 → … → 推雪箱。",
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
      hint: "参考思路：雪箱凝结 → 自身成荫 → 推雪箱 → 雪箱化水 → … → 推木箱。",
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
      hint: "参考思路：推雪箱 → 雪箱化水 → 推木箱 → 冰墙融水 → … → 远程唤醒。",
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
      hint: "参考思路：冰墙融水 → 雪箱化水 → 连锁相变 → 自身成荫 → … → 镜子双位折光。",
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
      hint: "参考思路：推雪箱 → 雪箱化水 → 雪箱凝结 → 自身成荫 → … → 推木箱。",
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
      hint: "参考思路：推雪箱 → 雪箱化水 → 推提灯 → 冰墙融水 → … → 空手点睛。",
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
      hint: "参考思路：推提灯 → 冰墙融水 → 雪箱化水 → 连锁相变 → … → 空手点睛。",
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
      hint: "暖珀箱见光凝实、入影归虚：走入光束让它虚化，穿身绕到背后推出终点。",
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
      hint: "参考思路：虚化穿身 → 推折光镜 → 琥珀归虚 → 影开珀门 → … → 镜子双位折光。",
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
      hint: "参考思路：推折光镜 → 琥珀归虚 → 虚化穿身 → 暖珀凝实 → … → 断旧开新。",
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
      hint: "参考思路：推折光镜 → 推木箱 → 虚化穿身 → 暖珀凝实 → … → 镜子双位折光。",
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
      hint: "参考思路：推木箱 → 暖珀归虚 → 自身成荫 → 虚化穿身 → … → 跨光接力。",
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
      hint: "参考思路：推木箱 → 虚化穿身 → 推折光镜 → 虚化穿身 → … → 镜子双位折光。",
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
      hint: "参考思路：影开珀门 → 虚化穿身 → 推折光镜 → 虚化穿身 → … → 远程唤醒。",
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
      hint: "参考思路：推提灯 → 暖珀凝实 → 暖珀归虚 → 自身成荫 → … → 远程唤醒。",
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
      hint: "参考思路：推提灯 → 推折光镜 → 推暖珀 → 暖珀归虚 → … → 跨光接力。",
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
      hint: "参考思路：推木箱 → 推提灯 → 推折光镜 → 推暖珀 → … → 镜子双位折光。",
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
      hint: "参考思路：推木箱 → 虚化穿身 → 影开珀门 → 推木箱 → … → 镜子双位折光。",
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
      hint: "参考思路：推提灯 → 琥珀归虚 → 虚化穿身 → 推折光镜 → … → 远程唤醒。",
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
      hint: "参考思路：暖珀归虚 → 自身成荫 → 暖珀凝实 → 自身成荫 → … → 空手点睛。",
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
      hint: "参考思路：推暖珀 → 暖珀归虚 → 推雪箱 → 暖珀凝实 → … → 空手点睛。",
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
      hint: "参考思路：暖珀归虚 → 自身成荫 → 虚化穿身 → 暖珀凝实 → … → 空手点睛。",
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
      hint: "参考思路：推提灯 → 暖珀凝实 → 雪箱凝结 → 连锁相变 → … → 跨光接力。",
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
      hint: "参考思路：虚化穿身 → 推雪箱 → 雪箱化水 → 推折光镜 → … → 空手点睛。",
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
      hint: "参考思路：虚化穿身 → 推提灯 → 雪箱凝结 → 暖珀凝实 → … → 跨光接力。",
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
      hint: "参考思路：暖珀归虚 → 自身成荫 → 暖珀凝实 → 自身成荫 → … → 推雪箱。",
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
      hint: "参考思路：推折光镜 → 琥珀归虚 → 影开珀门 → 推折光镜 → … → 镜子双位折光。",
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
      hint: "参考思路：推提灯 → 冰墙融水 → 暖珀归虚 → 连锁相变 → … → 一镜双面。",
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
      hint: "参考思路：推雪箱 → 雪箱化水 → 推提灯 → 暖珀归虚 → … → 跨光接力。",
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
      hint: "参考思路：推雪箱 → 雪箱化水 → 推提灯 → 冰墙融水 → … → 一镜双面。",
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
      hint: "参考思路：虚化穿身 → 推提灯 → 雪箱凝结 → 暖珀凝实 → … → 跨光接力。",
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
      hint: "参考思路：琥珀归虚 → 自身成荫 → 影开珀门 → 琥珀凝实 → … → 占格压制。",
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
      hint: "参考思路：推暖珀 → 影开珀门 → 推暖珀 → 暖珀归虚 → … → 跨光接力。",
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
      hint: "参考思路：琥珀凝实 → 自身成荫 → 推雪箱 → 雪箱化水 → … → 占格压制。",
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
      hint: "参考思路：暖珀归虚 → 自身成荫 → 虚化穿身 → 暖珀凝实 → … → 冰墙结冰。",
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
      hint: "参考思路：推雪箱 → 雪箱化水 → 琥珀归虚 → 自身成荫 → … → 推雪箱。",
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
      hint: "参考思路：琥珀归虚 → 自身成荫 → 影开珀门 → 琥珀凝实 → … → 推雪箱。",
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
      hint: "参考思路：虚化穿身 → 推提灯 → 冰墙融水 → 雪箱凝结 → … → 断旧开新。",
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
      hint: "参考思路：推提灯 → 琥珀归虚 → 影开珀门 → 推提灯 → … → 以珀挡光。",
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
      hint: "参考思路：推雪箱 → 影开珀门 → 推暖珀 → 暖珀归虚 → … → 跨光接力。",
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
      hint: "参考思路：虚化穿身 → 影开珀门 → 暖珀凝实 → 自身成荫 → … → 跨光接力。",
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
      hint: "参考思路：推雪箱 → 影开珀门 → 推雪箱 → 雪箱化水 → … → 推雪箱。",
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
      hint: "参考思路：推雪箱 → 雪箱化水 → 推暖珀 → 暖珀归虚 → … → 远程唤醒。",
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
      hint: "参考思路：推射灯 → 占格压制 → 推射灯 → 虚化穿身 → … → 逆推遮光。",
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
      hint: "参考思路：推雪箱 → 雪箱化水 → 推射灯 → 雪箱凝结 → … → 逆推遮光。",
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
      hint: "参考思路：推暖珀 → 暖珀归虚 → 推雪箱 → 推射灯 → … → 真·孤照。",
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
      hint: "参考思路：推雪箱 → 雪箱化水 → 推射灯 → 雪箱凝结 → … → 逆推遮光。",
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
      hint: "参考思路：推雪箱 → 雪箱化水 → 暖珀归虚 → 自身成荫 → … → 逆推遮光。",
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
      hint: "参考思路：推雪箱 → 推暖珀 → 暖珀归虚 → 虚化穿身 → … → 逆推遮光。",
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
      hint: "参考思路：推雪箱 → 推射灯 → 琥珀归虚 → 暖珀凝实 → … → 逆推遮光。",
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
      hint: "参考思路：虚化穿身 → 推射灯 → 雪箱凝结 → 自身成荫 → … → 逆推遮光。",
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
      hint: "参考思路：推射灯 → 暖珀归虚 → 雪箱化水 → 连锁相变 → … → 逆推遮光。",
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
      hint: "参考思路：推雪箱 → 雪箱化水 → 雪箱凝结 → 自身成荫 → … → 逆推遮光。",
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
      hint: "参考思路：雪箱凝结 → 暖珀归虚 → 连锁相变 → 自身成荫 → … → 逆推遮光。",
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
      hint: "参考思路：虚化穿身 → 冰墙融水 → 自身成荫 → 推射灯 → … → 逆推遮光。",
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
      hint: "参考思路：虚化穿身 → 影开珀门 → 推射灯 → 冰墙融水 → … → 镜子双位折光。",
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
      hint: "参考思路：推射灯 → 雪箱凝结 → 推雪箱 → 雪箱化水 → … → 逆推遮光。",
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
      hint: "参考思路：推折光镜 → 暖珀归虚 → 自身成荫 → 虚化穿身 → … → 镜子双位折光。",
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
      hint: "参考思路：推提灯 → 冰墙融水 → 琥珀归虚 → 雪箱凝结 → … → 一镜双面。",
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
      hint: "参考思路：影开珀门 → 推折光镜 → 虚化穿身 → 推提灯 → … → 断旧开新。",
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
      hint: "参考思路：虚化穿身 → 推提灯 → 冰墙融水 → 琥珀归虚 → … → 一镜双面。",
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
      hint: "参考思路：虚化穿身 → 推折光镜 → 冰墙融水 → 暖珀凝实 → … → 断旧开新。",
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
      hint: "参考思路：虚化穿身 → 推雪箱 → 雪箱化水 → 雪箱凝结 → … → 潜望连折。",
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
      hint: "参考思路：推折光镜 → 冰墙融水 → 暖珀归虚 → 连锁相变 → … → 断旧开新。",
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
      hint: "参考思路：琥珀归虚 → 自身成荫 → 琥珀凝实 → 自身成荫 → … → 跨光接力。",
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
      hint: "参考思路：推折光镜 → 冰墙融水 → 自身成荫 → 推射灯 → … → 真·孤照。",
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
      hint: "参考思路：琥珀归虚 → 自身成荫 → 影开珀门 → 虚化穿身 → … → 镜子双位折光。",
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
