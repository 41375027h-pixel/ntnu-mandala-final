/* NTNU Museum STEP 4B-4E All-26 Exhibits WebGL Module (v=20261210-step4)
 * - Keeps custom WebGL renderer (no Three.js)
 * - NPOT textures strictly use CLAMP_TO_EDGE + LINEAR without generateMipmap
 * - Per-exhibit fault isolation (one failure never blocks other exhibits)
 * - Floor & distance staged progressive loading
 */
(() => {
  const entries = [
  {
    "id": "01",
    "title": "01 《大日經》卷第六",
    "zone": "知識與傳承展廳",
    "level": 2,
    "cross2F": false,
    "x": 9.4,
    "y": -3.0,
    "z": 5.23,
    "top": 5.561,
    "yaw": 3.1416,
    "meshFiles": [
      "exhibit-01.bin"
    ],
    "texParts": [
      {
        "binFiles": [
          "exhibit-01-t0.bin"
        ],
        "texFile": "exhibit-01-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 3310,
        "height": 3300
      },
      {
        "binFiles": [
          "exhibit-01-t1.bin"
        ],
        "texFile": "exhibit-01-tex1.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 3310,
        "height": 3300
      },
      {
        "binFiles": [
          "exhibit-01-t2.bin"
        ],
        "texFile": "exhibit-01-tex2.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 3309,
        "height": 3300
      },
      {
        "binFiles": [
          "exhibit-01-t3.bin"
        ],
        "texFile": "exhibit-01-tex3.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 3310,
        "height": 3300
      }
    ],
    "isSculpture": false
  },
  {
    "id": "02",
    "title": "02 《不空三藏表制集》卷第一",
    "zone": "知識與傳承展廳",
    "level": 2,
    "cross2F": false,
    "x": 12.2,
    "y": -7.8,
    "z": 5.23,
    "top": 5.566,
    "yaw": -1.5708,
    "meshFiles": [
      "exhibit-02.bin"
    ],
    "texParts": [
      {
        "binFiles": [
          "exhibit-02-t0.bin"
        ],
        "texFile": "exhibit-02-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 3853,
        "height": 2538
      },
      {
        "binFiles": [
          "exhibit-02-t1.bin"
        ],
        "texFile": "exhibit-02-tex1.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 3854,
        "height": 2538
      },
      {
        "binFiles": [
          "exhibit-02-t2.bin"
        ],
        "texFile": "exhibit-02-tex2.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 3853,
        "height": 2538
      },
      {
        "binFiles": [
          "exhibit-02-t3.bin"
        ],
        "texFile": "exhibit-02-tex3.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 3853,
        "height": 2538
      },
      {
        "binFiles": [
          "exhibit-02-t4.bin"
        ],
        "texFile": "exhibit-02-tex4.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 3854,
        "height": 2538
      },
      {
        "binFiles": [
          "exhibit-02-t5.bin"
        ],
        "texFile": "exhibit-02-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 3853,
        "height": 2538
      },
      {
        "binFiles": [
          "exhibit-02-t6.bin"
        ],
        "texFile": "exhibit-02-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 3854,
        "height": 2538
      },
      {
        "binFiles": [
          "exhibit-02-t7.bin"
        ],
        "texFile": "exhibit-02-tex7.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 3853,
        "height": 2538
      },
      {
        "binFiles": [
          "exhibit-02-t8.bin"
        ],
        "texFile": "exhibit-02-tex8.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 3853,
        "height": 2538
      },
      {
        "binFiles": [
          "exhibit-02-t9.bin"
        ],
        "texFile": "exhibit-02-tex9.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 3854,
        "height": 2538
      },
      {
        "binFiles": [
          "exhibit-02-t10.bin"
        ],
        "texFile": "exhibit-02-tex10.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 3853,
        "height": 2538
      }
    ],
    "isSculpture": false
  },
  {
    "id": "03",
    "title": "03 空海筆《金剛般若經開題殘卷》",
    "zone": "知識與傳承展廳",
    "level": 2,
    "cross2F": false,
    "x": 5.4,
    "y": -3.0,
    "z": 5.23,
    "top": 5.558,
    "yaw": 3.1416,
    "meshFiles": [
      "exhibit-03.bin"
    ],
    "texParts": [
      {
        "binFiles": [
          "exhibit-03-t0.bin"
        ],
        "texFile": "exhibit-03-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 4030,
        "height": 4096
      },
      {
        "binFiles": [
          "exhibit-03-t1.bin"
        ],
        "texFile": "exhibit-03-tex1.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 4029,
        "height": 4096
      },
      {
        "binFiles": [
          "exhibit-03-t2.bin"
        ],
        "texFile": "exhibit-03-tex2.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 4030,
        "height": 4096
      },
      {
        "binFiles": [
          "exhibit-03-t3.bin"
        ],
        "texFile": "exhibit-03-tex3.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 4029,
        "height": 4096
      },
      {
        "binFiles": [
          "exhibit-03-t4.bin"
        ],
        "texFile": "exhibit-03-tex4.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 4030,
        "height": 4096
      },
      {
        "binFiles": [
          "exhibit-03-t5.bin"
        ],
        "texFile": "exhibit-03-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 4029,
        "height": 4096
      },
      {
        "binFiles": [
          "exhibit-03-t6.bin"
        ],
        "texFile": "exhibit-03-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 4030,
        "height": 4096
      }
    ],
    "isSculpture": false
  },
  {
    "id": "10",
    "title": "10 《金銅蓮華唐草文金剛盤》",
    "zone": "知識與傳承展廳",
    "level": 2,
    "cross2F": false,
    "x": 1.24,
    "y": -7.18,
    "z": 5.42,
    "top": 5.51,
    "yaw": 3.1416,
    "meshFiles": [
      "exhibit-10.bin"
    ],
    "texParts": [],
    "isSculpture": true
  },
  {
    "id": "11",
    "title": "11 《金銅五大明王五鈷鈴》",
    "zone": "知識與傳承展廳",
    "level": 2,
    "cross2F": false,
    "x": -1.12,
    "y": -7.18,
    "z": 5.42,
    "top": 6.134,
    "yaw": 3.1416,
    "meshFiles": [
      "exhibit-11.bin"
    ],
    "texParts": [],
    "isSculpture": true
  },
  {
    "id": "04",
    "title": "04 《高雄曼荼羅》胎藏界",
    "zone": "慈悲與生命展廳",
    "level": 2,
    "cross2F": false,
    "x": -18.5,
    "y": 0.85,
    "z": 4.9,
    "top": 7.9,
    "yaw": 0.0,
    "meshFiles": [
      "exhibit-04.bin"
    ],
    "texParts": [
      {
        "binFiles": [
          "exhibit-04-t0.bin"
        ],
        "texFile": "exhibit-04-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 410,
        "height": 487
      }
    ],
    "isSculpture": false
  },
  {
    "id": "06",
    "title": "06 《傳真言院曼荼羅》胎藏界",
    "zone": "慈悲與生命展廳",
    "level": 2,
    "cross2F": false,
    "x": -19.2,
    "y": 8.75,
    "z": 5.15,
    "top": 7.4499,
    "yaw": 3.1416,
    "meshFiles": [
      "exhibit-06.bin"
    ],
    "texParts": [
      {
        "binFiles": [
          "exhibit-06-t0.bin"
        ],
        "texFile": "exhibit-06-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 512,
        "height": 574
      }
    ],
    "isSculpture": false
  },
  {
    "id": "05",
    "title": "05 《高雄曼荼羅》金剛界",
    "zone": "智慧與宇宙展廳",
    "level": 1,
    "cross2F": false,
    "x": -7.5082,
    "y": -7.0,
    "z": 0.468,
    "top": 3.8199,
    "yaw": 1.5708,
    "meshFiles": [
      "exhibit-05.bin"
    ],
    "texParts": [
      {
        "binFiles": [
          "exhibit-05-t0.bin"
        ],
        "texFile": "exhibit-05-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1776,
        "height": 2000
      }
    ],
    "isSculpture": false
  },
  {
    "id": "07",
    "title": "07 《傳真言院曼荼羅》金剛界",
    "zone": "智慧與宇宙展廳",
    "level": 1,
    "cross2F": false,
    "x": -5.8,
    "y": -3.0,
    "z": 0.9,
    "top": 3.1839,
    "yaw": 3.1416,
    "meshFiles": [
      "exhibit-07.bin"
    ],
    "texParts": [
      {
        "binFiles": [
          "exhibit-07-t0.bin"
        ],
        "texFile": "exhibit-07-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 3125,
        "height": 3567
      }
    ],
    "isSculpture": false
  },
  {
    "id": "08",
    "title": "08 《一字金輪曼荼羅》",
    "zone": "智慧與宇宙展廳",
    "level": 1,
    "cross2F": false,
    "x": -1.8,
    "y": -2.98,
    "z": 0.592,
    "top": 2.824,
    "yaw": 3.1416,
    "meshFiles": [
      "exhibit-08.bin"
    ],
    "texParts": [
      {
        "binFiles": [
          "exhibit-08-t0.bin"
        ],
        "texFile": "exhibit-08-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 3697,
        "height": 2338
      },
      {
        "binFiles": [
          "exhibit-08-t1.bin"
        ],
        "texFile": "exhibit-08-tex1.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 3697,
        "height": 2337
      }
    ],
    "isSculpture": false
  },
  {
    "id": "09-01",
    "title": "09-01 《十二天像》毘沙門天",
    "zone": "智慧與宇宙展廳",
    "level": 1,
    "cross2F": false,
    "x": -5.58,
    "y": -14.17,
    "z": 0.95,
    "top": 2.8409,
    "yaw": 0.1068,
    "meshFiles": [
      "exhibit-09-01.bin"
    ],
    "texParts": [
      {
        "binFiles": [
          "exhibit-09-01-t0.bin"
        ],
        "texFile": "exhibit-09-01-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1328,
        "height": 1496
      }
    ],
    "isSculpture": false
  },
  {
    "id": "09-02",
    "title": "09-02 《十二天像》伊舍那天",
    "zone": "智慧與宇宙展廳",
    "level": 1,
    "cross2F": false,
    "x": -3.73,
    "y": -14.37,
    "z": 0.95,
    "top": 2.8409,
    "yaw": 0.1068,
    "meshFiles": [
      "exhibit-09-02.bin"
    ],
    "texParts": [
      {
        "binFiles": [
          "exhibit-09-02-t0.bin"
        ],
        "texFile": "exhibit-09-02-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1406,
        "height": 1598
      }
    ],
    "isSculpture": false
  },
  {
    "id": "09-03",
    "title": "09-03 《十二天像》帝釋天",
    "zone": "智慧與宇宙展廳",
    "level": 1,
    "cross2F": false,
    "x": -1.88,
    "y": -14.57,
    "z": 0.95,
    "top": 2.8409,
    "yaw": 0.1068,
    "meshFiles": [
      "exhibit-09-03.bin"
    ],
    "texParts": [
      {
        "binFiles": [
          "exhibit-09-03-t0.bin"
        ],
        "texFile": "exhibit-09-03-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1354,
        "height": 1525
      }
    ],
    "isSculpture": false
  },
  {
    "id": "09-04",
    "title": "09-04 《十二天像》火天",
    "zone": "智慧與宇宙展廳",
    "level": 1,
    "cross2F": false,
    "x": -0.03,
    "y": -14.77,
    "z": 0.95,
    "top": 2.8409,
    "yaw": 0.1068,
    "meshFiles": [
      "exhibit-09-04.bin"
    ],
    "texParts": [
      {
        "binFiles": [
          "exhibit-09-04-t0.bin"
        ],
        "texFile": "exhibit-09-04-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1326,
        "height": 1494
      }
    ],
    "isSculpture": false
  },
  {
    "id": "09-05",
    "title": "09-05 《十二天像》焰摩天",
    "zone": "智慧與宇宙展廳",
    "level": 1,
    "cross2F": false,
    "x": 2.39,
    "y": -14.9,
    "z": 0.95,
    "top": 2.8409,
    "yaw": -0.0448,
    "meshFiles": [
      "exhibit-09-05.bin"
    ],
    "texParts": [
      {
        "binFiles": [
          "exhibit-09-05-t0.bin"
        ],
        "texFile": "exhibit-09-05-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1431,
        "height": 1618
      }
    ],
    "isSculpture": false
  },
  {
    "id": "09-06",
    "title": "09-06 《十二天像》羅剎天",
    "zone": "智慧與宇宙展廳",
    "level": 1,
    "cross2F": false,
    "x": 4.24,
    "y": -14.82,
    "z": 0.95,
    "top": 2.8409,
    "yaw": -0.0448,
    "meshFiles": [
      "exhibit-09-06.bin"
    ],
    "texParts": [
      {
        "binFiles": [
          "exhibit-09-06-t0.bin"
        ],
        "texFile": "exhibit-09-06-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1321,
        "height": 1496
      }
    ],
    "isSculpture": false
  },
  {
    "id": "09-07",
    "title": "09-07 《十二天像》水天",
    "zone": "智慧與宇宙展廳",
    "level": 1,
    "cross2F": false,
    "x": 6.09,
    "y": -14.74,
    "z": 0.95,
    "top": 2.8409,
    "yaw": -0.0448,
    "meshFiles": [
      "exhibit-09-07.bin"
    ],
    "texParts": [
      {
        "binFiles": [
          "exhibit-09-07-t0.bin"
        ],
        "texFile": "exhibit-09-07-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1328,
        "height": 1498
      }
    ],
    "isSculpture": false
  },
  {
    "id": "09-08",
    "title": "09-08 《十二天像》風天",
    "zone": "智慧與宇宙展廳",
    "level": 1,
    "cross2F": false,
    "x": 7.94,
    "y": -14.65,
    "z": 0.95,
    "top": 2.8409,
    "yaw": -0.0448,
    "meshFiles": [
      "exhibit-09-08.bin"
    ],
    "texParts": [
      {
        "binFiles": [
          "exhibit-09-08-t0.bin"
        ],
        "texFile": "exhibit-09-08-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1348,
        "height": 1525
      }
    ],
    "isSculpture": false
  },
  {
    "id": "09-09",
    "title": "09-09 《十二天像》梵天",
    "zone": "智慧與宇宙展廳",
    "level": 1,
    "cross2F": false,
    "x": 2.4,
    "y": -2.98,
    "z": 0.95,
    "top": 2.8409,
    "yaw": 3.1416,
    "meshFiles": [
      "exhibit-09-09.bin"
    ],
    "texParts": [
      {
        "binFiles": [
          "exhibit-09-09-t0.bin"
        ],
        "texFile": "exhibit-09-09-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1344,
        "height": 1520
      }
    ],
    "isSculpture": false
  },
  {
    "id": "09-10",
    "title": "09-10 《十二天像》地天",
    "zone": "智慧與宇宙展廳",
    "level": 1,
    "cross2F": false,
    "x": 4.3,
    "y": -2.98,
    "z": 0.95,
    "top": 2.8409,
    "yaw": 3.1416,
    "meshFiles": [
      "exhibit-09-10.bin"
    ],
    "texParts": [
      {
        "binFiles": [
          "exhibit-09-10-t0.bin"
        ],
        "texFile": "exhibit-09-10-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1407,
        "height": 1598
      }
    ],
    "isSculpture": false
  },
  {
    "id": "09-11",
    "title": "09-11 《十二天像》日天",
    "zone": "智慧與宇宙展廳",
    "level": 1,
    "cross2F": false,
    "x": 6.2,
    "y": -2.98,
    "z": 0.95,
    "top": 2.8409,
    "yaw": 3.1416,
    "meshFiles": [
      "exhibit-09-11.bin"
    ],
    "texParts": [
      {
        "binFiles": [
          "exhibit-09-11-t0.bin"
        ],
        "texFile": "exhibit-09-11-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1341,
        "height": 1521
      }
    ],
    "isSculpture": false
  },
  {
    "id": "09-12",
    "title": "09-12 《十二天像》月天",
    "zone": "智慧與宇宙展廳",
    "level": 1,
    "cross2F": false,
    "x": 8.1,
    "y": -2.98,
    "z": 0.95,
    "top": 2.8409,
    "yaw": 3.1416,
    "meshFiles": [
      "exhibit-09-12.bin"
    ],
    "texParts": [
      {
        "binFiles": [
          "exhibit-09-12-t0.bin"
        ],
        "texFile": "exhibit-09-12-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1315,
        "height": 1498
      }
    ],
    "isSculpture": false
  },
  {
    "id": "12",
    "title": "12 《不動明王坐像》",
    "zone": "智慧與宇宙展廳",
    "level": 1,
    "cross2F": false,
    "x": 1.2,
    "y": -6.5,
    "z": 0.15,
    "top": 3.83,
    "yaw": 3.1416,
    "meshFiles": [],
    "texParts": [
      {
        "binFiles": [
          "exhibit-12-t0-p0.bin",
          "exhibit-12-t0-p1.bin",
          "exhibit-12-t0-p2.bin",
          "exhibit-12-t0-p3.bin",
          "exhibit-12-t0-p4.bin",
          "exhibit-12-t0-p5.bin",
          "exhibit-12-t0-p6.bin",
          "exhibit-12-t0-p7.bin",
          "exhibit-12-t0-p8.bin",
          "exhibit-12-t0-p9.bin",
          "exhibit-12-t0-p10.bin",
          "exhibit-12-t0-p11.bin",
          "exhibit-12-t0-p12.bin",
          "exhibit-12-t0-p13.bin",
          "exhibit-12-t0-p14.bin",
          "exhibit-12-t0-p15.bin",
          "exhibit-12-t0-p16.bin",
          "exhibit-12-t0-p17.bin",
          "exhibit-12-t0-p18.bin",
          "exhibit-12-t0-p19.bin",
          "exhibit-12-t0-p20.bin",
          "exhibit-12-t0-p21.bin",
          "exhibit-12-t0-p22.bin",
          "exhibit-12-t0-p23.bin",
          "exhibit-12-t0-p24.bin",
          "exhibit-12-t0-p25.bin",
          "exhibit-12-t0-p26.bin",
          "exhibit-12-t0-p27.bin",
          "exhibit-12-t0-p28.bin",
          "exhibit-12-t0-p29.bin",
          "exhibit-12-t0-p30.bin",
          "exhibit-12-t0-p31.bin",
          "exhibit-12-t0-p32.bin",
          "exhibit-12-t0-p33.bin",
          "exhibit-12-t0-p34.bin"
        ],
        "texFile": "exhibit-12-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 2560,
        "height": 2560
      },
      {
        "binFiles": [
          "exhibit-12-t1-p0.bin",
          "exhibit-12-t1-p1.bin",
          "exhibit-12-t1-p2.bin"
        ],
        "texFile": "exhibit-12-tex1.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1280,
        "height": 1280
      },
      {
        "binFiles": [
          "exhibit-12-t2-p0.bin",
          "exhibit-12-t2-p1.bin",
          "exhibit-12-t2-p2.bin",
          "exhibit-12-t2-p3.bin",
          "exhibit-12-t2-p4.bin",
          "exhibit-12-t2-p5.bin",
          "exhibit-12-t2-p6.bin",
          "exhibit-12-t2-p7.bin",
          "exhibit-12-t2-p8.bin",
          "exhibit-12-t2-p9.bin"
        ],
        "texFile": "exhibit-12-tex2.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1792,
        "height": 1792
      },
      {
        "binFiles": [
          "exhibit-12-t3.bin"
        ],
        "texFile": "exhibit-12-tex3.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 512,
        "height": 512
      },
      {
        "binFiles": [
          "exhibit-12-t4.bin"
        ],
        "texFile": "exhibit-12-tex4.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 640,
        "height": 640
      },
      {
        "binFiles": [
          "exhibit-12-t5.bin"
        ],
        "texFile": "exhibit-12-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 512,
        "height": 512
      },
      {
        "binFiles": [
          "exhibit-12-t6.bin"
        ],
        "texFile": "exhibit-12-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 640,
        "height": 640
      },
      {
        "binFiles": [
          "exhibit-12-t7.bin"
        ],
        "texFile": "exhibit-12-tex7.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 640,
        "height": 640
      },
      {
        "binFiles": [
          "exhibit-12-t8.bin"
        ],
        "texFile": "exhibit-12-tex8.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 640,
        "height": 640
      },
      {
        "binFiles": [
          "exhibit-12-t9.bin"
        ],
        "texFile": "exhibit-12-tex9.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 512,
        "height": 512
      },
      {
        "binFiles": [
          "exhibit-12-t10.bin"
        ],
        "texFile": "exhibit-12-tex10.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1792,
        "height": 1792
      },
      {
        "binFiles": [
          "exhibit-12-t11-p0.bin",
          "exhibit-12-t11-p1.bin",
          "exhibit-12-t11-p2.bin",
          "exhibit-12-t11-p3.bin",
          "exhibit-12-t11-p4.bin",
          "exhibit-12-t11-p5.bin",
          "exhibit-12-t11-p6.bin",
          "exhibit-12-t11-p7.bin",
          "exhibit-12-t11-p8.bin",
          "exhibit-12-t11-p9.bin",
          "exhibit-12-t11-p10.bin",
          "exhibit-12-t11-p11.bin",
          "exhibit-12-t11-p12.bin",
          "exhibit-12-t11-p13.bin",
          "exhibit-12-t11-p14.bin",
          "exhibit-12-t11-p15.bin"
        ],
        "texFile": "exhibit-12-tex11.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 2560,
        "height": 2560
      },
      {
        "binFiles": [
          "exhibit-12-t12.bin"
        ],
        "texFile": "exhibit-12-tex12.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1280,
        "height": 1280
      },
      {
        "binFiles": [
          "exhibit-12-t13-p0.bin",
          "exhibit-12-t13-p1.bin",
          "exhibit-12-t13-p2.bin"
        ],
        "texFile": "exhibit-12-tex12.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1280,
        "height": 1280
      },
      {
        "binFiles": [
          "exhibit-12-t14.bin"
        ],
        "texFile": "exhibit-12-tex14.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1280,
        "height": 1280
      },
      {
        "binFiles": [
          "exhibit-12-t15-p0.bin",
          "exhibit-12-t15-p1.bin",
          "exhibit-12-t15-p2.bin"
        ],
        "texFile": "exhibit-12-tex14.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1280,
        "height": 1280
      }
    ],
    "isSculpture": true
  },
  {
    "id": "13",
    "title": "13 《大威德明王騎牛像》",
    "zone": "智慧與宇宙展廳",
    "level": 1,
    "cross2F": false,
    "x": -1.7,
    "y": -7.2,
    "z": 0.3,
    "top": 2.9729,
    "yaw": 1.5708,
    "meshFiles": [],
    "texParts": [
      {
        "binFiles": [
          "exhibit-13-t0.bin"
        ],
        "texFile": "exhibit-13-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t1.bin"
        ],
        "texFile": "exhibit-13-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t2.bin"
        ],
        "texFile": "exhibit-13-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t3.bin"
        ],
        "texFile": "exhibit-13-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t4-p0.bin",
          "exhibit-13-t4-p1.bin",
          "exhibit-13-t4-p2.bin",
          "exhibit-13-t4-p3.bin",
          "exhibit-13-t4-p4.bin",
          "exhibit-13-t4-p5.bin",
          "exhibit-13-t4-p6.bin",
          "exhibit-13-t4-p7.bin",
          "exhibit-13-t4-p8.bin",
          "exhibit-13-t4-p9.bin",
          "exhibit-13-t4-p10.bin"
        ],
        "texFile": "exhibit-13-tex4.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t5.bin"
        ],
        "texFile": "exhibit-13-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t6.bin"
        ],
        "texFile": "exhibit-13-tex4.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t7.bin"
        ],
        "texFile": "exhibit-13-tex4.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t8.bin"
        ],
        "texFile": "exhibit-13-tex4.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t9.bin"
        ],
        "texFile": "exhibit-13-tex9.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t10.bin"
        ],
        "texFile": "exhibit-13-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t11.bin"
        ],
        "texFile": "exhibit-13-tex4.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t12.bin"
        ],
        "texFile": "exhibit-13-tex4.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t13.bin"
        ],
        "texFile": "exhibit-13-tex4.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t14.bin"
        ],
        "texFile": "exhibit-13-tex9.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t15.bin"
        ],
        "texFile": "exhibit-13-tex4.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t16-p0.bin",
          "exhibit-13-t16-p1.bin",
          "exhibit-13-t16-p2.bin",
          "exhibit-13-t16-p3.bin",
          "exhibit-13-t16-p4.bin"
        ],
        "texFile": "exhibit-13-tex4.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t17.bin"
        ],
        "texFile": "exhibit-13-tex9.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t18.bin"
        ],
        "texFile": "exhibit-13-tex18.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t19.bin"
        ],
        "texFile": "exhibit-13-tex19.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t20-p0.bin",
          "exhibit-13-t20-p1.bin",
          "exhibit-13-t20-p2.bin",
          "exhibit-13-t20-p3.bin",
          "exhibit-13-t20-p4.bin",
          "exhibit-13-t20-p5.bin",
          "exhibit-13-t20-p6.bin",
          "exhibit-13-t20-p7.bin",
          "exhibit-13-t20-p8.bin",
          "exhibit-13-t20-p9.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t21.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t22.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t23.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t24.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t25.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t26.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t27-p0.bin",
          "exhibit-13-t27-p1.bin"
        ],
        "texFile": "exhibit-13-tex27.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t28.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t29.bin"
        ],
        "texFile": "exhibit-13-tex27.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t30.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t31-p0.bin",
          "exhibit-13-t31-p1.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t32.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t33.bin"
        ],
        "texFile": "exhibit-13-tex27.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t34.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t35-p0.bin",
          "exhibit-13-t35-p1.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t36.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t37.bin"
        ],
        "texFile": "exhibit-13-tex27.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t38.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t39-p0.bin",
          "exhibit-13-t39-p1.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t40.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t41.bin"
        ],
        "texFile": "exhibit-13-tex27.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t42.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t43-p0.bin",
          "exhibit-13-t43-p1.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t44.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t45.bin"
        ],
        "texFile": "exhibit-13-tex27.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t46.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t47-p0.bin",
          "exhibit-13-t47-p1.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t48.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t49.bin"
        ],
        "texFile": "exhibit-13-tex27.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t50.bin"
        ],
        "texFile": "exhibit-13-tex27.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t51.bin"
        ],
        "texFile": "exhibit-13-tex27.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t52.bin"
        ],
        "texFile": "exhibit-13-tex27.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t53.bin"
        ],
        "texFile": "exhibit-13-tex27.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t54.bin"
        ],
        "texFile": "exhibit-13-tex27.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t55.bin"
        ],
        "texFile": "exhibit-13-tex27.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t56.bin"
        ],
        "texFile": "exhibit-13-tex27.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t57.bin"
        ],
        "texFile": "exhibit-13-tex27.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t58.bin"
        ],
        "texFile": "exhibit-13-tex27.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t59.bin"
        ],
        "texFile": "exhibit-13-tex27.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t60.bin"
        ],
        "texFile": "exhibit-13-tex27.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t61.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t62.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t63.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t64.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t65.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t66.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t67.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t68.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t69.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t70.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t71.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t72.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t73.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t74.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t75.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t76.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t77.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t78.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t79.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t80.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t81.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t82.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t83.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t84.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t85.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t86.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t87.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t88.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t89.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t90.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t91.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t92.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t93.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t94.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t95.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t96.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t97.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t98.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t99.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t100.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t101.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t102.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t103.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t104.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t105.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t106.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t107.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t108.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t109.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t110.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t111.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t112.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t113.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t114.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t115.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t116.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t117.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t118.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t119.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t120.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t121.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t122.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t123.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t124.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t125.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t126.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t127.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t128.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t129.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t130.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t131.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t132.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t133.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t134.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t135.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t136.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t137.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t138.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t139.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t140.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t141.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t142.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t143.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t144.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t145.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t146.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t147.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t148.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t149.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t150.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t151.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t152.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t153.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t154.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t155.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t156.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t157.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t158.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t159.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t160.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t161.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t162.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t163.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t164.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t165.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t166.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t167.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t168.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t169.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t170.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t171.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t172.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t173.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t174.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t175.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t176.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t177.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t178.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t179.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t180.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t181.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t182.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t183.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t184.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t185.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t186.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t187.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t188.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t189.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t190.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t191.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t192.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t193.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t194.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t195.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t196.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t197.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t198.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t199.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t200.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t201.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t202.bin"
        ],
        "texFile": "exhibit-13-tex66.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t203.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t204.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t205.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t206.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t207.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t208.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t209.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t210.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t211.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t212-p0.bin",
          "exhibit-13-t212-p1.bin",
          "exhibit-13-t212-p2.bin",
          "exhibit-13-t212-p3.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t213.bin"
        ],
        "texFile": "exhibit-13-tex9.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t214.bin"
        ],
        "texFile": "exhibit-13-tex18.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t215.bin"
        ],
        "texFile": "exhibit-13-tex215.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t216.bin"
        ],
        "texFile": "exhibit-13-tex215.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t217-p0.bin",
          "exhibit-13-t217-p1.bin",
          "exhibit-13-t217-p2.bin",
          "exhibit-13-t217-p3.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t218.bin"
        ],
        "texFile": "exhibit-13-tex9.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t219.bin"
        ],
        "texFile": "exhibit-13-tex18.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t220.bin"
        ],
        "texFile": "exhibit-13-tex215.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t221.bin"
        ],
        "texFile": "exhibit-13-tex215.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t222-p0.bin",
          "exhibit-13-t222-p1.bin",
          "exhibit-13-t222-p2.bin",
          "exhibit-13-t222-p3.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t223.bin"
        ],
        "texFile": "exhibit-13-tex9.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t224.bin"
        ],
        "texFile": "exhibit-13-tex18.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t225.bin"
        ],
        "texFile": "exhibit-13-tex215.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t226.bin"
        ],
        "texFile": "exhibit-13-tex215.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t227-p0.bin",
          "exhibit-13-t227-p1.bin",
          "exhibit-13-t227-p2.bin",
          "exhibit-13-t227-p3.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t228.bin"
        ],
        "texFile": "exhibit-13-tex9.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t229.bin"
        ],
        "texFile": "exhibit-13-tex18.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t230.bin"
        ],
        "texFile": "exhibit-13-tex215.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t231.bin"
        ],
        "texFile": "exhibit-13-tex215.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t232-p0.bin",
          "exhibit-13-t232-p1.bin",
          "exhibit-13-t232-p2.bin",
          "exhibit-13-t232-p3.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t233.bin"
        ],
        "texFile": "exhibit-13-tex9.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t234.bin"
        ],
        "texFile": "exhibit-13-tex18.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t235.bin"
        ],
        "texFile": "exhibit-13-tex215.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t236.bin"
        ],
        "texFile": "exhibit-13-tex215.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t237-p0.bin",
          "exhibit-13-t237-p1.bin",
          "exhibit-13-t237-p2.bin",
          "exhibit-13-t237-p3.bin"
        ],
        "texFile": "exhibit-13-tex20.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t238.bin"
        ],
        "texFile": "exhibit-13-tex9.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t239.bin"
        ],
        "texFile": "exhibit-13-tex18.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t240.bin"
        ],
        "texFile": "exhibit-13-tex215.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t241.bin"
        ],
        "texFile": "exhibit-13-tex215.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t242.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t243.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t244.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t245.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t246.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t247.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t248.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t249.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t250.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t251.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t252.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t253.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t254.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t255.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t256.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t257.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t258.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t259.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t260.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t261.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t262.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t263.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t264.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t265.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t266.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t267.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t268.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t269.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t270.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t271.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t272.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t273.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t274.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t275.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t276.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t277.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t278.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t279.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t280.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t281.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t282.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t283.bin"
        ],
        "texFile": "exhibit-13-tex32.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t284.bin"
        ],
        "texFile": "exhibit-13-tex284.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t285.bin"
        ],
        "texFile": "exhibit-13-tex285.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t286.bin"
        ],
        "texFile": "exhibit-13-tex284.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t287.bin"
        ],
        "texFile": "exhibit-13-tex285.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t288.bin"
        ],
        "texFile": "exhibit-13-tex284.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t289.bin"
        ],
        "texFile": "exhibit-13-tex285.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t290.bin"
        ],
        "texFile": "exhibit-13-tex284.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t291.bin"
        ],
        "texFile": "exhibit-13-tex284.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-13-t292.bin"
        ],
        "texFile": "exhibit-13-tex284.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      }
    ],
    "isSculpture": true
  },
  {
    "id": "14",
    "title": "14 《梵天坐像》",
    "zone": "智慧與宇宙展廳",
    "level": 1,
    "cross2F": false,
    "x": 4.4,
    "y": -6.3,
    "z": 0.55,
    "top": 2.427,
    "yaw": 3.1416,
    "meshFiles": [],
    "texParts": [
      {
        "binFiles": [
          "exhibit-14-t0.bin"
        ],
        "texFile": "exhibit-14-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t1.bin"
        ],
        "texFile": "exhibit-14-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t2.bin"
        ],
        "texFile": "exhibit-14-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t3.bin"
        ],
        "texFile": "exhibit-14-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t4.bin"
        ],
        "texFile": "exhibit-14-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t5-p0.bin",
          "exhibit-14-t5-p1.bin",
          "exhibit-14-t5-p2.bin",
          "exhibit-14-t5-p3.bin",
          "exhibit-14-t5-p4.bin",
          "exhibit-14-t5-p5.bin",
          "exhibit-14-t5-p6.bin",
          "exhibit-14-t5-p7.bin",
          "exhibit-14-t5-p8.bin",
          "exhibit-14-t5-p9.bin",
          "exhibit-14-t5-p10.bin",
          "exhibit-14-t5-p11.bin",
          "exhibit-14-t5-p12.bin",
          "exhibit-14-t5-p13.bin",
          "exhibit-14-t5-p14.bin",
          "exhibit-14-t5-p15.bin",
          "exhibit-14-t5-p16.bin",
          "exhibit-14-t5-p17.bin",
          "exhibit-14-t5-p18.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t6.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t7.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t8.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t9.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t10.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t11.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t12.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t13.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t14.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t15.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t16-p0.bin",
          "exhibit-14-t16-p1.bin",
          "exhibit-14-t16-p2.bin",
          "exhibit-14-t16-p3.bin",
          "exhibit-14-t16-p4.bin",
          "exhibit-14-t16-p5.bin",
          "exhibit-14-t16-p6.bin",
          "exhibit-14-t16-p7.bin",
          "exhibit-14-t16-p8.bin",
          "exhibit-14-t16-p9.bin",
          "exhibit-14-t16-p10.bin",
          "exhibit-14-t16-p11.bin",
          "exhibit-14-t16-p12.bin",
          "exhibit-14-t16-p13.bin",
          "exhibit-14-t16-p14.bin",
          "exhibit-14-t16-p15.bin",
          "exhibit-14-t16-p16.bin",
          "exhibit-14-t16-p17.bin",
          "exhibit-14-t16-p18.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t17.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t18.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t19.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t20.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t21.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t22.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t23.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t24.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t25.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t26.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t27-p0.bin",
          "exhibit-14-t27-p1.bin",
          "exhibit-14-t27-p2.bin",
          "exhibit-14-t27-p3.bin",
          "exhibit-14-t27-p4.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t28.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t29.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t30.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t31.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t32.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t33.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t34.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t35.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t36.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t37.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t38.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t39.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t40.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t41.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t42.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t43.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t44-p0.bin",
          "exhibit-14-t44-p1.bin",
          "exhibit-14-t44-p2.bin",
          "exhibit-14-t44-p3.bin",
          "exhibit-14-t44-p4.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t45.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t46.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t47.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t48.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t49.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t50.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t51.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t52.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t53.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t54.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t55.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t56.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t57.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t58.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t59.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t60.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t61.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t62.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t63.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t64.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t65.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t66.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t67.bin"
        ],
        "texFile": "exhibit-14-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t68.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t69.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t70.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t71.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t72.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t73.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t74.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t75.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t76.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t77.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t78.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t79.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t80.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t81.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t82.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t83.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t84.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t85.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t86.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t87.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t88.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t89.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t90.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t91.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t92.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t93.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t94.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t95.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t96.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t97.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t98.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t99.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t100.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t101.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t102.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t103.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t104.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t105.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t106.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t107.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t108.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t109.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t110.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t111.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t112.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t113.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t114.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t115.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t116.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t117.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t118.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t119.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t120.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t121.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t122.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t123.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t124.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t125.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t126.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t127.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t128.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t129.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t130.bin"
        ],
        "texFile": "exhibit-14-tex70.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t131.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t132.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t133.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t134.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t135.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t136.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t137.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t138.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t139.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t140-p0.bin",
          "exhibit-14-t140-p1.bin",
          "exhibit-14-t140-p2.bin",
          "exhibit-14-t140-p3.bin",
          "exhibit-14-t140-p4.bin",
          "exhibit-14-t140-p5.bin",
          "exhibit-14-t140-p6.bin",
          "exhibit-14-t140-p7.bin",
          "exhibit-14-t140-p8.bin",
          "exhibit-14-t140-p9.bin",
          "exhibit-14-t140-p10.bin",
          "exhibit-14-t140-p11.bin",
          "exhibit-14-t140-p12.bin",
          "exhibit-14-t140-p13.bin"
        ],
        "texFile": "exhibit-14-tex140.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t141.bin"
        ],
        "texFile": "exhibit-14-tex140.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t142.bin"
        ],
        "texFile": "exhibit-14-tex140.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t143.bin"
        ],
        "texFile": "exhibit-14-tex140.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t144.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t145.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t146.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t147.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t148.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t149.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t150.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t151.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t152.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t153.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t154.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t155.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t156.bin"
        ],
        "texFile": "exhibit-14-tex140.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t157-p0.bin",
          "exhibit-14-t157-p1.bin",
          "exhibit-14-t157-p2.bin",
          "exhibit-14-t157-p3.bin",
          "exhibit-14-t157-p4.bin",
          "exhibit-14-t157-p5.bin",
          "exhibit-14-t157-p6.bin",
          "exhibit-14-t157-p7.bin"
        ],
        "texFile": "exhibit-14-tex157.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t158-p0.bin",
          "exhibit-14-t158-p1.bin"
        ],
        "texFile": "exhibit-14-tex140.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t159-p0.bin",
          "exhibit-14-t159-p1.bin"
        ],
        "texFile": "exhibit-14-tex140.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t160.bin"
        ],
        "texFile": "exhibit-14-tex157.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t161.bin"
        ],
        "texFile": "exhibit-14-tex157.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t162-p0.bin",
          "exhibit-14-t162-p1.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t163-p0.bin",
          "exhibit-14-t163-p1.bin"
        ],
        "texFile": "exhibit-14-tex163.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t164.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t165.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t166.bin"
        ],
        "texFile": "exhibit-14-tex163.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t167.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t168.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t169.bin"
        ],
        "texFile": "exhibit-14-tex163.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t170.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t171.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t172.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t173.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t174.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t175.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t176.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t177.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t178-p0.bin",
          "exhibit-14-t178-p1.bin"
        ],
        "texFile": "exhibit-14-tex163.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t179.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t180.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t181.bin"
        ],
        "texFile": "exhibit-14-tex163.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t182.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t183.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t184.bin"
        ],
        "texFile": "exhibit-14-tex163.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t185.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t186.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t187.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t188.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t189.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t190.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t191.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t192.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t193-p0.bin",
          "exhibit-14-t193-p1.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t194.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t195-p0.bin",
          "exhibit-14-t195-p1.bin"
        ],
        "texFile": "exhibit-14-tex163.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t196.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t197.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t198.bin"
        ],
        "texFile": "exhibit-14-tex163.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t199.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t200.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t201.bin"
        ],
        "texFile": "exhibit-14-tex163.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t202.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t203.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t204.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t205.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t206.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t207.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t208.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t209.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t210-p0.bin",
          "exhibit-14-t210-p1.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t211.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t212-p0.bin",
          "exhibit-14-t212-p1.bin"
        ],
        "texFile": "exhibit-14-tex163.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t213.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t214.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t215.bin"
        ],
        "texFile": "exhibit-14-tex163.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t216.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t217.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t218.bin"
        ],
        "texFile": "exhibit-14-tex163.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t219.bin"
        ],
        "texFile": "exhibit-14-tex6.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t220.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t221.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t222.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t223.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t224.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t225.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t226-p0.bin",
          "exhibit-14-t226-p1.bin",
          "exhibit-14-t226-p2.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t227.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t228.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t229.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t230.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t231.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t232.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t233.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t234.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t235.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t236.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t237.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t238.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t239.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t240.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t241.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t242.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t243.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t244.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t245.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t246.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t247.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t248.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t249.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t250.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t251.bin"
        ],
        "texFile": "exhibit-14-tex162.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t252.bin"
        ],
        "texFile": "exhibit-14-tex163.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t253.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t254.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t255.bin"
        ],
        "texFile": "exhibit-14-tex69.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t256.bin"
        ],
        "texFile": "exhibit-14-tex256.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t257.bin"
        ],
        "texFile": "exhibit-14-tex256.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t258.bin"
        ],
        "texFile": "exhibit-14-tex256.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t259.bin"
        ],
        "texFile": "exhibit-14-tex256.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t260.bin"
        ],
        "texFile": "exhibit-14-tex256.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t261.bin"
        ],
        "texFile": "exhibit-14-tex256.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t262.bin"
        ],
        "texFile": "exhibit-14-tex256.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t263.bin"
        ],
        "texFile": "exhibit-14-tex256.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t264.bin"
        ],
        "texFile": "exhibit-14-tex256.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t265.bin"
        ],
        "texFile": "exhibit-14-tex256.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t266.bin"
        ],
        "texFile": "exhibit-14-tex266.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t267.bin"
        ],
        "texFile": "exhibit-14-tex266.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t268.bin"
        ],
        "texFile": "exhibit-14-tex266.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t269.bin"
        ],
        "texFile": "exhibit-14-tex266.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t270.bin"
        ],
        "texFile": "exhibit-14-tex266.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t271.bin"
        ],
        "texFile": "exhibit-14-tex266.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-14-t272.bin"
        ],
        "texFile": "exhibit-14-tex256.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      }
    ],
    "isSculpture": true
  },
  {
    "id": "15",
    "title": "15 《帝釋天半跏像》",
    "zone": "智慧與宇宙展廳",
    "level": 1,
    "cross2F": false,
    "x": 4.4,
    "y": -9.8,
    "z": 0.35,
    "top": 2.9679,
    "yaw": -1.5708,
    "meshFiles": [],
    "texParts": [
      {
        "binFiles": [
          "exhibit-15-t0.bin"
        ],
        "texFile": "exhibit-15-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t1.bin"
        ],
        "texFile": "exhibit-15-tex0.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t2.bin"
        ],
        "texFile": "exhibit-15-tex2.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t3-p0.bin",
          "exhibit-15-t3-p1.bin",
          "exhibit-15-t3-p2.bin",
          "exhibit-15-t3-p3.bin",
          "exhibit-15-t3-p4.bin",
          "exhibit-15-t3-p5.bin",
          "exhibit-15-t3-p6.bin",
          "exhibit-15-t3-p7.bin",
          "exhibit-15-t3-p8.bin",
          "exhibit-15-t3-p9.bin",
          "exhibit-15-t3-p10.bin",
          "exhibit-15-t3-p11.bin",
          "exhibit-15-t3-p12.bin",
          "exhibit-15-t3-p13.bin",
          "exhibit-15-t3-p14.bin",
          "exhibit-15-t3-p15.bin",
          "exhibit-15-t3-p16.bin",
          "exhibit-15-t3-p17.bin"
        ],
        "texFile": "exhibit-15-tex3.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t4-p0.bin",
          "exhibit-15-t4-p1.bin",
          "exhibit-15-t4-p2.bin",
          "exhibit-15-t4-p3.bin",
          "exhibit-15-t4-p4.bin"
        ],
        "texFile": "exhibit-15-tex4.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t5.bin"
        ],
        "texFile": "exhibit-15-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t6.bin"
        ],
        "texFile": "exhibit-15-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t7.bin"
        ],
        "texFile": "exhibit-15-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t8.bin"
        ],
        "texFile": "exhibit-15-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t9.bin"
        ],
        "texFile": "exhibit-15-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t10-p0.bin",
          "exhibit-15-t10-p1.bin",
          "exhibit-15-t10-p2.bin",
          "exhibit-15-t10-p3.bin"
        ],
        "texFile": "exhibit-15-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t11-p0.bin",
          "exhibit-15-t11-p1.bin"
        ],
        "texFile": "exhibit-15-tex11.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t12.bin"
        ],
        "texFile": "exhibit-15-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t13.bin"
        ],
        "texFile": "exhibit-15-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t14.bin"
        ],
        "texFile": "exhibit-15-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t15.bin"
        ],
        "texFile": "exhibit-15-tex5.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t16.bin"
        ],
        "texFile": "exhibit-15-tex11.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t17.bin"
        ],
        "texFile": "exhibit-15-tex11.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t18.bin"
        ],
        "texFile": "exhibit-15-tex18.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t19.bin"
        ],
        "texFile": "exhibit-15-tex18.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t20.bin"
        ],
        "texFile": "exhibit-15-tex18.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t21.bin"
        ],
        "texFile": "exhibit-15-tex21.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t22.bin"
        ],
        "texFile": "exhibit-15-tex21.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t23-p0.bin",
          "exhibit-15-t23-p1.bin",
          "exhibit-15-t23-p2.bin",
          "exhibit-15-t23-p3.bin",
          "exhibit-15-t23-p4.bin",
          "exhibit-15-t23-p5.bin",
          "exhibit-15-t23-p6.bin",
          "exhibit-15-t23-p7.bin",
          "exhibit-15-t23-p8.bin",
          "exhibit-15-t23-p9.bin",
          "exhibit-15-t23-p10.bin",
          "exhibit-15-t23-p11.bin",
          "exhibit-15-t23-p12.bin",
          "exhibit-15-t23-p13.bin",
          "exhibit-15-t23-p14.bin",
          "exhibit-15-t23-p15.bin",
          "exhibit-15-t23-p16.bin",
          "exhibit-15-t23-p17.bin",
          "exhibit-15-t23-p18.bin",
          "exhibit-15-t23-p19.bin",
          "exhibit-15-t23-p20.bin",
          "exhibit-15-t23-p21.bin",
          "exhibit-15-t23-p22.bin",
          "exhibit-15-t23-p23.bin",
          "exhibit-15-t23-p24.bin",
          "exhibit-15-t23-p25.bin",
          "exhibit-15-t23-p26.bin",
          "exhibit-15-t23-p27.bin",
          "exhibit-15-t23-p28.bin",
          "exhibit-15-t23-p29.bin",
          "exhibit-15-t23-p30.bin",
          "exhibit-15-t23-p31.bin",
          "exhibit-15-t23-p32.bin",
          "exhibit-15-t23-p33.bin",
          "exhibit-15-t23-p34.bin",
          "exhibit-15-t23-p35.bin",
          "exhibit-15-t23-p36.bin"
        ],
        "texFile": "exhibit-15-tex2.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t24.bin"
        ],
        "texFile": "exhibit-15-tex2.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t25.bin"
        ],
        "texFile": "exhibit-15-tex25.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t26.bin"
        ],
        "texFile": "exhibit-15-tex2.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t27.bin"
        ],
        "texFile": "exhibit-15-tex2.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t28.bin"
        ],
        "texFile": "exhibit-15-tex2.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t29.bin"
        ],
        "texFile": "exhibit-15-tex2.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t30.bin"
        ],
        "texFile": "exhibit-15-tex2.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t31.bin"
        ],
        "texFile": "exhibit-15-tex2.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t32.bin"
        ],
        "texFile": "exhibit-15-tex2.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t33.bin"
        ],
        "texFile": "exhibit-15-tex2.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t34.bin"
        ],
        "texFile": "exhibit-15-tex2.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t35.bin"
        ],
        "texFile": "exhibit-15-tex25.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t36.bin"
        ],
        "texFile": "exhibit-15-tex2.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t37.bin"
        ],
        "texFile": "exhibit-15-tex2.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t38.bin"
        ],
        "texFile": "exhibit-15-tex2.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t39.bin"
        ],
        "texFile": "exhibit-15-tex2.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t40.bin"
        ],
        "texFile": "exhibit-15-tex2.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t41.bin"
        ],
        "texFile": "exhibit-15-tex2.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t42.bin"
        ],
        "texFile": "exhibit-15-tex2.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t43.bin"
        ],
        "texFile": "exhibit-15-tex2.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t44.bin"
        ],
        "texFile": "exhibit-15-tex44.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t45-p0.bin",
          "exhibit-15-t45-p1.bin",
          "exhibit-15-t45-p2.bin",
          "exhibit-15-t45-p3.bin",
          "exhibit-15-t45-p4.bin",
          "exhibit-15-t45-p5.bin",
          "exhibit-15-t45-p6.bin",
          "exhibit-15-t45-p7.bin",
          "exhibit-15-t45-p8.bin"
        ],
        "texFile": "exhibit-15-tex44.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t46-p0.bin",
          "exhibit-15-t46-p1.bin"
        ],
        "texFile": "exhibit-15-tex44.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t47-p0.bin",
          "exhibit-15-t47-p1.bin"
        ],
        "texFile": "exhibit-15-tex44.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t48-p0.bin",
          "exhibit-15-t48-p1.bin"
        ],
        "texFile": "exhibit-15-tex44.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t49-p0.bin",
          "exhibit-15-t49-p1.bin"
        ],
        "texFile": "exhibit-15-tex44.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t50-p0.bin",
          "exhibit-15-t50-p1.bin"
        ],
        "texFile": "exhibit-15-tex44.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t51-p0.bin",
          "exhibit-15-t51-p1.bin"
        ],
        "texFile": "exhibit-15-tex44.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t52.bin"
        ],
        "texFile": "exhibit-15-tex44.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t53.bin"
        ],
        "texFile": "exhibit-15-tex44.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t54.bin"
        ],
        "texFile": "exhibit-15-tex44.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t55.bin"
        ],
        "texFile": "exhibit-15-tex44.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t56.bin"
        ],
        "texFile": "exhibit-15-tex44.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      },
      {
        "binFiles": [
          "exhibit-15-t57.bin"
        ],
        "texFile": "exhibit-15-tex44.png",
        "color": [
          1.0,
          1.0,
          1.0
        ],
        "width": 1024,
        "height": 1024
      }
    ],
    "isSculpture": true
  }
];
  let visible = true;

  // STEP4 local layout preview. Original binary and image files are read-only.
  // Width is based on the bounding box of the complete model (including mounting).
  // STEP5B-R4: measured rigid transformations for four first-floor sculptures.
  const sculptureMoves = {"12":{"id":"12","x":-2.05,"y":-7.61,"yaw":-2.356194490192345,"yaw_deg":-135,"oldX":1.2,"oldY":-6.5,"c":0.7071119758639405,"s":0.7071015864709922,"tx":-2.0617093021081496,"ty":-7.619849323210856,"dz":-0.1320000059604645,"floor":0.018,"top":3.698000156164169,"height":3.6800001561641693,"source_base_z":0.15000000596046448,"footprint":[[-3.2896546079174547,-8.847771919876887],[-0.8103453920825447,-8.847771919876887],[-0.8103453920825447,-6.372228080123112],[-3.2896546079174547,-6.372228080123112]],"bin_count":80,"view":[-3.817767,-9.377767,0.7853981633974486]},"13":{"id":"13","x":8.73,"y":-6.95,"yaw":-2.356194490192345,"yaw_deg":-135,"oldX":-1.7,"oldY":-7.2,"c":-0.7071041838335399,"s":0.7071093785300145,"tx":8.676368677788492,"ty":-7.031914554639036,"dz":-0.28200001192092894,"floor":0.018,"top":2.6909225516319273,"height":2.6729225516319275,"source_base_z":0.30000001192092896,"footprint":[[7.792460253715971,-7.887533980461145],[9.66753974628403,-7.887533980461145],[9.66753974628403,-6.012466019538856],[7.792460253715971,-6.012466019538856]],"bin_count":340,"view":[6.962233000000001,-8.717767,0.7853981633974483]},"14":{"id":"14","x":-7.06,"y":-12.71,"yaw":1.5707963267948966,"yaw_deg":90,"oldX":4.4,"oldY":-6.3,"c":-7.346410206704819e-06,"s":-0.9999999999730151,"tx":-7.060000371951747,"ty":-12.709999953665555,"dz":-0.5320000119209289,"floor":0.018,"top":1.8950000338554382,"height":1.8770000338554382,"source_base_z":0.550000011920929,"footprint":[[-7.474050102245483,-13.313074039878051],[-6.645949897754516,-13.313074039878051],[-6.645949897754516,-12.10692596012195],[-7.474050102245483,-12.10692596012195]],"bin_count":348,"view":[-4.56,-12.71,-1.5707963267948966]},"15":{"id":"15","x":3.35,"y":-11.94,"yaw":-1.5707963267948966,"yaw_deg":-90,"oldX":4.4,"oldY":-9.8,"c":0.9999999999932537,"s":3.673205103407806e-06,"tx":3.3500005568021107,"ty":-11.940000081498756,"dz":-0.3319999940395355,"floor":0.018,"top":2.6358986132144926,"height":2.617898613214493,"source_base_z":0.3499999940395355,"footprint":[[2.0567692923067558,-12.555000247942854],[4.643230707693244,-12.555000247942854],[4.643230707693244,-11.324999752057145],[2.0567692923067558,-11.324999752057145]],"bin_count":133,"view":[0.85,-11.94,1.5707963267948966]}};
  const layoutPreview = {"01":{"wall":[11.352040127610827,-14.721926180661251],"normal":[-0.044937387365945124,0.998989805361758],"width":8.0,"centerZ":6.15,"maxHeight":3.25,"view":[12.7,-10.3]},"02":{"wall":[8.103,-2.00886],"normal":[0,-1],"width":8.755,"centerZ":6.15,"maxHeight":3.25,"view":[8.103,-7.0]},"03":{"wall":[14.925,-8.16],"normal":[-0.9768231764532017,-0.2140478496595495],"width":10.8761,"centerZ":6.15,"maxHeight":3.25,"view":[10.5,-9.1]},"04":{"wall":[-18.5,3.0],"normal":[0,1],"width":2.6425,"centerZ":6.35,"maxHeight":3.0,"view":[-18.5,5.8],"keepScale":true},"06":{"wall":[-13.250029248130947,-1.78886],"normal":[0,1],"width":5.400052646635704,"centerZ":6.339,"maxHeight":3.367800000000001,"view":[-13.250029248130947,1.0]}};
  for (const entry of entries) {
    const m=sculptureMoves[entry.id];
    if(m){
      entry.x=m.x;entry.y=m.y;entry.z=m.floor;entry.top=m.top;entry.yaw=m.yaw;
    }
    const t = layoutPreview[entry.id];
    if (!t) continue;
    t.original = {x:entry.x, y:entry.y, z:entry.z, top:entry.top, yaw:entry.yaw};
    entry.x=t.wall[0]+.05*t.normal[0];
    entry.y=t.wall[1]+.05*t.normal[1];
    entry.z=t.centerZ-t.maxHeight/2;
    entry.top=t.centerZ+t.maxHeight/2;
    entry.yaw=Math.atan2(t.normal[0],t.normal[1]);
    if(entry.id==="02"){
      entry.meshFiles=entry.meshFiles.map(f=>"step5b-r2-02/"+f);
      entry.texParts=entry.texParts.map(tp=>({...tp,binFiles:tp.binFiles.map(f=>"step5b-r2-02/"+f)}));
    }
    if (entry.id==="04") entry.zone="慈悲與生命展廳";
    const heading=Math.atan2(entry.x-t.view[0],entry.y-t.view[1]);
    entry.previewView={x:t.view[0],y:t.view[1],heading,pitch:Math.atan2(t.centerZ-(4.468+1.64),Math.hypot(entry.x-t.view[0],entry.y-t.view[1]))};
  }
  function applyLayoutPreview(entry, meshChunks, texChunks) {
    const t=layoutPreview[entry.id];
    if (!t) return;
    // STEP5B-R2: 02 has already been transformed from original source BINs,
    // and its actual rendered vertex span is checked at installation and load.
    if(entry.id==="02")return;
    const chunks=[...meshChunks.map(ch=>[ch.vertices,11]),
      ...texChunks.flatMap(tc=>tc.bins.map(ch=>[ch.vertices,8]))];
    const old=t.original;
    const oldN=[Math.sin(old.yaw),Math.cos(old.yaw)];
    const oldR=[oldN[1],-oldN[0]];
    const newN=t.normal, newR=[newN[1],-newN[0]];
    const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
    function local(v,i) {
      const x=v[i]-old.x,y=v[i+1]-old.y;
      return [x*oldR[0]+y*oldR[1],x*oldN[0]+y*oldN[1],v[i+2]-old.z];
    }
    for (const [v,stride] of chunks) for(let i=0;i<v.length;i+=stride) {
      const q=local(v,i);
      for(let k=0;k<3;k++){min[k]=Math.min(min[k],q[k]);max[k]=Math.max(max[k],q[k]);}
    }
    const width=max[0]-min[0], height=max[2]-min[2];
    if (!(width>0 && height>0 && Number.isFinite(width+height))) throw new Error("Invalid preview bounds "+entry.id);
    const scale=Math.min(t.width/width,t.maxHeight/height,t.keepScale?1:Infinity);
    const centerW=(min[0]+max[0])/2,centerZ=(min[2]+max[2])/2;
    for(const [v,stride] of chunks) for(let i=0;i<v.length;i+=stride) {
      const [w,n,z]=local(v,i);
      const u=(w-centerW)*scale, depth=(n-min[1])*scale+.025;
      v[i]=t.wall[0]+u*newR[0]+depth*newN[0];
      v[i+1]=t.wall[1]+u*newR[1]+depth*newN[1];
      v[i+2]=t.centerZ+(z-centerZ)*scale;
      const nr=v[i+3]*oldR[0]+v[i+4]*oldR[1], nn=v[i+3]*oldN[0]+v[i+4]*oldN[1];
      v[i+3]=nr*newR[0]+nn*newN[0];
      v[i+4]=nr*newR[1]+nn*newN[1];
    }
    entry.x=t.wall[0]+(.025+(max[1]-min[1])*scale/2)*newN[0];
    entry.y=t.wall[1]+(.025+(max[1]-min[1])*scale/2)*newN[1];
    entry.z=t.centerZ-height*scale/2; entry.top=t.centerZ+height*scale/2;
    console.info("[Layout preview]",entry.id,{scale,width:width*scale,height:height*scale,depth:(max[1]-min[1])*scale,base:entry.z,top:entry.top});
  }

  const loadedMap = new Map();
  const inFlightMap = new Map();
  const failedMap = new Map();
  let onProgressHook = null;

  function parseBin(buf, strideFloats) {
    const dv = new DataView(buf);
    const vc = dv.getUint32(0, true);
    const ic = dv.getUint32(4, true);
    const vb = vc * strideFloats * 4;
    return {
      vertices: new Float32Array(buf, 8, vc * strideFloats),
      indices: new Uint16Array(buf, 8 + vb, ic),
    };
  }

  function loadImage(url) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Image load failed: " + url));
      img.src = url;
    });
  }

  async function fetchBin(url, stride) {
    const res = await fetch(url);
    if (!res.ok) throw new Error("HTTP " + res.status + " for " + url);
    return parseBin(await res.arrayBuffer(), stride);
  }

  async function loadSingleExhibit(entry) {
    if (loadedMap.has(entry.id)) return loadedMap.get(entry.id);
    if (inFlightMap.has(entry.id)) return inFlightMap.get(entry.id);

    const task = (async () => {
      try {
        const meshChunks = await Promise.all(
          (entry.meshFiles || []).map(f => fetchBin(f, 11))
        );
        const texChunks = [];
        for (const tp of (entry.texParts || [])) {
          const [bins, img] = await Promise.all([
            Promise.all((tp.binFiles || []).map(f => fetchBin(f, 8))),
            loadImage(tp.texFile),
          ]);
          texChunks.push({
            bins,
            img,
            color: tp.color || [1, 1, 1],
            texFile: tp.texFile,
          });
        }
        if(entry.id==="02") {
          const ref=await loadSingleExhibit(entries.find(e=>e.id==="01"));
          if(!ref || !ref.infoBounds) throw new Error("R3: 01 reference unavailable");
          const target=ref.infoBounds.max[2]-ref.infoBounds.min[2];
          const chunks=[...meshChunks.map(c=>[c.vertices,11]),...texChunks.flatMap(t=>t.bins.map(c=>[c.vertices,8]))];
          let lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];
          for(const [v,s] of chunks) for(let i=0;i<v.length;i+=s) for(let k=0;k<3;k++){lo[k]=Math.min(lo[k],v[i+k]);hi[k]=Math.max(hi[k],v[i+k]);}
          const scale=target/(hi[2]-lo[2]);
          if(!(scale>0&&Number.isFinite(scale))) throw new Error("R3 invalid scale");
          const cx=(lo[0]+hi[0])/2,cz=(lo[2]+hi[2])/2;
          for(const [v,s] of chunks) for(let i=0;i<v.length;i+=s){v[i]=cx+(v[i]-cx)*scale;v[i+1]=-2.03386+(v[i+1]-hi[1])*scale;v[i+2]=6.15+(v[i+2]-cz)*scale;}
          console.info("[R3] 02 height target",target,"scale",scale,"width",(hi[0]-lo[0])*scale);
        }
        const move=sculptureMoves[entry.id];
        if(move){
          for(const [v,stride] of [...meshChunks.map(c=>[c.vertices,11]),...texChunks.flatMap(t=>t.bins.map(c=>[c.vertices,8]))]){
            for(let i=0;i<v.length;i+=stride){
              const x=v[i]-move.oldX,y=v[i+1]-move.oldY,nx=v[i+3],ny=v[i+4];
              v[i]=move.c*x+move.s*y+move.tx;
              v[i+1]=-move.s*x+move.c*y+move.ty;
              v[i+2]+=move.dz;
              v[i+3]=move.c*nx+move.s*ny;
              v[i+4]=-move.s*nx+move.c*ny;
            }
          }
          let minZ=Infinity,maxZ=-Infinity;
          for(const [chunks,stride] of [[meshChunks,11],[texChunks.flatMap(t=>t.bins),8]])
            for(const ch of chunks) for(const j of new Set(ch.indices)){
              const z=ch.vertices[j*stride+2];
              minZ=Math.min(minZ,z);maxZ=Math.max(maxZ,z);
            }
          if(Math.abs(minZ-move.floor)>.001||Math.abs(maxZ-move.top)>.001)throw new Error("R4 floor/height verification failed "+entry.id);
          console.info("[STEP5B-R4] "+entry.id,{floor:minZ,top:maxZ,center:[entry.x,entry.y],yaw:entry.yaw});
        }
        applyLayoutPreview(entry, meshChunks, texChunks);
        // STEP 5B: retain a read-only AABB for the information label.
        const bmin=[Infinity,Infinity,Infinity], bmax=[-Infinity,-Infinity,-Infinity];
        for(const [v,stride] of [...meshChunks.map(c=>[c.vertices,11]),...texChunks.flatMap(t=>t.bins.map(c=>[c.vertices,8]))])
          for(let i=0;i<v.length;i+=stride) for(let k=0;k<3;k++){
            bmin[k]=Math.min(bmin[k],v[i+k]); bmax[k]=Math.max(bmax[k],v[i+k]);
          }
        if(move){
          const x=move.footprint.map(p=>p[0]),y=move.footprint.map(p=>p[1]);
          bmin.splice(0,3,Math.min(...x),Math.min(...y),move.floor);
          bmax.splice(0,3,Math.max(...x),Math.max(...y),move.top);
        }
        if(bmin.every(Number.isFinite)) {
          entry.infoBounds={min:bmin,max:bmax};
          const nx=Math.sin(entry.yaw),ny=Math.cos(entry.yaw),rx=ny,ry=-nx;
          let u0=Infinity,u1=-Infinity,n0=Infinity,n1=-Infinity;
          let tu0=Infinity,tu1=-Infinity;
          for(const [chunks,stride] of [[meshChunks,11],[texChunks.flatMap(t=>t.bins),8]]){
            for(const ch of chunks) for(const i of new Set(ch.indices)){
              const x=ch.vertices[i*stride],y=ch.vertices[i*stride+1];
              const u=x*rx+y*ry,n=x*nx+y*ny;
              u0=Math.min(u0,u);u1=Math.max(u1,u);n0=Math.min(n0,n);n1=Math.max(n1,n);
              if(stride===8){tu0=Math.min(tu0,u);tu1=Math.max(tu1,u);}
            }
          }
          entry.infoFace={nx,ny,rx,ry,u0,u1,n0,n1,z0:bmin[2],z1:bmax[2]};
          if(entry.id==="02"){
            const width=u1-u0, paintedWidth=tu1-tu0;
            if(!Number.isFinite(width))throw new Error("R3 invalid width");
            entry.x=(bmin[0]+bmax[0])/2;entry.y=(bmin[1]+bmax[1])/2;
            entry.z=bmin[2];entry.top=bmax[2];
            entry.widthVerification={actual:width,height:bmax[2]-bmin[2],paintedWidth};
            console.info("[STEP5B-R2] 02 width verified",entry.widthVerification);
          }
        }
        const record = { ...entry, meshChunks, texChunks };
        loadedMap.set(entry.id, record);
        failedMap.delete(entry.id);
        if (typeof onProgressHook === "function") {
          onProgressHook(Array.from(loadedMap.values()));
        }
        return record;
      } catch (err) {
        console.warn("[Exhibit Load Warning] 展品 " + entry.id + " 載入失敗（不影響其他展品）:", err);
        failedMap.set(entry.id, String(err));
        return null;
      } finally {
        inFlightMap.delete(entry.id);
      }
    })();

    inFlightMap.set(entry.id, task);
    return task;
  }

  async function loadStage(floor = 1, playerPos = null, cb = null) {
    if (typeof cb === "function") onProgressHook = cb;
    const targetFloor = Number(floor) === 2 ? 2 : 1;
    const candidates = entries.filter(e =>
      e.level === targetFloor || (targetFloor === 2 && e.cross2F)
    );
    if (playerPos && Number.isFinite(playerPos.x) && Number.isFinite(playerPos.y)) {
      candidates.sort((a, b) =>
        Math.hypot(a.x - playerPos.x, a.y - playerPos.y) -
        Math.hypot(b.x - playerPos.x, b.y - playerPos.y)
      );
    }
    const CONCURRENCY = 3;
    for (let i = 0; i < candidates.length; i += CONCURRENCY) {
      const batch = candidates.slice(i, i + CONCURRENCY);
      await Promise.allSettled(batch.map(e => loadSingleExhibit(e)));
    }
    return Array.from(loadedMap.values());
  }

  async function load(cb) {
    return loadStage(1, null, cb);
  }

  function gpuPass(gl, shader, canvas, lens) {
    const fStr = Number(lens).toFixed(4);
    const maxTexSize = gl.getParameter(gl.MAX_TEXTURE_SIZE) || 4096;

    const vsMesh = `attribute vec3 aP,aN,aC; attribute vec2 aM;
      uniform vec3 eye,right,up,forward; uniform float ratio; varying vec3 vC;
      void main(){ vec3 d=aP-eye; float z=dot(d,forward);
        gl_Position=vec4(dot(d,right)*${fStr}/ratio, dot(d,up)*${fStr}, 1.000957*z-.11005, z);
        vec3 n=normalize(aN);
        float l=.74+.26*clamp(n.z*.5+.5,0.,1.)+.24*max(0.,dot(n,normalize(vec3(.3,-.8,.5))));
        float sp=pow(max(0.,dot(n,normalize(vec3(.2,-.6,.7)))),mix(24.,6.,aM.x))*(.1+.35*aM.y);
        vC=aC*l+vec3(sp); }`;
    const fsMesh = `precision mediump float; varying vec3 vC;
      void main(){ gl_FragColor=vec4(clamp(vC,0.,1.),1.); }`;

    const vsTex = `attribute vec3 aP,aN; attribute vec2 aU;
      uniform vec3 eye,right,up,forward; uniform float ratio; varying vec2 vU; varying float vL;
      void main(){ vec3 d=aP-eye; float z=dot(d,forward);
        gl_Position=vec4(dot(d,right)*${fStr}/ratio, dot(d,up)*${fStr}, 1.000957*z-.11005, z);
        vU=aU; vL=.86+.18*max(0.,dot(normalize(aN),normalize(vec3(.18,-.88,.44)))); }`;
    const fsTex = `precision mediump float; uniform sampler2D uT; uniform vec3 uTint; varying vec2 vU; varying float vL;
      void main(){ vec4 t=texture2D(uT,vU); if(t.a<.05)discard; gl_FragColor=vec4(clamp(t.rgb*uTint*vL,0.,1.),t.a); }`;

    function makeProg(v, f) {
      const p = gl.createProgram();
      gl.attachShader(p, shader(gl, gl.VERTEX_SHADER, v));
      gl.attachShader(p, shader(gl, gl.FRAGMENT_SHADER, f));
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
      return p;
    }

    const pMesh = makeProg(vsMesh, fsMesh);
    const pTex = makeProg(vsTex, fsTex);
    const uMesh = Object.fromEntries(["eye","right","up","forward","ratio"].map(k => [k, gl.getUniformLocation(pMesh, k)]));
    const aMesh = Object.fromEntries(["aP","aN","aC","aM"].map(k => [k, gl.getAttribLocation(pMesh, k)]));
    const uTex = Object.fromEntries(["eye","right","up","forward","ratio","uT","uTint"].map(k => [k, gl.getUniformLocation(pTex, k)]));
    const aTex = Object.fromEntries(["aP","aN","aU"].map(k => [k, gl.getAttribLocation(pTex, k)]));

    const gpuCache = new Map();

    function ensureGpuRecord(item) {
      if (gpuCache.has(item.id)) return gpuCache.get(item.id);
      const mList = [];
      for (const ch of (item.meshChunks || [])) {
        const vb = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, vb);
        gl.bufferData(gl.ARRAY_BUFFER, ch.vertices, gl.STATIC_DRAW);
        const ib = gl.createBuffer();
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ch.indices, gl.STATIC_DRAW);
        mList.push({ vb, ib, cnt: ch.indices.length });
      }
      const tList = [];
      for (const tc of (item.texChunks || [])) {
        if (tc.img.width > maxTexSize || tc.img.height > maxTexSize) {
          console.warn("[GPU Texture Limit] " + tc.texFile + " 超過 MAX_TEXTURE_SIZE=" + maxTexSize);
          continue;
        }
        const tx = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tx);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, tc.img);

        const binBufs = [];
        for (const b of (tc.bins || [])) {
          const qv = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, qv);
          gl.bufferData(gl.ARRAY_BUFFER, b.vertices, gl.STATIC_DRAW);
          const qi = gl.createBuffer();
          gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, qi);
          gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, b.indices, gl.STATIC_DRAW);
          binBufs.push({ qv, qi, cnt: b.indices.length });
        }
        tList.push({ tx, binBufs, color: tc.color || [1, 1, 1] });
      }
      const built = { mList, tList };
      gpuCache.set(item.id, built);
      return built;
    }

    let activeItems = [];
    function set(meshes) {
      activeItems = meshes || [];
      for (const it of activeItems) ensureGpuRecord(it);
    }

    function draw(eye, basis) {
      if (!visible || !activeItems.length) return;
      const ratio = canvas.width / Math.max(1, canvas.height);

      gl.useProgram(pMesh);
      for (const [k, v] of Object.entries({ eye, ...basis })) gl.uniform3fv(uMesh[k], v);
      gl.uniform1f(uMesh.ratio, ratio);
      for (const it of activeItems) {
        const rec = ensureGpuRecord(it);
        for (const b of rec.mList) {
          gl.bindBuffer(gl.ARRAY_BUFFER, b.vb);
          gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b.ib);
          gl.enableVertexAttribArray(aMesh.aP); gl.vertexAttribPointer(aMesh.aP, 3, gl.FLOAT, false, 44, 0);
          gl.enableVertexAttribArray(aMesh.aN); gl.vertexAttribPointer(aMesh.aN, 3, gl.FLOAT, false, 44, 12);
          gl.enableVertexAttribArray(aMesh.aC); gl.vertexAttribPointer(aMesh.aC, 3, gl.FLOAT, false, 44, 24);
          gl.enableVertexAttribArray(aMesh.aM); gl.vertexAttribPointer(aMesh.aM, 2, gl.FLOAT, false, 44, 36);
          gl.drawElements(gl.TRIANGLES, b.cnt, gl.UNSIGNED_SHORT, 0);
        }
      }

      gl.useProgram(pTex);
      for (const [k, v] of Object.entries({ eye, ...basis })) gl.uniform3fv(uTex[k], v);
      gl.uniform1f(uTex.ratio, ratio);
      gl.activeTexture(gl.TEXTURE0);
      gl.uniform1i(uTex.uT, 0);
      for (const it of activeItems) {
        const rec = ensureGpuRecord(it);
        for (const t of rec.tList) {
          gl.bindTexture(gl.TEXTURE_2D, t.tx);
          gl.uniform3fv(uTex.uTint, t.color);
          for (const b of t.binBufs) {
            gl.bindBuffer(gl.ARRAY_BUFFER, b.qv);
            gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b.qi);
            gl.enableVertexAttribArray(aTex.aP); gl.vertexAttribPointer(aTex.aP, 3, gl.FLOAT, false, 32, 0);
            gl.enableVertexAttribArray(aTex.aN); gl.vertexAttribPointer(aTex.aN, 3, gl.FLOAT, false, 32, 12);
            gl.enableVertexAttribArray(aTex.aU); gl.vertexAttribPointer(aTex.aU, 2, gl.FLOAT, false, 32, 24);
            gl.drawElements(gl.TRIANGLES, b.cnt, gl.UNSIGNED_SHORT, 0);
          }
        }
      }
    }

    return { set, draw };
  }

  function softwareFaces(meshes) {
    if (!visible) return [];
    const faces = [];
    for (const item of (meshes || [])) {
      for (const ch of (item.meshChunks || [])) {
        const { vertices, indices } = ch;
        const pts = [], nms = [], cls = [];
        for (let i = 0; i < vertices.length; i += 11) {
          pts.push(Array.from(vertices.subarray(i, i + 3)));
          nms.push(Array.from(vertices.subarray(i + 3, i + 6)));
          cls.push(Array.from(vertices.subarray(i + 6, i + 9)));
        }
        for (let i = 0; i < indices.length; i += 3) {
          const ids = indices.subarray(i, i + 3), n = nms[ids[0]];
          const l = 0.76 + 0.64 * Math.max(0, 0.28 * n[1] + 0.96 * n[2]);
          faces.push({
            vertices: Array.from(ids, d => pts[d]),
            normal: n,
            color: cls[ids[0]].map((c, chIdx) => Math.min(1, (c + cls[ids[1]][chIdx] + cls[ids[2]][chIdx]) / 3 * l)),
            surface: 0,
            doubleSide: true,
          });
        }
      }
    }
    return faces;
  }

  globalThis.MuseumExhibits = {
    entries,
    get visible() { return visible; },
    set visible(v) { visible = Boolean(v); },
    load,
    loadStage,
    gpuPass,
    softwareFaces,
    getStatus: () => ({ loaded: loadedMap.size, failed: Object.fromEntries(failedMap) }),
  };
})();
