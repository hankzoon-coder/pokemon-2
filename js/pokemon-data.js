// 繁體中文寶可夢圖鑑資料庫 (純 JavaScript 靜態資料)
// 收錄世代：第一世代至第九世代共 125 隻代表性寶可夢（含完整進化鏈與官方圖片路徑）
window.POKEMON_DB = [
  {
    "id": 1,
    "paddedId": "#0001",
    "fileId": "0001",
    "name": "妙蛙種子",
    "nameEn": "Bulbasaur",
    "nameJa": "フシギダネ",
    "genus": "種子寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "grass",
      "poison"
    ],
    "height": 0.7,
    "weight": 6.9,
    "abilities": [
      {
        "name": "茂盛",
        "desc": "ＨＰ減少的時候， 草屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "葉綠素",
        "desc": "天氣為晴朗時， 速度會提高。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 45,
      "atk": 49,
      "def": 49,
      "spa": 65,
      "spd": 65,
      "spe": 45,
      "total": 318
    },
    "flavorText": "據說從牠出生的時候開始，背上就種著奇妙的種子，和牠的身體一起成長。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "怪獸",
      "植物"
    ],
    "evolutionStages": [
      [
        {
          "id": 1,
          "trigger": ""
        }
      ],
      [
        {
          "id": 2,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 3,
          "trigger": "Lv.32"
        }
      ]
    ],
    "image": "./images/pokemon/0001.png",
    "shinyImage": "./images/pokemon/shiny/0001.png"
  },
  {
    "id": 2,
    "paddedId": "#0002",
    "fileId": "0002",
    "name": "妙蛙草",
    "nameEn": "Ivysaur",
    "nameJa": "フシギソウ",
    "genus": "種子寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "grass",
      "poison"
    ],
    "height": 1,
    "weight": 13,
    "abilities": [
      {
        "name": "茂盛",
        "desc": "ＨＰ減少的時候， 草屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "葉綠素",
        "desc": "天氣為晴朗時， 速度會提高。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 60,
      "atk": 62,
      "def": 63,
      "spa": 80,
      "spd": 80,
      "spe": 60,
      "total": 405
    },
    "flavorText": "據說長在背上的花苞在吸收足夠的養分之後會開出大大的花朵。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "怪獸",
      "植物"
    ],
    "evolutionStages": [
      [
        {
          "id": 1,
          "trigger": ""
        }
      ],
      [
        {
          "id": 2,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 3,
          "trigger": "Lv.32"
        }
      ]
    ],
    "image": "./images/pokemon/0002.png",
    "shinyImage": "./images/pokemon/shiny/0002.png"
  },
  {
    "id": 3,
    "paddedId": "#0003",
    "fileId": "0003",
    "name": "妙蛙花",
    "nameEn": "Venusaur",
    "nameJa": "フシギバナ",
    "genus": "種子寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "grass",
      "poison"
    ],
    "height": 2,
    "weight": 100,
    "abilities": [
      {
        "name": "茂盛",
        "desc": "ＨＰ減少的時候， 草屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "葉綠素",
        "desc": "天氣為晴朗時， 速度會提高。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 80,
      "atk": 82,
      "def": 83,
      "spa": 100,
      "spd": 100,
      "spe": 80,
      "total": 525
    },
    "flavorText": "下雨過後的第二天，背上花朵散發的香味會變得濃郁。香味會吸引寶可夢聚集而來。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "怪獸",
      "植物"
    ],
    "evolutionStages": [
      [
        {
          "id": 1,
          "trigger": ""
        }
      ],
      [
        {
          "id": 2,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 3,
          "trigger": "Lv.32"
        }
      ]
    ],
    "image": "./images/pokemon/0003.png",
    "shinyImage": "./images/pokemon/shiny/0003.png"
  },
  {
    "id": 4,
    "paddedId": "#0004",
    "fileId": "0004",
    "name": "小火龍",
    "nameEn": "Charmander",
    "nameJa": "ヒトカゲ",
    "genus": "蜥蜴寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "fire"
    ],
    "height": 0.6,
    "weight": 8.5,
    "abilities": [
      {
        "name": "猛火",
        "desc": "ＨＰ減少的時候， 火屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "太陽之力",
        "desc": "晴朗天氣時特攻會提高， 但每回合ＨＰ會減少。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 39,
      "atk": 52,
      "def": 43,
      "spa": 60,
      "spd": 50,
      "spe": 65,
      "total": 309
    },
    "flavorText": "尾巴上的火焰是小火龍生命力的象徵。如果活力十足，火焰就會熊熊燃燒。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "怪獸",
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 4,
          "trigger": ""
        }
      ],
      [
        {
          "id": 5,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 6,
          "trigger": "Lv.36"
        }
      ]
    ],
    "image": "./images/pokemon/0004.png",
    "shinyImage": "./images/pokemon/shiny/0004.png"
  },
  {
    "id": 5,
    "paddedId": "#0005",
    "fileId": "0005",
    "name": "火恐龍",
    "nameEn": "Charmeleon",
    "nameJa": "リザード",
    "genus": "火焰寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "fire"
    ],
    "height": 1.1,
    "weight": 19,
    "abilities": [
      {
        "name": "猛火",
        "desc": "ＨＰ減少的時候， 火屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "太陽之力",
        "desc": "晴朗天氣時特攻會提高， 但每回合ＨＰ會減少。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 58,
      "atk": 64,
      "def": 58,
      "spa": 80,
      "spd": 65,
      "spe": 80,
      "total": 405
    },
    "flavorText": "會揮動尾巴掃倒對手，再用銳利的爪子把對手撕成碎塊。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "怪獸",
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 4,
          "trigger": ""
        }
      ],
      [
        {
          "id": 5,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 6,
          "trigger": "Lv.36"
        }
      ]
    ],
    "image": "./images/pokemon/0005.png",
    "shinyImage": "./images/pokemon/shiny/0005.png"
  },
  {
    "id": 6,
    "paddedId": "#0006",
    "fileId": "0006",
    "name": "噴火龍",
    "nameEn": "Charizard",
    "nameJa": "リザードン",
    "genus": "火焰寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "fire",
      "flying"
    ],
    "height": 1.7,
    "weight": 90.5,
    "abilities": [
      {
        "name": "猛火",
        "desc": "ＨＰ減少的時候， 火屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "太陽之力",
        "desc": "晴朗天氣時特攻會提高， 但每回合ＨＰ會減少。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 78,
      "atk": 84,
      "def": 78,
      "spa": 109,
      "spd": 85,
      "spe": 100,
      "total": 534
    },
    "flavorText": "能用翅膀飛到距離地面１４００公尺的高度。會吐出高溫的火焰。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "怪獸",
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 4,
          "trigger": ""
        }
      ],
      [
        {
          "id": 5,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 6,
          "trigger": "Lv.36"
        }
      ]
    ],
    "image": "./images/pokemon/0006.png",
    "shinyImage": "./images/pokemon/shiny/0006.png"
  },
  {
    "id": 7,
    "paddedId": "#0007",
    "fileId": "0007",
    "name": "傑尼龜",
    "nameEn": "Squirtle",
    "nameJa": "ゼニガメ",
    "genus": "小龜寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "water"
    ],
    "height": 0.5,
    "weight": 9,
    "abilities": [
      {
        "name": "激流",
        "desc": "ＨＰ減少的時候， 水屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "雨盤",
        "desc": "天氣為下雨時， 會漸漸回復ＨＰ。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 44,
      "atk": 48,
      "def": 65,
      "spa": 50,
      "spd": 64,
      "spe": 43,
      "total": 314
    },
    "flavorText": "會躲進甲殼裡保護自己。從不放過對手的破綻，會抓準時機用噴水來反擊。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "怪獸",
      "水中1"
    ],
    "evolutionStages": [
      [
        {
          "id": 7,
          "trigger": ""
        }
      ],
      [
        {
          "id": 8,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 9,
          "trigger": "Lv.36"
        }
      ]
    ],
    "image": "./images/pokemon/0007.png",
    "shinyImage": "./images/pokemon/shiny/0007.png"
  },
  {
    "id": 8,
    "paddedId": "#0008",
    "fileId": "0008",
    "name": "卡咪龜",
    "nameEn": "Wartortle",
    "nameJa": "カメール",
    "genus": "龜寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "water"
    ],
    "height": 1,
    "weight": 22.5,
    "abilities": [
      {
        "name": "激流",
        "desc": "ＨＰ減少的時候， 水屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "雨盤",
        "desc": "天氣為下雨時， 會漸漸回復ＨＰ。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 59,
      "atk": 63,
      "def": 80,
      "spa": 65,
      "spd": 80,
      "spe": 58,
      "total": 405
    },
    "flavorText": "如果有人打牠的頭，牠會縮進殼裡來躲避，但會留下一小截尾巴在外面。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "怪獸",
      "水中1"
    ],
    "evolutionStages": [
      [
        {
          "id": 7,
          "trigger": ""
        }
      ],
      [
        {
          "id": 8,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 9,
          "trigger": "Lv.36"
        }
      ]
    ],
    "image": "./images/pokemon/0008.png",
    "shinyImage": "./images/pokemon/shiny/0008.png"
  },
  {
    "id": 9,
    "paddedId": "#0009",
    "fileId": "0009",
    "name": "水箭龜",
    "nameEn": "Blastoise",
    "nameJa": "カメックス",
    "genus": "甲殼寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "water"
    ],
    "height": 1.6,
    "weight": 85.5,
    "abilities": [
      {
        "name": "激流",
        "desc": "ＨＰ減少的時候， 水屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "雨盤",
        "desc": "天氣為下雨時， 會漸漸回復ＨＰ。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 79,
      "atk": 83,
      "def": 100,
      "spa": 85,
      "spd": 105,
      "spe": 78,
      "total": 530
    },
    "flavorText": "會用重量驚人的身體壓住對手使其昏厥。遇到危險時會躲進殼裡。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "怪獸",
      "水中1"
    ],
    "evolutionStages": [
      [
        {
          "id": 7,
          "trigger": ""
        }
      ],
      [
        {
          "id": 8,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 9,
          "trigger": "Lv.36"
        }
      ]
    ],
    "image": "./images/pokemon/0009.png",
    "shinyImage": "./images/pokemon/shiny/0009.png"
  },
  {
    "id": 25,
    "paddedId": "#0025",
    "fileId": "0025",
    "name": "皮卡丘",
    "nameEn": "Pikachu",
    "nameJa": "ピカチュウ",
    "genus": "鼠寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "electric"
    ],
    "height": 0.4,
    "weight": 6,
    "abilities": [
      {
        "name": "靜電",
        "desc": "身上帶有靜電， 有時會令接觸到的對手麻痺。",
        "isHidden": false
      },
      {
        "name": "避雷針",
        "desc": "將電屬性的招式吸引到自己身上， 不但不會受到傷害，反而會提高特攻。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 35,
      "atk": 55,
      "def": 40,
      "spa": 50,
      "spd": 50,
      "spe": 90,
      "total": 320
    },
    "flavorText": "臉頰兩側有著小小的電力袋。遇到危險時就會放電。",
    "rarity": "standard",
    "captureRate": 190,
    "baseHappiness": 70,
    "eggGroups": [
      "陸上",
      "妖精"
    ],
    "evolutionStages": [
      [
        {
          "id": 172,
          "trigger": ""
        }
      ],
      [
        {
          "id": 25,
          "trigger": "高親密度"
        }
      ],
      [
        {
          "id": 26,
          "trigger": "雷之石"
        }
      ]
    ],
    "image": "./images/pokemon/0025.png",
    "shinyImage": "./images/pokemon/shiny/0025.png"
  },
  {
    "id": 26,
    "paddedId": "#0026",
    "fileId": "0026",
    "name": "雷丘",
    "nameEn": "Raichu",
    "nameJa": "ライチュウ",
    "genus": "鼠寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "electric"
    ],
    "height": 0.8,
    "weight": 30,
    "abilities": [
      {
        "name": "靜電",
        "desc": "身上帶有靜電， 有時會令接觸到的對手麻痺。",
        "isHidden": false
      },
      {
        "name": "避雷針",
        "desc": "將電屬性的招式吸引到自己身上， 不但不會受到傷害，反而會提高特攻。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 60,
      "atk": 90,
      "def": 55,
      "spa": 90,
      "spd": 80,
      "spe": 110,
      "total": 485
    },
    "flavorText": "儲存的電力達到一定程度時，肌肉會受到刺激，變得比平時更有攻擊性。",
    "rarity": "standard",
    "captureRate": 75,
    "baseHappiness": 70,
    "eggGroups": [
      "陸上",
      "妖精"
    ],
    "evolutionStages": [
      [
        {
          "id": 172,
          "trigger": ""
        }
      ],
      [
        {
          "id": 25,
          "trigger": "高親密度"
        }
      ],
      [
        {
          "id": 26,
          "trigger": "雷之石"
        }
      ]
    ],
    "image": "./images/pokemon/0026.png",
    "shinyImage": "./images/pokemon/shiny/0026.png"
  },
  {
    "id": 37,
    "paddedId": "#0037",
    "fileId": "0037",
    "name": "六尾",
    "nameEn": "Vulpix",
    "nameJa": "ロコン",
    "genus": "狐狸寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "fire"
    ],
    "height": 0.6,
    "weight": 9.9,
    "abilities": [
      {
        "name": "引火",
        "desc": "受到火屬性的招式攻擊時， 吸收火焰，讓自己使出的 火屬性招式變強。",
        "isHidden": false
      },
      {
        "name": "日照",
        "desc": "出場時， 會將天氣變為晴朗。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 38,
      "atk": 41,
      "def": 40,
      "spa": 50,
      "spd": 65,
      "spe": 65,
      "total": 299
    },
    "flavorText": "隨著身體的成長，溫暖的６根尾巴的毛髮也會變得更漂亮。",
    "rarity": "standard",
    "captureRate": 190,
    "baseHappiness": 70,
    "eggGroups": [
      "陸上"
    ],
    "evolutionStages": [
      [
        {
          "id": 37,
          "trigger": ""
        }
      ],
      [
        {
          "id": 38,
          "trigger": "火之石"
        }
      ]
    ],
    "image": "./images/pokemon/0037.png",
    "shinyImage": "./images/pokemon/shiny/0037.png"
  },
  {
    "id": 38,
    "paddedId": "#0038",
    "fileId": "0038",
    "name": "九尾",
    "nameEn": "Ninetales",
    "nameJa": "キュウコン",
    "genus": "狐狸寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "fire"
    ],
    "height": 1.1,
    "weight": 19.9,
    "abilities": [
      {
        "name": "引火",
        "desc": "受到火屬性的招式攻擊時， 吸收火焰，讓自己使出的 火屬性招式變強。",
        "isHidden": false
      },
      {
        "name": "日照",
        "desc": "出場時， 會將天氣變為晴朗。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 73,
      "atk": 76,
      "def": 75,
      "spa": 81,
      "spd": 100,
      "spe": 100,
      "total": 505
    },
    "flavorText": "擁有金光閃閃的體毛以及９根長長的尾巴。據說壽命長達１０００年。",
    "rarity": "standard",
    "captureRate": 75,
    "baseHappiness": 70,
    "eggGroups": [
      "陸上"
    ],
    "evolutionStages": [
      [
        {
          "id": 37,
          "trigger": ""
        }
      ],
      [
        {
          "id": 38,
          "trigger": "火之石"
        }
      ]
    ],
    "image": "./images/pokemon/0038.png",
    "shinyImage": "./images/pokemon/shiny/0038.png"
  },
  {
    "id": 39,
    "paddedId": "#0039",
    "fileId": "0039",
    "name": "胖丁",
    "nameEn": "Jigglypuff",
    "nameJa": "プリン",
    "genus": "氣球寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "normal",
      "fairy"
    ],
    "height": 0.5,
    "weight": 5.5,
    "abilities": [
      {
        "name": "迷人之軀",
        "desc": "有時會讓接觸到自己的對手 陷入著迷狀態。",
        "isHidden": false
      },
      {
        "name": "好勝",
        "desc": "能力被降低時， 特攻會大幅提高。",
        "isHidden": false
      },
      {
        "name": "友情防守",
        "desc": "可以減少我方受到的傷害。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 115,
      "atk": 45,
      "def": 20,
      "spa": 45,
      "spd": 25,
      "spe": 20,
      "total": 270
    },
    "flavorText": "身體脹大後唱出的搖籃曲會比平常持續更長的時間，絕對會讓對方變得昏昏欲睡。",
    "rarity": "standard",
    "captureRate": 170,
    "baseHappiness": 70,
    "eggGroups": [
      "妖精"
    ],
    "evolutionStages": [
      [
        {
          "id": 39,
          "trigger": "高親密度"
        }
      ],
      [
        {
          "id": 40,
          "trigger": "月之石"
        }
      ]
    ],
    "image": "./images/pokemon/0039.png",
    "shinyImage": "./images/pokemon/shiny/0039.png"
  },
  {
    "id": 40,
    "paddedId": "#0040",
    "fileId": "0040",
    "name": "胖可丁",
    "nameEn": "Wigglytuff",
    "nameJa": "プクリン",
    "genus": "氣球寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "normal",
      "fairy"
    ],
    "height": 1,
    "weight": 12,
    "abilities": [
      {
        "name": "迷人之軀",
        "desc": "有時會讓接觸到自己的對手 陷入著迷狀態。",
        "isHidden": false
      },
      {
        "name": "好勝",
        "desc": "能力被降低時， 特攻會大幅提高。",
        "isHidden": false
      },
      {
        "name": "察覺",
        "desc": "出場時， 可以察覺對手的持有物。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 140,
      "atk": 70,
      "def": 45,
      "spa": 85,
      "spd": 50,
      "spe": 45,
      "total": 435
    },
    "flavorText": "膨膨鬆鬆的體毛觸感絕佳，會令人一摸就捨不得離手。",
    "rarity": "standard",
    "captureRate": 50,
    "baseHappiness": 70,
    "eggGroups": [
      "妖精"
    ],
    "evolutionStages": [
      [
        {
          "id": 39,
          "trigger": "高親密度"
        }
      ],
      [
        {
          "id": 40,
          "trigger": "月之石"
        }
      ]
    ],
    "image": "./images/pokemon/0040.png",
    "shinyImage": "./images/pokemon/shiny/0040.png"
  },
  {
    "id": 63,
    "paddedId": "#0063",
    "fileId": "0063",
    "name": "凱西",
    "nameEn": "Abra",
    "nameJa": "ケーシィ",
    "genus": "念力寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "psychic"
    ],
    "height": 0.9,
    "weight": 19.5,
    "abilities": [
      {
        "name": "同步",
        "desc": "將自己的中毒、麻痺或 灼傷狀態傳染給對手。",
        "isHidden": false
      },
      {
        "name": "精神力",
        "desc": "靠著經過鍛鍊精神， 不會因對手的攻擊而畏縮。",
        "isHidden": false
      },
      {
        "name": "魔法防守",
        "desc": "不會受到攻擊以外的傷害。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 25,
      "atk": 20,
      "def": 15,
      "spa": 105,
      "spd": 55,
      "spe": 90,
      "total": 310
    },
    "flavorText": "１天有１８個小時都在睡覺。就算在睡著的時候，也會使用各式各樣的超能力。",
    "rarity": "standard",
    "captureRate": 200,
    "baseHappiness": 70,
    "eggGroups": [
      "人形"
    ],
    "evolutionStages": [
      [
        {
          "id": 63,
          "trigger": ""
        }
      ],
      [
        {
          "id": 64,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 65,
          "trigger": "連線交換"
        }
      ]
    ],
    "image": "./images/pokemon/0063.png",
    "shinyImage": "./images/pokemon/shiny/0063.png"
  },
  {
    "id": 64,
    "paddedId": "#0064",
    "fileId": "0064",
    "name": "勇基拉",
    "nameEn": "Kadabra",
    "nameJa": "ユンゲラー",
    "genus": "念力寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "psychic"
    ],
    "height": 1.3,
    "weight": 56.5,
    "abilities": [
      {
        "name": "同步",
        "desc": "將自己的中毒、麻痺或 灼傷狀態傳染給對手。",
        "isHidden": false
      },
      {
        "name": "精神力",
        "desc": "靠著經過鍛鍊精神， 不會因對手的攻擊而畏縮。",
        "isHidden": false
      },
      {
        "name": "魔法防守",
        "desc": "不會受到攻擊以外的傷害。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 40,
      "atk": 35,
      "def": 30,
      "spa": 120,
      "spd": 70,
      "spe": 105,
      "total": 400
    },
    "flavorText": "每次使用能力時從體內發出的特殊阿爾法波會讓機器失靈。",
    "rarity": "standard",
    "captureRate": 100,
    "baseHappiness": 70,
    "eggGroups": [
      "人形"
    ],
    "evolutionStages": [
      [
        {
          "id": 63,
          "trigger": ""
        }
      ],
      [
        {
          "id": 64,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 65,
          "trigger": "連線交換"
        }
      ]
    ],
    "image": "./images/pokemon/0064.png",
    "shinyImage": "./images/pokemon/shiny/0064.png"
  },
  {
    "id": 65,
    "paddedId": "#0065",
    "fileId": "0065",
    "name": "胡地",
    "nameEn": "Alakazam",
    "nameJa": "フーディン",
    "genus": "念力寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "psychic"
    ],
    "height": 1.5,
    "weight": 48,
    "abilities": [
      {
        "name": "同步",
        "desc": "將自己的中毒、麻痺或 灼傷狀態傳染給對手。",
        "isHidden": false
      },
      {
        "name": "精神力",
        "desc": "靠著經過鍛鍊精神， 不會因對手的攻擊而畏縮。",
        "isHidden": false
      },
      {
        "name": "魔法防守",
        "desc": "不會受到攻擊以外的傷害。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 55,
      "atk": 50,
      "def": 45,
      "spa": 135,
      "spd": 95,
      "spe": 120,
      "total": 500
    },
    "flavorText": "因為腦細胞會不斷分裂，數量至死都在增加，所以牠能記住一切的事情。",
    "rarity": "standard",
    "captureRate": 50,
    "baseHappiness": 70,
    "eggGroups": [
      "人形"
    ],
    "evolutionStages": [
      [
        {
          "id": 63,
          "trigger": ""
        }
      ],
      [
        {
          "id": 64,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 65,
          "trigger": "連線交換"
        }
      ]
    ],
    "image": "./images/pokemon/0065.png",
    "shinyImage": "./images/pokemon/shiny/0065.png"
  },
  {
    "id": 92,
    "paddedId": "#0092",
    "fileId": "0092",
    "name": "鬼斯",
    "nameEn": "Gastly",
    "nameJa": "ゴース",
    "genus": "氣體狀寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "ghost",
      "poison"
    ],
    "height": 1.3,
    "weight": 0.1,
    "abilities": [
      {
        "name": "飄浮",
        "desc": "從地面浮起， 從而不會受到地面屬性招式的攻擊。",
        "isHidden": false
      }
    ],
    "stats": {
      "hp": 30,
      "atk": 35,
      "def": 30,
      "spa": 100,
      "spd": 35,
      "spe": 80,
      "total": 310
    },
    "flavorText": "從氣體中誕生的生命體。若被牠那有毒氣體形成的身體裹住，不管是誰都會昏迷。",
    "rarity": "standard",
    "captureRate": 190,
    "baseHappiness": 70,
    "eggGroups": [
      "不定形"
    ],
    "evolutionStages": [
      [
        {
          "id": 92,
          "trigger": ""
        }
      ],
      [
        {
          "id": 93,
          "trigger": "Lv.25"
        }
      ],
      [
        {
          "id": 94,
          "trigger": "連線交換"
        }
      ]
    ],
    "image": "./images/pokemon/0092.png",
    "shinyImage": "./images/pokemon/shiny/0092.png"
  },
  {
    "id": 93,
    "paddedId": "#0093",
    "fileId": "0093",
    "name": "鬼斯通",
    "nameEn": "Haunter",
    "nameJa": "ゴースト",
    "genus": "氣體狀寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "ghost",
      "poison"
    ],
    "height": 1.6,
    "weight": 0.1,
    "abilities": [
      {
        "name": "飄浮",
        "desc": "從地面浮起， 從而不會受到地面屬性招式的攻擊。",
        "isHidden": false
      }
    ],
    "stats": {
      "hp": 45,
      "atk": 50,
      "def": 45,
      "spa": 115,
      "spd": 55,
      "spe": 95,
      "total": 405
    },
    "flavorText": "如果被牠的氣體狀的舌頭舔到，靈魂就會被抓走。會躲在暗處尋找獵物。",
    "rarity": "standard",
    "captureRate": 90,
    "baseHappiness": 70,
    "eggGroups": [
      "不定形"
    ],
    "evolutionStages": [
      [
        {
          "id": 92,
          "trigger": ""
        }
      ],
      [
        {
          "id": 93,
          "trigger": "Lv.25"
        }
      ],
      [
        {
          "id": 94,
          "trigger": "連線交換"
        }
      ]
    ],
    "image": "./images/pokemon/0093.png",
    "shinyImage": "./images/pokemon/shiny/0093.png"
  },
  {
    "id": 94,
    "paddedId": "#0094",
    "fileId": "0094",
    "name": "耿鬼",
    "nameEn": "Gengar",
    "nameJa": "ゲンガー",
    "genus": "影子寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "ghost",
      "poison"
    ],
    "height": 1.5,
    "weight": 40.5,
    "abilities": [
      {
        "name": "詛咒之軀",
        "desc": "受到攻擊時， 有時會把對手的招式 變為定身法狀態。",
        "isHidden": false
      }
    ],
    "stats": {
      "hp": 60,
      "atk": 65,
      "def": 60,
      "spa": 130,
      "spd": 75,
      "spe": 110,
      "total": 500
    },
    "flavorText": "會隱藏在陰暗之處。據說在耿鬼躲著的房間溫度會下降５度。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "不定形"
    ],
    "evolutionStages": [
      [
        {
          "id": 92,
          "trigger": ""
        }
      ],
      [
        {
          "id": 93,
          "trigger": "Lv.25"
        }
      ],
      [
        {
          "id": 94,
          "trigger": "連線交換"
        }
      ]
    ],
    "image": "./images/pokemon/0094.png",
    "shinyImage": "./images/pokemon/shiny/0094.png"
  },
  {
    "id": 123,
    "paddedId": "#0123",
    "fileId": "0123",
    "name": "飛天螳螂",
    "nameEn": "Scyther",
    "nameJa": "ストライク",
    "genus": "螳螂寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "bug",
      "flying"
    ],
    "height": 1.5,
    "weight": 56,
    "abilities": [
      {
        "name": "蟲之預感",
        "desc": "ＨＰ減少的時候， 蟲屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "技術高手",
        "desc": "可讓威力低的招式 提高威力來進行攻擊。",
        "isHidden": false
      },
      {
        "name": "不屈之心",
        "desc": "每次畏縮時， 不屈之心就會燃起， 速度也會提高。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 70,
      "atk": 110,
      "def": 80,
      "spa": 55,
      "spd": 80,
      "spe": 105,
      "total": 500
    },
    "flavorText": "會用鋒利的鐮刀斬斷獵物取其性命。在極少數情況下會用翅膀飛行。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "蟲"
    ],
    "evolutionStages": [
      [
        {
          "id": 123,
          "trigger": ""
        }
      ],
      [
        {
          "id": 212,
          "trigger": "攜帶金屬膜連線交換"
        }
      ]
    ],
    "image": "./images/pokemon/0123.png",
    "shinyImage": "./images/pokemon/shiny/0123.png"
  },
  {
    "id": 129,
    "paddedId": "#0129",
    "fileId": "0129",
    "name": "鯉魚王",
    "nameEn": "Magikarp",
    "nameJa": "コイキング",
    "genus": "魚寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "water"
    ],
    "height": 0.9,
    "weight": 10,
    "abilities": [
      {
        "name": "悠游自如",
        "desc": "天氣為下雨時， 速度會提高。",
        "isHidden": false
      },
      {
        "name": "膽怯",
        "desc": "受到惡屬性、幽靈屬性 和蟲屬性的招式攻擊時， 會因膽怯而使得速度提高。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 20,
      "atk": 10,
      "def": 55,
      "spa": 15,
      "spd": 20,
      "spe": 80,
      "total": 200
    },
    "flavorText": "力量和速度都不太行。是世界上最弱最可憐的寶可夢。",
    "rarity": "standard",
    "captureRate": 255,
    "baseHappiness": 70,
    "eggGroups": [
      "水中2",
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 129,
          "trigger": ""
        }
      ],
      [
        {
          "id": 130,
          "trigger": "Lv.20"
        }
      ]
    ],
    "image": "./images/pokemon/0129.png",
    "shinyImage": "./images/pokemon/shiny/0129.png"
  },
  {
    "id": 130,
    "paddedId": "#0130",
    "fileId": "0130",
    "name": "暴鯉龍",
    "nameEn": "Gyarados",
    "nameJa": "ギャラドス",
    "genus": "凶惡寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "water",
      "flying"
    ],
    "height": 6.5,
    "weight": 235,
    "abilities": [
      {
        "name": "威嚇",
        "desc": "出場時威嚇對手， 使其退縮， 從而降低對手的攻擊。",
        "isHidden": false
      },
      {
        "name": "自信過度",
        "desc": "如果打倒對手， 會充滿自信並提高攻擊。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 95,
      "atk": 125,
      "def": 79,
      "spa": 60,
      "spd": 100,
      "spe": 81,
      "total": 540
    },
    "flavorText": "古書裡留下了牠將發生紛爭的村莊整個燒光的紀錄。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "水中2",
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 129,
          "trigger": ""
        }
      ],
      [
        {
          "id": 130,
          "trigger": "Lv.20"
        }
      ]
    ],
    "image": "./images/pokemon/0130.png",
    "shinyImage": "./images/pokemon/shiny/0130.png"
  },
  {
    "id": 131,
    "paddedId": "#0131",
    "fileId": "0131",
    "name": "拉普拉斯",
    "nameEn": "Lapras",
    "nameJa": "ラプラス",
    "genus": "乘載寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "water",
      "ice"
    ],
    "height": 2.5,
    "weight": 220,
    "abilities": [
      {
        "name": "儲水",
        "desc": "受到水屬性的招式攻擊時， 不會受到傷害，而是會回復。",
        "isHidden": false
      },
      {
        "name": "硬殼盔甲",
        "desc": "被堅硬的殼保護著， 對手的攻擊不會擊中要害。",
        "isHidden": false
      },
      {
        "name": "濕潤之軀",
        "desc": "天氣為下雨時， 會治癒異常狀態。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 130,
      "atk": 85,
      "def": 80,
      "spa": 85,
      "spd": 95,
      "spe": 60,
      "total": 535
    },
    "flavorText": "有著能夠理解人類語言的高度智慧，是喜歡在背上載著人類在大海游泳的寶可夢。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "怪獸",
      "水中1"
    ],
    "evolutionStages": [
      [
        {
          "id": 131,
          "trigger": ""
        }
      ]
    ],
    "image": "./images/pokemon/0131.png",
    "shinyImage": "./images/pokemon/shiny/0131.png"
  },
  {
    "id": 133,
    "paddedId": "#0133",
    "fileId": "0133",
    "name": "伊布",
    "nameEn": "Eevee",
    "nameJa": "イーブイ",
    "genus": "進化寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "normal"
    ],
    "height": 0.3,
    "weight": 6.5,
    "abilities": [
      {
        "name": "逃跑",
        "desc": "一定能從野生寶可夢 那裡逃走。",
        "isHidden": false
      },
      {
        "name": "適應力",
        "desc": "與自身同屬性的招式 威力會提高。",
        "isHidden": false
      },
      {
        "name": "危險預知",
        "desc": "察覺對手持有的 危險招式。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 55,
      "atk": 55,
      "def": 50,
      "spa": 45,
      "spd": 65,
      "spe": 55,
      "total": 325
    },
    "flavorText": "由於不穩定的基因，蘊含著各式各樣進化可能性的特殊寶可夢。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "陸上"
    ],
    "evolutionStages": [
      [
        {
          "id": 133,
          "trigger": ""
        }
      ],
      [
        {
          "id": 134,
          "trigger": "水之石"
        },
        {
          "id": 135,
          "trigger": "雷之石"
        },
        {
          "id": 136,
          "trigger": "火之石"
        },
        {
          "id": 196,
          "trigger": "親密度 (白天)"
        },
        {
          "id": 197,
          "trigger": "親密度 (夜晚)"
        },
        {
          "id": 470,
          "trigger": "特定地點升級"
        },
        {
          "id": 471,
          "trigger": "特定地點升級"
        },
        {
          "id": 700,
          "trigger": "妖精招式 + 友好度"
        }
      ]
    ],
    "image": "./images/pokemon/0133.png",
    "shinyImage": "./images/pokemon/shiny/0133.png"
  },
  {
    "id": 134,
    "paddedId": "#0134",
    "fileId": "0134",
    "name": "水伊布",
    "nameEn": "Vaporeon",
    "nameJa": "シャワーズ",
    "genus": "吐泡寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "water"
    ],
    "height": 1,
    "weight": 29,
    "abilities": [
      {
        "name": "儲水",
        "desc": "受到水屬性的招式攻擊時， 不會受到傷害，而是會回復。",
        "isHidden": false
      },
      {
        "name": "濕潤之軀",
        "desc": "天氣為下雨時， 會治癒異常狀態。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 130,
      "atk": 65,
      "def": 60,
      "spa": 110,
      "spd": 95,
      "spe": 65,
      "total": 525
    },
    "flavorText": "進化成了適應水中生活的身體。當牠與水融為一體時將無法看見牠的身影。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "陸上"
    ],
    "evolutionStages": [
      [
        {
          "id": 133,
          "trigger": ""
        }
      ],
      [
        {
          "id": 134,
          "trigger": "水之石"
        },
        {
          "id": 135,
          "trigger": "雷之石"
        },
        {
          "id": 136,
          "trigger": "火之石"
        },
        {
          "id": 196,
          "trigger": "親密度 (白天)"
        },
        {
          "id": 197,
          "trigger": "親密度 (夜晚)"
        },
        {
          "id": 470,
          "trigger": "特定地點升級"
        },
        {
          "id": 471,
          "trigger": "特定地點升級"
        },
        {
          "id": 700,
          "trigger": "妖精招式 + 友好度"
        }
      ]
    ],
    "image": "./images/pokemon/0134.png",
    "shinyImage": "./images/pokemon/shiny/0134.png"
  },
  {
    "id": 135,
    "paddedId": "#0135",
    "fileId": "0135",
    "name": "雷伊布",
    "nameEn": "Jolteon",
    "nameJa": "サンダース",
    "genus": "雷寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "electric"
    ],
    "height": 0.8,
    "weight": 24.5,
    "abilities": [
      {
        "name": "蓄電",
        "desc": "受到電屬性的招式攻擊時， 不會受到傷害，而是會回復。",
        "isHidden": false
      },
      {
        "name": "飛毛腿",
        "desc": "陷入異常狀態時， 速度會提高。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 65,
      "atk": 65,
      "def": 60,
      "spa": 110,
      "spd": 95,
      "spe": 130,
      "total": 525
    },
    "flavorText": "能夠吸入空氣中的負離子，吐出大約１００００伏特的高壓電。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "陸上"
    ],
    "evolutionStages": [
      [
        {
          "id": 133,
          "trigger": ""
        }
      ],
      [
        {
          "id": 134,
          "trigger": "水之石"
        },
        {
          "id": 135,
          "trigger": "雷之石"
        },
        {
          "id": 136,
          "trigger": "火之石"
        },
        {
          "id": 196,
          "trigger": "親密度 (白天)"
        },
        {
          "id": 197,
          "trigger": "親密度 (夜晚)"
        },
        {
          "id": 470,
          "trigger": "特定地點升級"
        },
        {
          "id": 471,
          "trigger": "特定地點升級"
        },
        {
          "id": 700,
          "trigger": "妖精招式 + 友好度"
        }
      ]
    ],
    "image": "./images/pokemon/0135.png",
    "shinyImage": "./images/pokemon/shiny/0135.png"
  },
  {
    "id": 136,
    "paddedId": "#0136",
    "fileId": "0136",
    "name": "火伊布",
    "nameEn": "Flareon",
    "nameJa": "ブースター",
    "genus": "火寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "fire"
    ],
    "height": 0.9,
    "weight": 25,
    "abilities": [
      {
        "name": "引火",
        "desc": "受到火屬性的招式攻擊時， 吸收火焰，讓自己使出的 火屬性招式變強。",
        "isHidden": false
      },
      {
        "name": "毅力",
        "desc": "陷入異常狀態時， 會拿出毅力， 攻擊會提高。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 65,
      "atk": 130,
      "def": 60,
      "spa": 95,
      "spd": 110,
      "spe": 65,
      "total": 525
    },
    "flavorText": "體內有著火袋，會在深深吸氣後吐出１７００度的火焰。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "陸上"
    ],
    "evolutionStages": [
      [
        {
          "id": 133,
          "trigger": ""
        }
      ],
      [
        {
          "id": 134,
          "trigger": "水之石"
        },
        {
          "id": 135,
          "trigger": "雷之石"
        },
        {
          "id": 136,
          "trigger": "火之石"
        },
        {
          "id": 196,
          "trigger": "親密度 (白天)"
        },
        {
          "id": 197,
          "trigger": "親密度 (夜晚)"
        },
        {
          "id": 470,
          "trigger": "特定地點升級"
        },
        {
          "id": 471,
          "trigger": "特定地點升級"
        },
        {
          "id": 700,
          "trigger": "妖精招式 + 友好度"
        }
      ]
    ],
    "image": "./images/pokemon/0136.png",
    "shinyImage": "./images/pokemon/shiny/0136.png"
  },
  {
    "id": 143,
    "paddedId": "#0143",
    "fileId": "0143",
    "name": "卡比獸",
    "nameEn": "Snorlax",
    "nameJa": "カビゴン",
    "genus": "瞌睡寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "normal"
    ],
    "height": 2.1,
    "weight": 460,
    "abilities": [
      {
        "name": "免疫",
        "desc": "因為體內擁有免疫能力， 不會陷入中毒狀態。",
        "isHidden": false
      },
      {
        "name": "厚脂肪",
        "desc": "被厚厚的脂肪保護著， 能夠讓火屬性和冰屬性 招式的傷害減半。",
        "isHidden": false
      },
      {
        "name": "貪吃鬼",
        "desc": "原本ＨＰ變得很少時才會吃的樹果， 在ＨＰ還有一半時就會把它吃掉。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 160,
      "atk": 110,
      "def": 65,
      "spa": 65,
      "spd": 110,
      "spe": 30,
      "total": 540
    },
    "flavorText": "胃裡的消化液能夠消化掉所有的毒。就算吃下掉在地上的東西也沒問題。",
    "rarity": "standard",
    "captureRate": 25,
    "baseHappiness": 70,
    "eggGroups": [
      "怪獸"
    ],
    "evolutionStages": [
      [
        {
          "id": 143,
          "trigger": "高親密度"
        }
      ]
    ],
    "image": "./images/pokemon/0143.png",
    "shinyImage": "./images/pokemon/shiny/0143.png"
  },
  {
    "id": 144,
    "paddedId": "#0144",
    "fileId": "0144",
    "name": "急凍鳥",
    "nameEn": "Articuno",
    "nameJa": "フリーザー",
    "genus": "冰凍寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "ice",
      "flying"
    ],
    "height": 1.7,
    "weight": 55.4,
    "abilities": [
      {
        "name": "壓迫感",
        "desc": "給予對手壓迫感， 大量減少其使用招式的ＰＰ。",
        "isHidden": false
      },
      {
        "name": "雪隱",
        "desc": "天氣是冰雹時， 閃避率會提高。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 90,
      "atk": 85,
      "def": 100,
      "spa": 95,
      "spd": 125,
      "spe": 85,
      "total": 580
    },
    "flavorText": "傳說的鳥寶可夢。能凍結空氣中的水分，製造出暴風雪。",
    "rarity": "legendary",
    "captureRate": 3,
    "baseHappiness": 35,
    "eggGroups": [
      "未發現"
    ],
    "evolutionStages": [
      [
        {
          "id": 144,
          "trigger": ""
        }
      ]
    ],
    "image": "./images/pokemon/0144.png",
    "shinyImage": "./images/pokemon/shiny/0144.png"
  },
  {
    "id": 145,
    "paddedId": "#0145",
    "fileId": "0145",
    "name": "閃電鳥",
    "nameEn": "Zapdos",
    "nameJa": "サンダー",
    "genus": "電擊寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "electric",
      "flying"
    ],
    "height": 1.6,
    "weight": 52.6,
    "abilities": [
      {
        "name": "壓迫感",
        "desc": "給予對手壓迫感， 大量減少其使用招式的ＰＰ。",
        "isHidden": false
      },
      {
        "name": "靜電",
        "desc": "身上帶有靜電， 有時會令接觸到的對手麻痺。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 90,
      "atk": 90,
      "def": 85,
      "spa": 125,
      "spd": 90,
      "spe": 100,
      "total": 580
    },
    "flavorText": "據說藏身在雷雲中的傳說的寶可夢。能夠隨心所欲地操縱雷電。",
    "rarity": "legendary",
    "captureRate": 3,
    "baseHappiness": 35,
    "eggGroups": [
      "未發現"
    ],
    "evolutionStages": [
      [
        {
          "id": 145,
          "trigger": ""
        }
      ]
    ],
    "image": "./images/pokemon/0145.png",
    "shinyImage": "./images/pokemon/shiny/0145.png"
  },
  {
    "id": 146,
    "paddedId": "#0146",
    "fileId": "0146",
    "name": "火焰鳥",
    "nameEn": "Moltres",
    "nameJa": "ファイヤー",
    "genus": "火焰寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "fire",
      "flying"
    ],
    "height": 2,
    "weight": 60,
    "abilities": [
      {
        "name": "壓迫感",
        "desc": "給予對手壓迫感， 大量減少其使用招式的ＰＰ。",
        "isHidden": false
      },
      {
        "name": "火焰之軀",
        "desc": "有時會讓接觸到自己的 對手陷入灼傷狀態。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 90,
      "atk": 100,
      "def": 90,
      "spa": 125,
      "spd": 85,
      "spe": 90,
      "total": 580
    },
    "flavorText": "傳說的鳥寶可夢之一。據說只要火焰鳥現身，春天就會到來。",
    "rarity": "legendary",
    "captureRate": 3,
    "baseHappiness": 35,
    "eggGroups": [
      "未發現"
    ],
    "evolutionStages": [
      [
        {
          "id": 146,
          "trigger": ""
        }
      ]
    ],
    "image": "./images/pokemon/0146.png",
    "shinyImage": "./images/pokemon/shiny/0146.png"
  },
  {
    "id": 147,
    "paddedId": "#0147",
    "fileId": "0147",
    "name": "迷你龍",
    "nameEn": "Dratini",
    "nameJa": "ミニリュウ",
    "genus": "龍寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "dragon"
    ],
    "height": 1.8,
    "weight": 3.3,
    "abilities": [
      {
        "name": "蛻皮",
        "desc": "透過蛻去身上的皮， 有時會治癒異常狀態。",
        "isHidden": false
      },
      {
        "name": "神奇鱗片",
        "desc": "陷入異常狀態時， 神奇鱗片會發生反應， 防禦會提高。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 41,
      "atk": 64,
      "def": 45,
      "spa": 50,
      "spd": 50,
      "spe": 50,
      "total": 300
    },
    "flavorText": "體型會隨著一次次的蛻皮而不斷變大，是一種充滿生命力的寶可夢。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 35,
    "eggGroups": [
      "水中1",
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 147,
          "trigger": ""
        }
      ],
      [
        {
          "id": 148,
          "trigger": "Lv.30"
        }
      ],
      [
        {
          "id": 149,
          "trigger": "Lv.55"
        }
      ]
    ],
    "image": "./images/pokemon/0147.png",
    "shinyImage": "./images/pokemon/shiny/0147.png"
  },
  {
    "id": 148,
    "paddedId": "#0148",
    "fileId": "0148",
    "name": "哈克龍",
    "nameEn": "Dragonair",
    "nameJa": "ハクリュー",
    "genus": "龍寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "dragon"
    ],
    "height": 4,
    "weight": 16.5,
    "abilities": [
      {
        "name": "蛻皮",
        "desc": "透過蛻去身上的皮， 有時會治癒異常狀態。",
        "isHidden": false
      },
      {
        "name": "神奇鱗片",
        "desc": "陷入異常狀態時， 神奇鱗片會發生反應， 防禦會提高。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 61,
      "atk": 84,
      "def": 65,
      "spa": 70,
      "spd": 70,
      "spe": 70,
      "total": 420
    },
    "flavorText": "水晶一般的珠子裡，似乎蘊含著能夠自由操縱天氣的能力。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 35,
    "eggGroups": [
      "水中1",
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 147,
          "trigger": ""
        }
      ],
      [
        {
          "id": 148,
          "trigger": "Lv.30"
        }
      ],
      [
        {
          "id": 149,
          "trigger": "Lv.55"
        }
      ]
    ],
    "image": "./images/pokemon/0148.png",
    "shinyImage": "./images/pokemon/shiny/0148.png"
  },
  {
    "id": 149,
    "paddedId": "#0149",
    "fileId": "0149",
    "name": "快龍",
    "nameEn": "Dragonite",
    "nameJa": "カイリュー",
    "genus": "龍寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "dragon",
      "flying"
    ],
    "height": 2.2,
    "weight": 210,
    "abilities": [
      {
        "name": "精神力",
        "desc": "靠著經過鍛鍊精神， 不會因對手的攻擊而畏縮。",
        "isHidden": false
      },
      {
        "name": "多重鱗片",
        "desc": "ＨＰ全滿時， 受到的傷害會變少。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 91,
      "atk": 134,
      "def": 95,
      "spa": 100,
      "spd": 100,
      "spe": 80,
      "total": 600
    },
    "flavorText": "據說牠的住處就在廣闊大海的某處。會將遇難的船隻引導到岸邊。",
    "rarity": "pseudo",
    "captureRate": 45,
    "baseHappiness": 35,
    "eggGroups": [
      "水中1",
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 147,
          "trigger": ""
        }
      ],
      [
        {
          "id": 148,
          "trigger": "Lv.30"
        }
      ],
      [
        {
          "id": 149,
          "trigger": "Lv.55"
        }
      ]
    ],
    "image": "./images/pokemon/0149.png",
    "shinyImage": "./images/pokemon/shiny/0149.png"
  },
  {
    "id": 150,
    "paddedId": "#0150",
    "fileId": "0150",
    "name": "超夢",
    "nameEn": "Mewtwo",
    "nameJa": "ミュウツー",
    "genus": "基因寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "psychic"
    ],
    "height": 2,
    "weight": 122,
    "abilities": [
      {
        "name": "壓迫感",
        "desc": "給予對手壓迫感， 大量減少其使用招式的ＰＰ。",
        "isHidden": false
      },
      {
        "name": "緊張感",
        "desc": "讓對手感到緊張， 無法吃樹果。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 106,
      "atk": 110,
      "def": 90,
      "spa": 154,
      "spd": 90,
      "spe": 130,
      "total": 680
    },
    "flavorText": "牠是某位科學家長年累月持續進行可怕的基因研究所誕生的成果。",
    "rarity": "legendary",
    "captureRate": 3,
    "baseHappiness": 0,
    "eggGroups": [
      "未發現"
    ],
    "evolutionStages": [
      [
        {
          "id": 150,
          "trigger": ""
        }
      ]
    ],
    "image": "./images/pokemon/0150.png",
    "shinyImage": "./images/pokemon/shiny/0150.png"
  },
  {
    "id": 151,
    "paddedId": "#0151",
    "fileId": "0151",
    "name": "夢幻",
    "nameEn": "Mew",
    "nameJa": "ミュウ",
    "genus": "新種寶可夢",
    "generation": 1,
    "region": "關都地區",
    "types": [
      "psychic"
    ],
    "height": 0.4,
    "weight": 4,
    "abilities": [
      {
        "name": "同步",
        "desc": "將自己的中毒、麻痺或 灼傷狀態傳染給對手。",
        "isHidden": false
      }
    ],
    "stats": {
      "hp": 100,
      "atk": 100,
      "def": 100,
      "spa": 100,
      "spd": 100,
      "spe": 100,
      "total": 600
    },
    "flavorText": "因為能使用所有的招式，所以有很多學者認為牠是寶可夢的祖先。",
    "rarity": "mythical",
    "captureRate": 45,
    "baseHappiness": 100,
    "eggGroups": [
      "未發現"
    ],
    "evolutionStages": [
      [
        {
          "id": 151,
          "trigger": ""
        }
      ]
    ],
    "image": "./images/pokemon/0151.png",
    "shinyImage": "./images/pokemon/shiny/0151.png"
  },
  {
    "id": 172,
    "paddedId": "#0172",
    "fileId": "0172",
    "name": "皮丘",
    "nameEn": "Pichu",
    "nameJa": "ピチュー",
    "genus": "小鼠寶可夢",
    "generation": 2,
    "region": "城都地區",
    "types": [
      "electric"
    ],
    "height": 0.3,
    "weight": 2,
    "abilities": [
      {
        "name": "靜電",
        "desc": "身上帶有靜電， 有時會令接觸到的對手麻痺。",
        "isHidden": false
      },
      {
        "name": "避雷針",
        "desc": "將電屬性的招式吸引到自己身上， 不但不會受到傷害，反而會提高特攻。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 20,
      "atk": 40,
      "def": 15,
      "spa": 35,
      "spd": 35,
      "spe": 60,
      "total": 205
    },
    "flavorText": "還不擅長蓄電。驚訝或是發笑的時候就會不由自主地放電。",
    "rarity": "standard",
    "captureRate": 190,
    "baseHappiness": 70,
    "eggGroups": [
      "未發現"
    ],
    "evolutionStages": [
      [
        {
          "id": 172,
          "trigger": ""
        }
      ],
      [
        {
          "id": 25,
          "trigger": "高親密度"
        }
      ],
      [
        {
          "id": 26,
          "trigger": "雷之石"
        }
      ]
    ],
    "image": "./images/pokemon/0172.png",
    "shinyImage": "./images/pokemon/shiny/0172.png"
  },
  {
    "id": 196,
    "paddedId": "#0196",
    "fileId": "0196",
    "name": "太陽伊布",
    "nameEn": "Espeon",
    "nameJa": "エーフィ",
    "genus": "太陽寶可夢",
    "generation": 2,
    "region": "城都地區",
    "types": [
      "psychic"
    ],
    "height": 0.9,
    "weight": 26.5,
    "abilities": [
      {
        "name": "同步",
        "desc": "將自己的中毒、麻痺或 灼傷狀態傳染給對手。",
        "isHidden": false
      },
      {
        "name": "魔法鏡",
        "desc": "可不受到由對手使出的 變化類招式所影響，並將其反彈。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 65,
      "atk": 65,
      "def": 60,
      "spa": 130,
      "spd": 95,
      "spe": 110,
      "total": 525
    },
    "flavorText": "會用全身上下的細毛來感受空氣的流動，預測敵人的想法和天氣。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "陸上"
    ],
    "evolutionStages": [
      [
        {
          "id": 133,
          "trigger": ""
        }
      ],
      [
        {
          "id": 134,
          "trigger": "水之石"
        },
        {
          "id": 135,
          "trigger": "雷之石"
        },
        {
          "id": 136,
          "trigger": "火之石"
        },
        {
          "id": 196,
          "trigger": "親密度 (白天)"
        },
        {
          "id": 197,
          "trigger": "親密度 (夜晚)"
        },
        {
          "id": 470,
          "trigger": "特定地點升級"
        },
        {
          "id": 471,
          "trigger": "特定地點升級"
        },
        {
          "id": 700,
          "trigger": "妖精招式 + 友好度"
        }
      ]
    ],
    "image": "./images/pokemon/0196.png",
    "shinyImage": "./images/pokemon/shiny/0196.png"
  },
  {
    "id": 197,
    "paddedId": "#0197",
    "fileId": "0197",
    "name": "月亮伊布",
    "nameEn": "Umbreon",
    "nameJa": "ブラッキー",
    "genus": "月光寶可夢",
    "generation": 2,
    "region": "城都地區",
    "types": [
      "dark"
    ],
    "height": 1,
    "weight": 27,
    "abilities": [
      {
        "name": "同步",
        "desc": "將自己的中毒、麻痺或 灼傷狀態傳染給對手。",
        "isHidden": false
      },
      {
        "name": "精神力",
        "desc": "靠著經過鍛鍊精神， 不會因對手的攻擊而畏縮。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 95,
      "atk": 65,
      "def": 110,
      "spa": 60,
      "spd": 130,
      "spe": 65,
      "total": 525
    },
    "flavorText": "月光改變了伊布的基因。會潛伏在黑暗中等待獵物。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 35,
    "eggGroups": [
      "陸上"
    ],
    "evolutionStages": [
      [
        {
          "id": 133,
          "trigger": ""
        }
      ],
      [
        {
          "id": 134,
          "trigger": "水之石"
        },
        {
          "id": 135,
          "trigger": "雷之石"
        },
        {
          "id": 136,
          "trigger": "火之石"
        },
        {
          "id": 196,
          "trigger": "親密度 (白天)"
        },
        {
          "id": 197,
          "trigger": "親密度 (夜晚)"
        },
        {
          "id": 470,
          "trigger": "特定地點升級"
        },
        {
          "id": 471,
          "trigger": "特定地點升級"
        },
        {
          "id": 700,
          "trigger": "妖精招式 + 友好度"
        }
      ]
    ],
    "image": "./images/pokemon/0197.png",
    "shinyImage": "./images/pokemon/shiny/0197.png"
  },
  {
    "id": 212,
    "paddedId": "#0212",
    "fileId": "0212",
    "name": "巨鉗螳螂",
    "nameEn": "Scizor",
    "nameJa": "ハッサム",
    "genus": "鉗子寶可夢",
    "generation": 2,
    "region": "城都地區",
    "types": [
      "bug",
      "steel"
    ],
    "height": 1.8,
    "weight": 118,
    "abilities": [
      {
        "name": "蟲之預感",
        "desc": "ＨＰ減少的時候， 蟲屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "技術高手",
        "desc": "可讓威力低的招式 提高威力來進行攻擊。",
        "isHidden": false
      },
      {
        "name": "輕金屬",
        "desc": "自己的重量會減半。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 70,
      "atk": 130,
      "def": 100,
      "spa": 55,
      "spd": 80,
      "spe": 65,
      "total": 500
    },
    "flavorText": "擁有鋼鐵般的身軀。會舉起帶有眼珠花紋的鉗子威嚇對手。",
    "rarity": "standard",
    "captureRate": 25,
    "baseHappiness": 70,
    "eggGroups": [
      "蟲"
    ],
    "evolutionStages": [
      [
        {
          "id": 123,
          "trigger": ""
        }
      ],
      [
        {
          "id": 212,
          "trigger": "攜帶金屬膜連線交換"
        }
      ]
    ],
    "image": "./images/pokemon/0212.png",
    "shinyImage": "./images/pokemon/shiny/0212.png"
  },
  {
    "id": 228,
    "paddedId": "#0228",
    "fileId": "0228",
    "name": "戴魯比",
    "nameEn": "Houndour",
    "nameJa": "デルビル",
    "genus": "陰暗寶可夢",
    "generation": 2,
    "region": "城都地區",
    "types": [
      "dark",
      "fire"
    ],
    "height": 0.6,
    "weight": 10.8,
    "abilities": [
      {
        "name": "早起",
        "desc": "即使陷入睡眠狀態， 也能以２倍的速度提早醒來。",
        "isHidden": false
      },
      {
        "name": "引火",
        "desc": "受到火屬性的招式攻擊時， 吸收火焰，讓自己使出的 火屬性招式變強。",
        "isHidden": false
      },
      {
        "name": "緊張感",
        "desc": "讓對手感到緊張， 無法吃樹果。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 45,
      "atk": 60,
      "def": 30,
      "spa": 80,
      "spd": 50,
      "spe": 65,
      "total": 330
    },
    "flavorText": "會在黎明時分用響徹附近一帶的嚇人長嚎來宣示牠們自己的地盤。",
    "rarity": "standard",
    "captureRate": 120,
    "baseHappiness": 35,
    "eggGroups": [
      "陸上"
    ],
    "evolutionStages": [
      [
        {
          "id": 228,
          "trigger": ""
        }
      ],
      [
        {
          "id": 229,
          "trigger": "Lv.24"
        }
      ]
    ],
    "image": "./images/pokemon/0228.png",
    "shinyImage": "./images/pokemon/shiny/0228.png"
  },
  {
    "id": 229,
    "paddedId": "#0229",
    "fileId": "0229",
    "name": "黑魯加",
    "nameEn": "Houndoom",
    "nameJa": "ヘルガー",
    "genus": "陰暗寶可夢",
    "generation": 2,
    "region": "城都地區",
    "types": [
      "dark",
      "fire"
    ],
    "height": 1.4,
    "weight": 35,
    "abilities": [
      {
        "name": "早起",
        "desc": "即使陷入睡眠狀態， 也能以２倍的速度提早醒來。",
        "isHidden": false
      },
      {
        "name": "引火",
        "desc": "受到火屬性的招式攻擊時， 吸收火焰，讓自己使出的 火屬性招式變強。",
        "isHidden": false
      },
      {
        "name": "緊張感",
        "desc": "讓對手感到緊張， 無法吃樹果。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 75,
      "atk": 90,
      "def": 50,
      "spa": 110,
      "spd": 80,
      "spe": 95,
      "total": 500
    },
    "flavorText": "憤怒時從嘴裡噴出的火焰中還混合著毒素，被灼傷就會永遠疼痛不止。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 35,
    "eggGroups": [
      "陸上"
    ],
    "evolutionStages": [
      [
        {
          "id": 228,
          "trigger": ""
        }
      ],
      [
        {
          "id": 229,
          "trigger": "Lv.24"
        }
      ]
    ],
    "image": "./images/pokemon/0229.png",
    "shinyImage": "./images/pokemon/shiny/0229.png"
  },
  {
    "id": 246,
    "paddedId": "#0246",
    "fileId": "0246",
    "name": "幼基拉斯",
    "nameEn": "Larvitar",
    "nameJa": "ヨーギラス",
    "genus": "岩石膚寶可夢",
    "generation": 2,
    "region": "城都地區",
    "types": [
      "rock",
      "ground"
    ],
    "height": 0.6,
    "weight": 72,
    "abilities": [
      {
        "name": "毅力",
        "desc": "陷入異常狀態時， 會拿出毅力， 攻擊會提高。",
        "isHidden": false
      },
      {
        "name": "沙隱",
        "desc": "在沙暴中 閃避率會提高。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 50,
      "atk": 64,
      "def": 50,
      "spa": 45,
      "spd": 50,
      "spe": 41,
      "total": 300
    },
    "flavorText": "靠吃泥土維生。吃掉一座大山後，就會為了成長而開始沉睡。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 35,
    "eggGroups": [
      "怪獸"
    ],
    "evolutionStages": [
      [
        {
          "id": 246,
          "trigger": ""
        }
      ],
      [
        {
          "id": 247,
          "trigger": "Lv.30"
        }
      ],
      [
        {
          "id": 248,
          "trigger": "Lv.55"
        }
      ]
    ],
    "image": "./images/pokemon/0246.png",
    "shinyImage": "./images/pokemon/shiny/0246.png"
  },
  {
    "id": 247,
    "paddedId": "#0247",
    "fileId": "0247",
    "name": "沙基拉斯",
    "nameEn": "Pupitar",
    "nameJa": "サナギラス",
    "genus": "子彈寶可夢",
    "generation": 2,
    "region": "城都地區",
    "types": [
      "rock",
      "ground"
    ],
    "height": 1.2,
    "weight": 152,
    "abilities": [
      {
        "name": "蛻皮",
        "desc": "透過蛻去身上的皮， 有時會治癒異常狀態。",
        "isHidden": false
      }
    ],
    "stats": {
      "hp": 70,
      "atk": 84,
      "def": 70,
      "spa": 65,
      "spd": 70,
      "spe": 51,
      "total": 410
    },
    "flavorText": "身體像岩盤一樣堅硬。會噴射壓縮氣體，如同火箭一般地飛出去。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 35,
    "eggGroups": [
      "怪獸"
    ],
    "evolutionStages": [
      [
        {
          "id": 246,
          "trigger": ""
        }
      ],
      [
        {
          "id": 247,
          "trigger": "Lv.30"
        }
      ],
      [
        {
          "id": 248,
          "trigger": "Lv.55"
        }
      ]
    ],
    "image": "./images/pokemon/0247.png",
    "shinyImage": "./images/pokemon/shiny/0247.png"
  },
  {
    "id": 248,
    "paddedId": "#0248",
    "fileId": "0248",
    "name": "班基拉斯",
    "nameEn": "Tyranitar",
    "nameJa": "バンギラス",
    "genus": "鎧甲寶可夢",
    "generation": 2,
    "region": "城都地區",
    "types": [
      "rock",
      "dark"
    ],
    "height": 2,
    "weight": 202,
    "abilities": [
      {
        "name": "揚沙",
        "desc": "出場時， 會把天氣變為沙暴。",
        "isHidden": false
      },
      {
        "name": "緊張感",
        "desc": "讓對手感到緊張， 無法吃樹果。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 100,
      "atk": 134,
      "def": 110,
      "spa": 95,
      "spd": 100,
      "spe": 61,
      "total": 600
    },
    "flavorText": "如果班基拉斯發狂，就會導致山崩地裂，河流填平，連地圖都必須重新繪製。",
    "rarity": "pseudo",
    "captureRate": 45,
    "baseHappiness": 35,
    "eggGroups": [
      "怪獸"
    ],
    "evolutionStages": [
      [
        {
          "id": 246,
          "trigger": ""
        }
      ],
      [
        {
          "id": 247,
          "trigger": "Lv.30"
        }
      ],
      [
        {
          "id": 248,
          "trigger": "Lv.55"
        }
      ]
    ],
    "image": "./images/pokemon/0248.png",
    "shinyImage": "./images/pokemon/shiny/0248.png"
  },
  {
    "id": 249,
    "paddedId": "#0249",
    "fileId": "0249",
    "name": "洛奇亞",
    "nameEn": "Lugia",
    "nameJa": "ルギア",
    "genus": "潛水寶可夢",
    "generation": 2,
    "region": "城都地區",
    "types": [
      "psychic",
      "flying"
    ],
    "height": 5.2,
    "weight": 216,
    "abilities": [
      {
        "name": "壓迫感",
        "desc": "給予對手壓迫感， 大量減少其使用招式的ＰＰ。",
        "isHidden": false
      },
      {
        "name": "多重鱗片",
        "desc": "ＨＰ全滿時， 受到的傷害會變少。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 106,
      "atk": 90,
      "def": 130,
      "spa": 90,
      "spd": 154,
      "spe": 110,
      "total": 680
    },
    "flavorText": "沉睡在很深的海溝底部。據說洛奇亞一旦揮動翅膀，就會引起長達４０天的暴風雨。",
    "rarity": "legendary",
    "captureRate": 3,
    "baseHappiness": 0,
    "eggGroups": [
      "未發現"
    ],
    "evolutionStages": [
      [
        {
          "id": 249,
          "trigger": ""
        }
      ]
    ],
    "image": "./images/pokemon/0249.png",
    "shinyImage": "./images/pokemon/shiny/0249.png"
  },
  {
    "id": 250,
    "paddedId": "#0250",
    "fileId": "0250",
    "name": "鳳王",
    "nameEn": "Ho-Oh",
    "nameJa": "ホウオウ",
    "genus": "虹色寶可夢",
    "generation": 2,
    "region": "城都地區",
    "types": [
      "fire",
      "flying"
    ],
    "height": 3.8,
    "weight": 199,
    "abilities": [
      {
        "name": "壓迫感",
        "desc": "給予對手壓迫感， 大量減少其使用招式的ＰＰ。",
        "isHidden": false
      },
      {
        "name": "再生力",
        "desc": "退回同行隊伍後， ＨＰ會少量回復。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 106,
      "atk": 130,
      "def": 90,
      "spa": 110,
      "spd": 154,
      "spe": 90,
      "total": 680
    },
    "flavorText": "擁有七彩翅膀。據說看見鳳王的人，必定能得到永遠的幸福。",
    "rarity": "legendary",
    "captureRate": 3,
    "baseHappiness": 0,
    "eggGroups": [
      "未發現"
    ],
    "evolutionStages": [
      [
        {
          "id": 250,
          "trigger": ""
        }
      ]
    ],
    "image": "./images/pokemon/0250.png",
    "shinyImage": "./images/pokemon/shiny/0250.png"
  },
  {
    "id": 251,
    "paddedId": "#0251",
    "fileId": "0251",
    "name": "時拉比",
    "nameEn": "Celebi",
    "nameJa": "セレビィ",
    "genus": "時空穿越寶可夢",
    "generation": 2,
    "region": "城都地區",
    "types": [
      "psychic",
      "grass"
    ],
    "height": 0.6,
    "weight": 5,
    "abilities": [
      {
        "name": "自然回復",
        "desc": "異常狀態會在 離場後治癒。",
        "isHidden": false
      }
    ],
    "stats": {
      "hp": 100,
      "atk": 100,
      "def": 100,
      "spa": 100,
      "spd": 100,
      "spe": 100,
      "total": 600
    },
    "flavorText": "能夠使用穿越時光的力量。據說只會在和平的時代出現。",
    "rarity": "mythical",
    "captureRate": 45,
    "baseHappiness": 100,
    "eggGroups": [
      "未發現"
    ],
    "evolutionStages": [
      [
        {
          "id": 251,
          "trigger": ""
        }
      ]
    ],
    "image": "./images/pokemon/0251.png",
    "shinyImage": "./images/pokemon/shiny/0251.png"
  },
  {
    "id": 252,
    "paddedId": "#0252",
    "fileId": "0252",
    "name": "木守宮",
    "nameEn": "Treecko",
    "nameJa": "キモリ",
    "genus": "林蜥寶可夢",
    "generation": 3,
    "region": "豐緣地區",
    "types": [
      "grass"
    ],
    "height": 0.5,
    "weight": 5,
    "abilities": [
      {
        "name": "茂盛",
        "desc": "ＨＰ減少的時候， 草屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "輕裝",
        "desc": "失去所持有的道具時， 速度會提高。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 40,
      "atk": 45,
      "def": 35,
      "spa": 65,
      "spd": 55,
      "spe": 70,
      "total": 310
    },
    "flavorText": "在垂直的牆壁上也能輕快地攀爬。會用尾巴感知空氣的濕度，以此來判斷明天的天氣。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "怪獸",
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 252,
          "trigger": ""
        }
      ],
      [
        {
          "id": 253,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 254,
          "trigger": "Lv.36"
        }
      ]
    ],
    "image": "./images/pokemon/0252.png",
    "shinyImage": "./images/pokemon/shiny/0252.png"
  },
  {
    "id": 253,
    "paddedId": "#0253",
    "fileId": "0253",
    "name": "森林蜥蜴",
    "nameEn": "Grovyle",
    "nameJa": "ジュプトル",
    "genus": "林蜥寶可夢",
    "generation": 3,
    "region": "豐緣地區",
    "types": [
      "grass"
    ],
    "height": 0.9,
    "weight": 21.6,
    "abilities": [
      {
        "name": "茂盛",
        "desc": "ＨＰ減少的時候， 草屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "輕裝",
        "desc": "失去所持有的道具時， 速度會提高。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 50,
      "atk": 65,
      "def": 45,
      "spa": 85,
      "spd": 65,
      "spe": 95,
      "total": 405
    },
    "flavorText": "會在大樹的枝頭間輕巧地跳躍移動。爆發力十分驚人。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "怪獸",
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 252,
          "trigger": ""
        }
      ],
      [
        {
          "id": 253,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 254,
          "trigger": "Lv.36"
        }
      ]
    ],
    "image": "./images/pokemon/0253.png",
    "shinyImage": "./images/pokemon/shiny/0253.png"
  },
  {
    "id": 254,
    "paddedId": "#0254",
    "fileId": "0254",
    "name": "蜥蜴王",
    "nameEn": "Sceptile",
    "nameJa": "ジュカイン",
    "genus": "密林寶可夢",
    "generation": 3,
    "region": "豐緣地區",
    "types": [
      "grass"
    ],
    "height": 1.7,
    "weight": 52.2,
    "abilities": [
      {
        "name": "茂盛",
        "desc": "ＨＰ減少的時候， 草屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "輕裝",
        "desc": "失去所持有的道具時， 速度會提高。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 70,
      "atk": 85,
      "def": 65,
      "spa": 105,
      "spd": 85,
      "spe": 120,
      "total": 530
    },
    "flavorText": "長在手臂上的葉子鋒利如刀。會在枝頭間輕巧地跳躍移動，飛撲襲擊敵人。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "怪獸",
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 252,
          "trigger": ""
        }
      ],
      [
        {
          "id": 253,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 254,
          "trigger": "Lv.36"
        }
      ]
    ],
    "image": "./images/pokemon/0254.png",
    "shinyImage": "./images/pokemon/shiny/0254.png"
  },
  {
    "id": 255,
    "paddedId": "#0255",
    "fileId": "0255",
    "name": "火稚雞",
    "nameEn": "Torchic",
    "nameJa": "アチャモ",
    "genus": "雛雞寶可夢",
    "generation": 3,
    "region": "豐緣地區",
    "types": [
      "fire"
    ],
    "height": 0.4,
    "weight": 2.5,
    "abilities": [
      {
        "name": "猛火",
        "desc": "ＨＰ減少的時候， 火屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "加速",
        "desc": "每一回合速度會變快。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 45,
      "atk": 60,
      "def": 40,
      "spa": 70,
      "spd": 50,
      "spe": 45,
      "total": 310
    },
    "flavorText": "肚子裡有燃燒著火焰的囊袋，抱在懷裡就像熱水袋一樣溫暖。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "陸上"
    ],
    "evolutionStages": [
      [
        {
          "id": 255,
          "trigger": ""
        }
      ],
      [
        {
          "id": 256,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 257,
          "trigger": "Lv.36"
        }
      ]
    ],
    "image": "./images/pokemon/0255.png",
    "shinyImage": "./images/pokemon/shiny/0255.png"
  },
  {
    "id": 256,
    "paddedId": "#0256",
    "fileId": "0256",
    "name": "力壯雞",
    "nameEn": "Combusken",
    "nameJa": "ワカシャモ",
    "genus": "幼雞寶可夢",
    "generation": 3,
    "region": "豐緣地區",
    "types": [
      "fire",
      "fighting"
    ],
    "height": 0.9,
    "weight": 19.5,
    "abilities": [
      {
        "name": "猛火",
        "desc": "ＨＰ減少的時候， 火屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "加速",
        "desc": "每一回合速度會變快。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 60,
      "atk": 85,
      "def": 60,
      "spa": 85,
      "spd": 60,
      "spe": 55,
      "total": 405
    },
    "flavorText": "戰鬥時體內的火焰會熊熊燃燒。踢腿極具破壞力。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "陸上"
    ],
    "evolutionStages": [
      [
        {
          "id": 255,
          "trigger": ""
        }
      ],
      [
        {
          "id": 256,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 257,
          "trigger": "Lv.36"
        }
      ]
    ],
    "image": "./images/pokemon/0256.png",
    "shinyImage": "./images/pokemon/shiny/0256.png"
  },
  {
    "id": 257,
    "paddedId": "#0257",
    "fileId": "0257",
    "name": "火焰雞",
    "nameEn": "Blaziken",
    "nameJa": "バシャーモ",
    "genus": "猛火寶可夢",
    "generation": 3,
    "region": "豐緣地區",
    "types": [
      "fire",
      "fighting"
    ],
    "height": 1.9,
    "weight": 52,
    "abilities": [
      {
        "name": "猛火",
        "desc": "ＨＰ減少的時候， 火屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "加速",
        "desc": "每一回合速度會變快。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 80,
      "atk": 120,
      "def": 70,
      "spa": 110,
      "spd": 70,
      "spe": 80,
      "total": 530
    },
    "flavorText": "有著能躍過３０層大樓的跳躍力。會用火焰拳將對手燒成灰燼。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "陸上"
    ],
    "evolutionStages": [
      [
        {
          "id": 255,
          "trigger": ""
        }
      ],
      [
        {
          "id": 256,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 257,
          "trigger": "Lv.36"
        }
      ]
    ],
    "image": "./images/pokemon/0257.png",
    "shinyImage": "./images/pokemon/shiny/0257.png"
  },
  {
    "id": 258,
    "paddedId": "#0258",
    "fileId": "0258",
    "name": "水躍魚",
    "nameEn": "Mudkip",
    "nameJa": "ミズゴロウ",
    "genus": "沼魚寶可夢",
    "generation": 3,
    "region": "豐緣地區",
    "types": [
      "water"
    ],
    "height": 0.4,
    "weight": 7.6,
    "abilities": [
      {
        "name": "激流",
        "desc": "ＨＰ減少的時候， 水屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "濕氣",
        "desc": "透過把周圍都弄濕， 使誰都無法使用自爆等爆炸類的招式。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 50,
      "atk": 70,
      "def": 50,
      "spa": 50,
      "spd": 50,
      "spe": 40,
      "total": 310
    },
    "flavorText": "如果用大大的尾鰭划水，速度就會快速提升。身體雖小卻很有力氣。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "怪獸",
      "水中1"
    ],
    "evolutionStages": [
      [
        {
          "id": 258,
          "trigger": ""
        }
      ],
      [
        {
          "id": 259,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 260,
          "trigger": "Lv.36"
        }
      ]
    ],
    "image": "./images/pokemon/0258.png",
    "shinyImage": "./images/pokemon/shiny/0258.png"
  },
  {
    "id": 259,
    "paddedId": "#0259",
    "fileId": "0259",
    "name": "沼躍魚",
    "nameEn": "Marshtomp",
    "nameJa": "ヌマクロー",
    "genus": "沼魚寶可夢",
    "generation": 3,
    "region": "豐緣地區",
    "types": [
      "water",
      "ground"
    ],
    "height": 0.7,
    "weight": 28,
    "abilities": [
      {
        "name": "激流",
        "desc": "ＨＰ減少的時候， 水屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "濕氣",
        "desc": "透過把周圍都弄濕， 使誰都無法使用自爆等爆炸類的招式。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 70,
      "atk": 85,
      "def": 70,
      "spa": 60,
      "spd": 70,
      "spe": 50,
      "total": 405
    },
    "flavorText": "在泥濘的地上更能發揮真本事。會把無法動彈的對手一口氣逼入絕境。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "怪獸",
      "水中1"
    ],
    "evolutionStages": [
      [
        {
          "id": 258,
          "trigger": ""
        }
      ],
      [
        {
          "id": 259,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 260,
          "trigger": "Lv.36"
        }
      ]
    ],
    "image": "./images/pokemon/0259.png",
    "shinyImage": "./images/pokemon/shiny/0259.png"
  },
  {
    "id": 260,
    "paddedId": "#0260",
    "fileId": "0260",
    "name": "巨沼怪",
    "nameEn": "Swampert",
    "nameJa": "ラグラージ",
    "genus": "沼魚寶可夢",
    "generation": 3,
    "region": "豐緣地區",
    "types": [
      "water",
      "ground"
    ],
    "height": 1.5,
    "weight": 81.9,
    "abilities": [
      {
        "name": "激流",
        "desc": "ＨＰ減少的時候， 水屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "濕氣",
        "desc": "透過把周圍都弄濕， 使誰都無法使用自爆等爆炸類的招式。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 100,
      "atk": 110,
      "def": 90,
      "spa": 85,
      "spd": 90,
      "spe": 60,
      "total": 535
    },
    "flavorText": "雙臂堅硬如岩石，只要揮一下就能擊倒對手。會在美麗的沙灘築巢。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "怪獸",
      "水中1"
    ],
    "evolutionStages": [
      [
        {
          "id": 258,
          "trigger": ""
        }
      ],
      [
        {
          "id": 259,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 260,
          "trigger": "Lv.36"
        }
      ]
    ],
    "image": "./images/pokemon/0260.png",
    "shinyImage": "./images/pokemon/shiny/0260.png"
  },
  {
    "id": 280,
    "paddedId": "#0280",
    "fileId": "0280",
    "name": "拉魯拉絲",
    "nameEn": "Ralts",
    "nameJa": "ラルトス",
    "genus": "心情寶可夢",
    "generation": 3,
    "region": "豐緣地區",
    "types": [
      "psychic",
      "fairy"
    ],
    "height": 0.4,
    "weight": 6.6,
    "abilities": [
      {
        "name": "同步",
        "desc": "將自己的中毒、麻痺或 灼傷狀態傳染給對手。",
        "isHidden": false
      },
      {
        "name": "複製",
        "desc": "出場時，複製對手的特性， 變為與之相同的特性。",
        "isHidden": false
      },
      {
        "name": "心靈感應",
        "desc": "預測我方的攻擊， 並閃避其招式。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 28,
      "atk": 25,
      "def": 25,
      "spa": 45,
      "spd": 35,
      "spe": 40,
      "total": 198
    },
    "flavorText": "用紅色的角感知到人和寶可夢的溫情後，全身也會變得有點暖暖的。",
    "rarity": "standard",
    "captureRate": 235,
    "baseHappiness": 35,
    "eggGroups": [
      "人形",
      "不定形"
    ],
    "evolutionStages": [
      [
        {
          "id": 280,
          "trigger": ""
        }
      ],
      [
        {
          "id": 281,
          "trigger": "Lv.20"
        }
      ],
      [
        {
          "id": 282,
          "trigger": "Lv.30"
        },
        {
          "id": 475,
          "trigger": "覺醒之石"
        }
      ]
    ],
    "image": "./images/pokemon/0280.png",
    "shinyImage": "./images/pokemon/shiny/0280.png"
  },
  {
    "id": 281,
    "paddedId": "#0281",
    "fileId": "0281",
    "name": "奇魯莉安",
    "nameEn": "Kirlia",
    "nameJa": "キルリア",
    "genus": "感情寶可夢",
    "generation": 3,
    "region": "豐緣地區",
    "types": [
      "psychic",
      "fairy"
    ],
    "height": 0.8,
    "weight": 20.2,
    "abilities": [
      {
        "name": "同步",
        "desc": "將自己的中毒、麻痺或 灼傷狀態傳染給對手。",
        "isHidden": false
      },
      {
        "name": "複製",
        "desc": "出場時，複製對手的特性， 變為與之相同的特性。",
        "isHidden": false
      },
      {
        "name": "心靈感應",
        "desc": "預測我方的攻擊， 並閃避其招式。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 38,
      "atk": 35,
      "def": 35,
      "spa": 65,
      "spd": 55,
      "spe": 50,
      "total": 278
    },
    "flavorText": "訓練家開朗的情緒是牠的精神力量源泉。開心時會轉圈跳舞。",
    "rarity": "standard",
    "captureRate": 120,
    "baseHappiness": 35,
    "eggGroups": [
      "人形",
      "不定形"
    ],
    "evolutionStages": [
      [
        {
          "id": 280,
          "trigger": ""
        }
      ],
      [
        {
          "id": 281,
          "trigger": "Lv.20"
        }
      ],
      [
        {
          "id": 282,
          "trigger": "Lv.30"
        },
        {
          "id": 475,
          "trigger": "覺醒之石"
        }
      ]
    ],
    "image": "./images/pokemon/0281.png",
    "shinyImage": "./images/pokemon/shiny/0281.png"
  },
  {
    "id": 282,
    "paddedId": "#0282",
    "fileId": "0282",
    "name": "沙奈朵",
    "nameEn": "Gardevoir",
    "nameJa": "サーナイト",
    "genus": "包容寶可夢",
    "generation": 3,
    "region": "豐緣地區",
    "types": [
      "psychic",
      "fairy"
    ],
    "height": 1.6,
    "weight": 48.4,
    "abilities": [
      {
        "name": "同步",
        "desc": "將自己的中毒、麻痺或 灼傷狀態傳染給對手。",
        "isHidden": false
      },
      {
        "name": "複製",
        "desc": "出場時，複製對手的特性， 變為與之相同的特性。",
        "isHidden": false
      },
      {
        "name": "心靈感應",
        "desc": "預測我方的攻擊， 並閃避其招式。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 68,
      "atk": 65,
      "def": 65,
      "spa": 125,
      "spd": 115,
      "spe": 80,
      "total": 518
    },
    "flavorText": "有著預知未來的能力。在保護訓練家的時候，會發揮出最強的力量。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 35,
    "eggGroups": [
      "人形",
      "不定形"
    ],
    "evolutionStages": [
      [
        {
          "id": 280,
          "trigger": ""
        }
      ],
      [
        {
          "id": 281,
          "trigger": "Lv.20"
        }
      ],
      [
        {
          "id": 282,
          "trigger": "Lv.30"
        },
        {
          "id": 475,
          "trigger": "覺醒之石"
        }
      ]
    ],
    "image": "./images/pokemon/0282.png",
    "shinyImage": "./images/pokemon/shiny/0282.png"
  },
  {
    "id": 374,
    "paddedId": "#0374",
    "fileId": "0374",
    "name": "鐵啞鈴",
    "nameEn": "Beldum",
    "nameJa": "ダンバル",
    "genus": "鐵球寶可夢",
    "generation": 3,
    "region": "豐緣地區",
    "types": [
      "steel",
      "psychic"
    ],
    "height": 0.6,
    "weight": 95.2,
    "abilities": [
      {
        "name": "恆淨之軀",
        "desc": "不會因對手的招式或特性 而被降低能力。",
        "isHidden": false
      },
      {
        "name": "輕金屬",
        "desc": "自己的重量會減半。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 40,
      "atk": 55,
      "def": 80,
      "spa": 35,
      "spd": 60,
      "spe": 30,
      "total": 300
    },
    "flavorText": "透過磁力的波長和夥伴交流。成群的鐵啞鈴會有條不紊地行動。",
    "rarity": "standard",
    "captureRate": 3,
    "baseHappiness": 35,
    "eggGroups": [
      "礦物"
    ],
    "evolutionStages": [
      [
        {
          "id": 374,
          "trigger": ""
        }
      ],
      [
        {
          "id": 375,
          "trigger": "Lv.20"
        }
      ],
      [
        {
          "id": 376,
          "trigger": "Lv.45"
        }
      ]
    ],
    "image": "./images/pokemon/0374.png",
    "shinyImage": "./images/pokemon/shiny/0374.png"
  },
  {
    "id": 375,
    "paddedId": "#0375",
    "fileId": "0375",
    "name": "金屬怪",
    "nameEn": "Metang",
    "nameJa": "メタング",
    "genus": "鐵爪寶可夢",
    "generation": 3,
    "region": "豐緣地區",
    "types": [
      "steel",
      "psychic"
    ],
    "height": 1.2,
    "weight": 202.5,
    "abilities": [
      {
        "name": "恆淨之軀",
        "desc": "不會因對手的招式或特性 而被降低能力。",
        "isHidden": false
      },
      {
        "name": "輕金屬",
        "desc": "自己的重量會減半。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 60,
      "atk": 75,
      "def": 100,
      "spa": 55,
      "spd": 80,
      "spe": 50,
      "total": 420
    },
    "flavorText": "由２隻鐵啞鈴組合而成。鋼鐵的身軀即使和噴射機相撞也不會受傷。",
    "rarity": "standard",
    "captureRate": 3,
    "baseHappiness": 35,
    "eggGroups": [
      "礦物"
    ],
    "evolutionStages": [
      [
        {
          "id": 374,
          "trigger": ""
        }
      ],
      [
        {
          "id": 375,
          "trigger": "Lv.20"
        }
      ],
      [
        {
          "id": 376,
          "trigger": "Lv.45"
        }
      ]
    ],
    "image": "./images/pokemon/0375.png",
    "shinyImage": "./images/pokemon/shiny/0375.png"
  },
  {
    "id": 376,
    "paddedId": "#0376",
    "fileId": "0376",
    "name": "巨金怪",
    "nameEn": "Metagross",
    "nameJa": "メタグロス",
    "genus": "鐵足寶可夢",
    "generation": 3,
    "region": "豐緣地區",
    "types": [
      "steel",
      "psychic"
    ],
    "height": 1.6,
    "weight": 550,
    "abilities": [
      {
        "name": "恆淨之軀",
        "desc": "不會因對手的招式或特性 而被降低能力。",
        "isHidden": false
      },
      {
        "name": "輕金屬",
        "desc": "自己的重量會減半。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 80,
      "atk": 135,
      "def": 130,
      "spa": 95,
      "spd": 90,
      "spe": 70,
      "total": 600
    },
    "flavorText": "由金屬怪組合而成。擁有４個大腦的巨金怪有著堪比超級電腦的智能。",
    "rarity": "pseudo",
    "captureRate": 3,
    "baseHappiness": 35,
    "eggGroups": [
      "礦物"
    ],
    "evolutionStages": [
      [
        {
          "id": 374,
          "trigger": ""
        }
      ],
      [
        {
          "id": 375,
          "trigger": "Lv.20"
        }
      ],
      [
        {
          "id": 376,
          "trigger": "Lv.45"
        }
      ]
    ],
    "image": "./images/pokemon/0376.png",
    "shinyImage": "./images/pokemon/shiny/0376.png"
  },
  {
    "id": 384,
    "paddedId": "#0384",
    "fileId": "0384",
    "name": "烈空坐",
    "nameEn": "Rayquaza",
    "nameJa": "レックウザ",
    "genus": "天空寶可夢",
    "generation": 3,
    "region": "豐緣地區",
    "types": [
      "dragon",
      "flying"
    ],
    "height": 7,
    "weight": 206.5,
    "abilities": [
      {
        "name": "氣閘",
        "desc": "所有天氣的影響都會消失。",
        "isHidden": false
      }
    ],
    "stats": {
      "hp": 105,
      "atk": 150,
      "def": 90,
      "spa": 150,
      "spd": 90,
      "spe": 95,
      "total": 680
    },
    "flavorText": "因為棲息在遠比雲層更高的臭氧層，從地面無法看見牠的樣子。",
    "rarity": "legendary",
    "captureRate": 45,
    "baseHappiness": 0,
    "eggGroups": [
      "未發現"
    ],
    "evolutionStages": [
      [
        {
          "id": 384,
          "trigger": ""
        }
      ]
    ],
    "image": "./images/pokemon/0384.png",
    "shinyImage": "./images/pokemon/shiny/0384.png"
  },
  {
    "id": 443,
    "paddedId": "#0443",
    "fileId": "0443",
    "name": "圓陸鯊",
    "nameEn": "Gible",
    "nameJa": "フカマル",
    "genus": "陸鯊寶可夢",
    "generation": 4,
    "region": "神奧地區",
    "types": [
      "dragon",
      "ground"
    ],
    "height": 0.7,
    "weight": 20.5,
    "abilities": [
      {
        "name": "沙隱",
        "desc": "在沙暴中 閃避率會提高。",
        "isHidden": false
      },
      {
        "name": "粗糙皮膚",
        "desc": "受到攻擊時， 用粗糙的皮膚弄傷 接觸到自己的對手。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 58,
      "atk": 70,
      "def": 45,
      "spa": 40,
      "spd": 45,
      "spe": 42,
      "total": 300
    },
    "flavorText": "把洞窟裡的小洞當成住所。如果有獵物靠近，就會迅速地撲出來捕捉。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "怪獸",
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 443,
          "trigger": ""
        }
      ],
      [
        {
          "id": 444,
          "trigger": "Lv.24"
        }
      ],
      [
        {
          "id": 445,
          "trigger": "Lv.48"
        }
      ]
    ],
    "image": "./images/pokemon/0443.png",
    "shinyImage": "./images/pokemon/shiny/0443.png"
  },
  {
    "id": 444,
    "paddedId": "#0444",
    "fileId": "0444",
    "name": "尖牙陸鯊",
    "nameEn": "Gabite",
    "nameJa": "ガバイト",
    "genus": "洞穴寶可夢",
    "generation": 4,
    "region": "神奧地區",
    "types": [
      "dragon",
      "ground"
    ],
    "height": 1.4,
    "weight": 56,
    "abilities": [
      {
        "name": "沙隱",
        "desc": "在沙暴中 閃避率會提高。",
        "isHidden": false
      },
      {
        "name": "粗糙皮膚",
        "desc": "受到攻擊時， 用粗糙的皮膚弄傷 接觸到自己的對手。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 68,
      "atk": 90,
      "def": 65,
      "spa": 50,
      "spd": 55,
      "spe": 82,
      "total": 410
    },
    "flavorText": "有著在擴大巢穴時，把地裡挖出的寶石原石儲存到自己巢穴的習性。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "怪獸",
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 443,
          "trigger": ""
        }
      ],
      [
        {
          "id": 444,
          "trigger": "Lv.24"
        }
      ],
      [
        {
          "id": 445,
          "trigger": "Lv.48"
        }
      ]
    ],
    "image": "./images/pokemon/0444.png",
    "shinyImage": "./images/pokemon/shiny/0444.png"
  },
  {
    "id": 445,
    "paddedId": "#0445",
    "fileId": "0445",
    "name": "烈咬陸鯊",
    "nameEn": "Garchomp",
    "nameJa": "ガブリアス",
    "genus": "音速寶可夢",
    "generation": 4,
    "region": "神奧地區",
    "types": [
      "dragon",
      "ground"
    ],
    "height": 1.9,
    "weight": 95,
    "abilities": [
      {
        "name": "沙隱",
        "desc": "在沙暴中 閃避率會提高。",
        "isHidden": false
      },
      {
        "name": "粗糙皮膚",
        "desc": "受到攻擊時， 用粗糙的皮膚弄傷 接觸到自己的對手。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 108,
      "atk": 130,
      "def": 95,
      "spa": 80,
      "spd": 85,
      "spe": 102,
      "total": 600
    },
    "flavorText": "以不遜於噴射戰鬥機的速度在天空中飛行。被盯上的獵物根本無處可逃。",
    "rarity": "pseudo",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "怪獸",
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 443,
          "trigger": ""
        }
      ],
      [
        {
          "id": 444,
          "trigger": "Lv.24"
        }
      ],
      [
        {
          "id": 445,
          "trigger": "Lv.48"
        }
      ]
    ],
    "image": "./images/pokemon/0445.png",
    "shinyImage": "./images/pokemon/shiny/0445.png"
  },
  {
    "id": 447,
    "paddedId": "#0447",
    "fileId": "0447",
    "name": "利歐路",
    "nameEn": "Riolu",
    "nameJa": "リオル",
    "genus": "波紋寶可夢",
    "generation": 4,
    "region": "神奧地區",
    "types": [
      "fighting"
    ],
    "height": 0.7,
    "weight": 20.2,
    "abilities": [
      {
        "name": "不屈之心",
        "desc": "每次畏縮時， 不屈之心就會燃起， 速度也會提高。",
        "isHidden": false
      },
      {
        "name": "精神力",
        "desc": "靠著經過鍛鍊精神， 不會因對手的攻擊而畏縮。",
        "isHidden": false
      },
      {
        "name": "惡作劇之心",
        "desc": "可以搶先使出變化類招式。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 40,
      "atk": 70,
      "def": 40,
      "spa": 35,
      "spd": 40,
      "spe": 60,
      "total": 285
    },
    "flavorText": "從身體發出的波導會在害怕或悲傷時變強，將危機傳遞給夥伴。",
    "rarity": "standard",
    "captureRate": 75,
    "baseHappiness": 70,
    "eggGroups": [
      "未發現"
    ],
    "evolutionStages": [
      [
        {
          "id": 447,
          "trigger": ""
        }
      ],
      [
        {
          "id": 448,
          "trigger": "親密度 (白天)"
        }
      ]
    ],
    "image": "./images/pokemon/0447.png",
    "shinyImage": "./images/pokemon/shiny/0447.png"
  },
  {
    "id": 448,
    "paddedId": "#0448",
    "fileId": "0448",
    "name": "路卡利歐",
    "nameEn": "Lucario",
    "nameJa": "ルカリオ",
    "genus": "波導寶可夢",
    "generation": 4,
    "region": "神奧地區",
    "types": [
      "fighting",
      "steel"
    ],
    "height": 1.2,
    "weight": 54,
    "abilities": [
      {
        "name": "不屈之心",
        "desc": "每次畏縮時， 不屈之心就會燃起， 速度也會提高。",
        "isHidden": false
      },
      {
        "name": "精神力",
        "desc": "靠著經過鍛鍊精神， 不會因對手的攻擊而畏縮。",
        "isHidden": false
      },
      {
        "name": "正義之心",
        "desc": "受到惡屬性的招式攻擊時， 因為正義感，攻擊會提高。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 70,
      "atk": 110,
      "def": 70,
      "spa": 115,
      "spd": 70,
      "spe": 90,
      "total": 525
    },
    "flavorText": "透過讀取所有東西發出的波導，就連遠在１公里以外的對手的情緒也能掌握。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "陸上",
      "人形"
    ],
    "evolutionStages": [
      [
        {
          "id": 447,
          "trigger": ""
        }
      ],
      [
        {
          "id": 448,
          "trigger": "親密度 (白天)"
        }
      ]
    ],
    "image": "./images/pokemon/0448.png",
    "shinyImage": "./images/pokemon/shiny/0448.png"
  },
  {
    "id": 470,
    "paddedId": "#0470",
    "fileId": "0470",
    "name": "葉伊布",
    "nameEn": "Leafeon",
    "nameJa": "リーフィア",
    "genus": "新綠寶可夢",
    "generation": 4,
    "region": "神奧地區",
    "types": [
      "grass"
    ],
    "height": 1,
    "weight": 25.5,
    "abilities": [
      {
        "name": "葉子防守",
        "desc": "天氣為晴朗時， 不會陷入異常狀態。",
        "isHidden": false
      },
      {
        "name": "葉綠素",
        "desc": "天氣為晴朗時， 速度會提高。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 65,
      "atk": 110,
      "def": 130,
      "spa": 60,
      "spd": 65,
      "spe": 95,
      "total": 525
    },
    "flavorText": "會如植物般行光合作用，因此葉伊布的周圍充滿了澄澈的空氣。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 35,
    "eggGroups": [
      "陸上"
    ],
    "evolutionStages": [
      [
        {
          "id": 133,
          "trigger": ""
        }
      ],
      [
        {
          "id": 134,
          "trigger": "水之石"
        },
        {
          "id": 135,
          "trigger": "雷之石"
        },
        {
          "id": 136,
          "trigger": "火之石"
        },
        {
          "id": 196,
          "trigger": "親密度 (白天)"
        },
        {
          "id": 197,
          "trigger": "親密度 (夜晚)"
        },
        {
          "id": 470,
          "trigger": "特定地點升級"
        },
        {
          "id": 471,
          "trigger": "特定地點升級"
        },
        {
          "id": 700,
          "trigger": "妖精招式 + 友好度"
        }
      ]
    ],
    "image": "./images/pokemon/0470.png",
    "shinyImage": "./images/pokemon/shiny/0470.png"
  },
  {
    "id": 471,
    "paddedId": "#0471",
    "fileId": "0471",
    "name": "冰伊布",
    "nameEn": "Glaceon",
    "nameJa": "グレイシア",
    "genus": "新雪寶可夢",
    "generation": 4,
    "region": "神奧地區",
    "types": [
      "ice"
    ],
    "height": 0.8,
    "weight": 25.9,
    "abilities": [
      {
        "name": "雪隱",
        "desc": "天氣是冰雹時， 閃避率會提高。",
        "isHidden": false
      },
      {
        "name": "冰凍之軀",
        "desc": "天氣為冰雹時， 會漸漸回復ＨＰ。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 65,
      "atk": 60,
      "def": 110,
      "spa": 130,
      "spd": 95,
      "spe": 65,
      "total": 525
    },
    "flavorText": "透過控制體溫，使周圍的空氣結凍，降下冰晶。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 35,
    "eggGroups": [
      "陸上"
    ],
    "evolutionStages": [
      [
        {
          "id": 133,
          "trigger": ""
        }
      ],
      [
        {
          "id": 134,
          "trigger": "水之石"
        },
        {
          "id": 135,
          "trigger": "雷之石"
        },
        {
          "id": 136,
          "trigger": "火之石"
        },
        {
          "id": 196,
          "trigger": "親密度 (白天)"
        },
        {
          "id": 197,
          "trigger": "親密度 (夜晚)"
        },
        {
          "id": 470,
          "trigger": "特定地點升級"
        },
        {
          "id": 471,
          "trigger": "特定地點升級"
        },
        {
          "id": 700,
          "trigger": "妖精招式 + 友好度"
        }
      ]
    ],
    "image": "./images/pokemon/0471.png",
    "shinyImage": "./images/pokemon/shiny/0471.png"
  },
  {
    "id": 475,
    "paddedId": "#0475",
    "fileId": "0475",
    "name": "艾路雷朵",
    "nameEn": "Gallade",
    "nameJa": "エルレイド",
    "genus": "利刃寶可夢",
    "generation": 4,
    "region": "神奧地區",
    "types": [
      "psychic",
      "fighting"
    ],
    "height": 1.6,
    "weight": 52,
    "abilities": [
      {
        "name": "不屈之心",
        "desc": "每次畏縮時， 不屈之心就會燃起， 速度也會提高。",
        "isHidden": false
      },
      {
        "name": "鋒銳",
        "desc": "切斬對手的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "正義之心",
        "desc": "受到惡屬性的招式攻擊時， 因為正義感，攻擊會提高。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 68,
      "atk": 125,
      "def": 65,
      "spa": 65,
      "spd": 115,
      "spe": 80,
      "total": 518
    },
    "flavorText": "以伸縮自如的肘刀戰鬥。是個拔刀術高手。是重視禮節的寶可夢。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 35,
    "eggGroups": [
      "人形",
      "不定形"
    ],
    "evolutionStages": [
      [
        {
          "id": 280,
          "trigger": ""
        }
      ],
      [
        {
          "id": 281,
          "trigger": "Lv.20"
        }
      ],
      [
        {
          "id": 282,
          "trigger": "Lv.30"
        },
        {
          "id": 475,
          "trigger": "覺醒之石"
        }
      ]
    ],
    "image": "./images/pokemon/0475.png",
    "shinyImage": "./images/pokemon/shiny/0475.png"
  },
  {
    "id": 479,
    "paddedId": "#0479",
    "fileId": "0479",
    "name": "洛托姆",
    "nameEn": "Rotom",
    "nameJa": "ロトム",
    "genus": "等離子寶可夢",
    "generation": 4,
    "region": "神奧地區",
    "types": [
      "electric",
      "ghost"
    ],
    "height": 0.3,
    "weight": 0.3,
    "abilities": [
      {
        "name": "飄浮",
        "desc": "從地面浮起， 從而不會受到地面屬性招式的攻擊。",
        "isHidden": false
      }
    ],
    "stats": {
      "hp": 50,
      "atk": 50,
      "def": 77,
      "spa": 95,
      "spd": 77,
      "spe": 91,
      "total": 440
    },
    "flavorText": "被當作驅動特殊馬達的動力源，而被長期研究的寶可夢。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "不定形"
    ],
    "evolutionStages": [
      [
        {
          "id": 479,
          "trigger": ""
        }
      ]
    ],
    "image": "./images/pokemon/0479.png",
    "shinyImage": "./images/pokemon/shiny/0479.png"
  },
  {
    "id": 483,
    "paddedId": "#0483",
    "fileId": "0483",
    "name": "帝牙盧卡",
    "nameEn": "Dialga",
    "nameJa": "ディアルガ",
    "genus": "時間寶可夢",
    "generation": 4,
    "region": "神奧地區",
    "types": [
      "steel",
      "dragon"
    ],
    "height": 5.4,
    "weight": 683,
    "abilities": [
      {
        "name": "壓迫感",
        "desc": "給予對手壓迫感， 大量減少其使用招式的ＰＰ。",
        "isHidden": false
      },
      {
        "name": "心靈感應",
        "desc": "預測我方的攻擊， 並閃避其招式。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 100,
      "atk": 120,
      "def": 120,
      "spa": 150,
      "spd": 100,
      "spe": 90,
      "total": 680
    },
    "flavorText": "洗翠地區流傳著這樣的神話傳說：當此神誕生，現世的時間便如滔滔大河般開始流動。",
    "rarity": "legendary",
    "captureRate": 3,
    "baseHappiness": 0,
    "eggGroups": [
      "未發現"
    ],
    "evolutionStages": [
      [
        {
          "id": 483,
          "trigger": ""
        }
      ]
    ],
    "image": "./images/pokemon/0483.png",
    "shinyImage": "./images/pokemon/shiny/0483.png"
  },
  {
    "id": 484,
    "paddedId": "#0484",
    "fileId": "0484",
    "name": "帕路奇亞",
    "nameEn": "Palkia",
    "nameJa": "パルキア",
    "genus": "空間寶可夢",
    "generation": 4,
    "region": "神奧地區",
    "types": [
      "water",
      "dragon"
    ],
    "height": 4.2,
    "weight": 336,
    "abilities": [
      {
        "name": "壓迫感",
        "desc": "給予對手壓迫感， 大量減少其使用招式的ＰＰ。",
        "isHidden": false
      },
      {
        "name": "心靈感應",
        "desc": "預測我方的攻擊， 並閃避其招式。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 90,
      "atk": 120,
      "def": 100,
      "spa": 150,
      "spd": 120,
      "spe": 100,
      "total": 680
    },
    "flavorText": "洗翠地區流傳著這樣的神話傳說：當此神誕生，阻隔現世的屏障消失，出現了無邊無際的空間。",
    "rarity": "legendary",
    "captureRate": 3,
    "baseHappiness": 0,
    "eggGroups": [
      "未發現"
    ],
    "evolutionStages": [
      [
        {
          "id": 484,
          "trigger": ""
        }
      ]
    ],
    "image": "./images/pokemon/0484.png",
    "shinyImage": "./images/pokemon/shiny/0484.png"
  },
  {
    "id": 487,
    "paddedId": "#0487",
    "fileId": "0487",
    "name": "騎拉帝納",
    "nameEn": "Giratina",
    "nameJa": "ギラティナ",
    "genus": "反抗寶可夢",
    "generation": 4,
    "region": "神奧地區",
    "types": [
      "ghost",
      "dragon"
    ],
    "height": 4.5,
    "weight": 750,
    "abilities": [
      {
        "name": "壓迫感",
        "desc": "給予對手壓迫感， 大量減少其使用招式的ＰＰ。",
        "isHidden": false
      },
      {
        "name": "心靈感應",
        "desc": "預測我方的攻擊， 並閃避其招式。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 150,
      "atk": 100,
      "def": 120,
      "spa": 100,
      "spd": 120,
      "spe": 90,
      "total": 680
    },
    "flavorText": "洗翠地區自古流傳著這樣一句話：強光照而暗影生。在吾人的想像中，暗影指的正是這種寶可夢。",
    "rarity": "legendary",
    "captureRate": 3,
    "baseHappiness": 0,
    "eggGroups": [
      "未發現"
    ],
    "evolutionStages": [
      [
        {
          "id": 487,
          "trigger": ""
        }
      ]
    ],
    "image": "./images/pokemon/0487.png",
    "shinyImage": "./images/pokemon/shiny/0487.png"
  },
  {
    "id": 493,
    "paddedId": "#0493",
    "fileId": "0493",
    "name": "阿爾宙斯",
    "nameEn": "Arceus",
    "nameJa": "アルセウス",
    "genus": "創造寶可夢",
    "generation": 4,
    "region": "神奧地區",
    "types": [
      "normal"
    ],
    "height": 3.2,
    "weight": 320,
    "abilities": [
      {
        "name": "多屬性",
        "desc": "自己的屬性會依持有的石板 或Ｚ純晶的屬性而改變。",
        "isHidden": false
      }
    ],
    "stats": {
      "hp": 120,
      "atk": 120,
      "def": 120,
      "spa": 120,
      "spd": 120,
      "spe": 120,
      "total": 720
    },
    "flavorText": "以己身為光源，從天照耀洗翠大地。憑藉其光明引導並守護寶可夢。洗翠神話視其為萬物的創造主。",
    "rarity": "mythical",
    "captureRate": 3,
    "baseHappiness": 0,
    "eggGroups": [
      "未發現"
    ],
    "evolutionStages": [
      [
        {
          "id": 493,
          "trigger": ""
        }
      ]
    ],
    "image": "./images/pokemon/0493.png",
    "shinyImage": "./images/pokemon/shiny/0493.png"
  },
  {
    "id": 570,
    "paddedId": "#0570",
    "fileId": "0570",
    "name": "索羅亞",
    "nameEn": "Zorua",
    "nameJa": "ゾロア",
    "genus": "惡狐寶可夢",
    "generation": 5,
    "region": "合眾地區",
    "types": [
      "dark"
    ],
    "height": 0.7,
    "weight": 12.5,
    "abilities": [
      {
        "name": "幻覺",
        "desc": "假扮成同行隊伍中的 最後一個寶可夢出場， 迷惑對手。",
        "isHidden": false
      }
    ],
    "stats": {
      "hp": 40,
      "atk": 65,
      "def": 40,
      "spa": 80,
      "spd": 40,
      "spe": 65,
      "total": 330
    },
    "flavorText": "會化為人類或其他的寶可夢。透過隱藏自己原本的面貌，保護自己不遇危險。",
    "rarity": "standard",
    "captureRate": 75,
    "baseHappiness": 70,
    "eggGroups": [
      "陸上"
    ],
    "evolutionStages": [
      [
        {
          "id": 570,
          "trigger": ""
        }
      ],
      [
        {
          "id": 571,
          "trigger": "Lv.30"
        }
      ]
    ],
    "image": "./images/pokemon/0570.png",
    "shinyImage": "./images/pokemon/shiny/0570.png"
  },
  {
    "id": 571,
    "paddedId": "#0571",
    "fileId": "0571",
    "name": "索羅亞克",
    "nameEn": "Zoroark",
    "nameJa": "ゾロアーク",
    "genus": "妖狐寶可夢",
    "generation": 5,
    "region": "合眾地區",
    "types": [
      "dark"
    ],
    "height": 1.6,
    "weight": 81.1,
    "abilities": [
      {
        "name": "幻覺",
        "desc": "假扮成同行隊伍中的 最後一個寶可夢出場， 迷惑對手。",
        "isHidden": false
      }
    ],
    "stats": {
      "hp": 60,
      "atk": 105,
      "def": 60,
      "spa": 120,
      "spd": 60,
      "spe": 105,
      "total": 510
    },
    "flavorText": "有著一口氣迷惑許多人的力量。會讓人看見虛幻的景色，以保護自己的居所。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "陸上"
    ],
    "evolutionStages": [
      [
        {
          "id": 570,
          "trigger": ""
        }
      ],
      [
        {
          "id": 571,
          "trigger": "Lv.30"
        }
      ]
    ],
    "image": "./images/pokemon/0571.png",
    "shinyImage": "./images/pokemon/shiny/0571.png"
  },
  {
    "id": 633,
    "paddedId": "#0633",
    "fileId": "0633",
    "name": "單首龍",
    "nameEn": "Deino",
    "nameJa": "モノズ",
    "genus": "粗魯寶可夢",
    "generation": 5,
    "region": "合眾地區",
    "types": [
      "dark",
      "dragon"
    ],
    "height": 0.8,
    "weight": 17.3,
    "abilities": [
      {
        "name": "活力",
        "desc": "自己的攻擊雖會變高， 但命中率會降低。",
        "isHidden": false
      }
    ],
    "stats": {
      "hp": 52,
      "atk": 65,
      "def": 50,
      "spa": 45,
      "spd": 50,
      "spe": 38,
      "total": 300
    },
    "flavorText": "棲息的洞窟深處缺乏食糧，因此只要是會動的東西，牠都會想去咬住吃掉。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 35,
    "eggGroups": [
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 633,
          "trigger": ""
        }
      ],
      [
        {
          "id": 634,
          "trigger": "Lv.50"
        }
      ],
      [
        {
          "id": 635,
          "trigger": "Lv.64"
        }
      ]
    ],
    "image": "./images/pokemon/0633.png",
    "shinyImage": "./images/pokemon/shiny/0633.png"
  },
  {
    "id": 634,
    "paddedId": "#0634",
    "fileId": "0634",
    "name": "雙首暴龍",
    "nameEn": "Zweilous",
    "nameJa": "ジヘッド",
    "genus": "粗暴寶可夢",
    "generation": 5,
    "region": "合眾地區",
    "types": [
      "dark",
      "dragon"
    ],
    "height": 1.4,
    "weight": 50,
    "abilities": [
      {
        "name": "活力",
        "desc": "自己的攻擊雖會變高， 但命中率會降低。",
        "isHidden": false
      }
    ],
    "stats": {
      "hp": 72,
      "atk": 85,
      "def": 70,
      "spa": 65,
      "spd": 70,
      "spe": 58,
      "total": 420
    },
    "flavorText": "２顆頭各有喜好。由於頭之間會互相爭鬥，因此不靠外力也能變強。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 35,
    "eggGroups": [
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 633,
          "trigger": ""
        }
      ],
      [
        {
          "id": 634,
          "trigger": "Lv.50"
        }
      ],
      [
        {
          "id": 635,
          "trigger": "Lv.64"
        }
      ]
    ],
    "image": "./images/pokemon/0634.png",
    "shinyImage": "./images/pokemon/shiny/0634.png"
  },
  {
    "id": 635,
    "paddedId": "#0635",
    "fileId": "0635",
    "name": "三首惡龍",
    "nameEn": "Hydreigon",
    "nameJa": "サザンドラ",
    "genus": "凶暴寶可夢",
    "generation": 5,
    "region": "合眾地區",
    "types": [
      "dark",
      "dragon"
    ],
    "height": 1.8,
    "weight": 160,
    "abilities": [
      {
        "name": "飄浮",
        "desc": "從地面浮起， 從而不會受到地面屬性招式的攻擊。",
        "isHidden": false
      }
    ],
    "stats": {
      "hp": 92,
      "atk": 105,
      "def": 90,
      "spa": 125,
      "spd": 90,
      "spe": 98,
      "total": 600
    },
    "flavorText": "據說以前被視為邪惡的化身，不斷受到人們的厭惡與攻擊，所以性情才會變得凶暴。",
    "rarity": "pseudo",
    "captureRate": 45,
    "baseHappiness": 35,
    "eggGroups": [
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 633,
          "trigger": ""
        }
      ],
      [
        {
          "id": 634,
          "trigger": "Lv.50"
        }
      ],
      [
        {
          "id": 635,
          "trigger": "Lv.64"
        }
      ]
    ],
    "image": "./images/pokemon/0635.png",
    "shinyImage": "./images/pokemon/shiny/0635.png"
  },
  {
    "id": 636,
    "paddedId": "#0636",
    "fileId": "0636",
    "name": "燃燒蟲",
    "nameEn": "Larvesta",
    "nameJa": "メラルバ",
    "genus": "火炬寶可夢",
    "generation": 5,
    "region": "合眾地區",
    "types": [
      "bug",
      "fire"
    ],
    "height": 1.1,
    "weight": 28.8,
    "abilities": [
      {
        "name": "火焰之軀",
        "desc": "有時會讓接觸到自己的 對手陷入灼傷狀態。",
        "isHidden": false
      },
      {
        "name": "蟲之預感",
        "desc": "ＨＰ減少的時候， 蟲屬性的招式威力會提高。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 55,
      "atk": 85,
      "def": 55,
      "spa": 50,
      "spd": 55,
      "spe": 60,
      "total": 360
    },
    "flavorText": "在遙遠的過去曾被信奉成太陽的使者，但卻因為常常引發森林大火而遭人們疏遠。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "蟲"
    ],
    "evolutionStages": [
      [
        {
          "id": 636,
          "trigger": ""
        }
      ],
      [
        {
          "id": 637,
          "trigger": "Lv.59"
        }
      ]
    ],
    "image": "./images/pokemon/0636.png",
    "shinyImage": "./images/pokemon/shiny/0636.png"
  },
  {
    "id": 637,
    "paddedId": "#0637",
    "fileId": "0637",
    "name": "火神蛾",
    "nameEn": "Volcarona",
    "nameJa": "ウルガモス",
    "genus": "太陽寶可夢",
    "generation": 5,
    "region": "合眾地區",
    "types": [
      "bug",
      "fire"
    ],
    "height": 1.6,
    "weight": 46,
    "abilities": [
      {
        "name": "火焰之軀",
        "desc": "有時會讓接觸到自己的 對手陷入灼傷狀態。",
        "isHidden": false
      },
      {
        "name": "蟲之預感",
        "desc": "ＨＰ減少的時候， 蟲屬性的招式威力會提高。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 85,
      "atk": 60,
      "def": 65,
      "spa": 135,
      "spd": 105,
      "spe": 100,
      "total": 550
    },
    "flavorText": "會朝四周灑出火焰鱗粉。最危險的不是高溫，而是會耗盡周圍的氧氣。",
    "rarity": "standard",
    "captureRate": 15,
    "baseHappiness": 70,
    "eggGroups": [
      "蟲"
    ],
    "evolutionStages": [
      [
        {
          "id": 636,
          "trigger": ""
        }
      ],
      [
        {
          "id": 637,
          "trigger": "Lv.59"
        }
      ]
    ],
    "image": "./images/pokemon/0637.png",
    "shinyImage": "./images/pokemon/shiny/0637.png"
  },
  {
    "id": 643,
    "paddedId": "#0643",
    "fileId": "0643",
    "name": "萊希拉姆",
    "nameEn": "Reshiram",
    "nameJa": "レシラム",
    "genus": "白陽寶可夢",
    "generation": 5,
    "region": "合眾地區",
    "types": [
      "dragon",
      "fire"
    ],
    "height": 3.2,
    "weight": 330,
    "abilities": [
      {
        "name": "渦輪火焰",
        "desc": "可以不受對手特性的干擾， 向對手使出招式。",
        "isHidden": false
      }
    ],
    "stats": {
      "hp": 100,
      "atk": 120,
      "def": 100,
      "spa": 150,
      "spd": 120,
      "spe": 90,
      "total": 680
    },
    "flavorText": "在神話的敘述裡，如果人類 蔑視真實、放縱欲望，牠就會 用火焰燒盡他們的王國。",
    "rarity": "legendary",
    "captureRate": 3,
    "baseHappiness": 0,
    "eggGroups": [
      "未發現"
    ],
    "evolutionStages": [
      [
        {
          "id": 643,
          "trigger": ""
        }
      ]
    ],
    "image": "./images/pokemon/0643.png",
    "shinyImage": "./images/pokemon/shiny/0643.png"
  },
  {
    "id": 644,
    "paddedId": "#0644",
    "fileId": "0644",
    "name": "捷克羅姆",
    "nameEn": "Zekrom",
    "nameJa": "ゼクロム",
    "genus": "黑陰寶可夢",
    "generation": 5,
    "region": "合眾地區",
    "types": [
      "dragon",
      "electric"
    ],
    "height": 2.9,
    "weight": 345,
    "abilities": [
      {
        "name": "兆級電壓",
        "desc": "可以不受對手特性的干擾， 向對手使出招式。",
        "isHidden": false
      }
    ],
    "stats": {
      "hp": 100,
      "atk": 150,
      "def": 120,
      "spa": 120,
      "spd": 100,
      "spe": 90,
      "total": 680
    },
    "flavorText": "在神話的敘述裡，如果人類 失去了正義之心，牠就會用 狂暴的雷電毀滅他們的王國。",
    "rarity": "legendary",
    "captureRate": 3,
    "baseHappiness": 0,
    "eggGroups": [
      "未發現"
    ],
    "evolutionStages": [
      [
        {
          "id": 644,
          "trigger": ""
        }
      ]
    ],
    "image": "./images/pokemon/0644.png",
    "shinyImage": "./images/pokemon/shiny/0644.png"
  },
  {
    "id": 656,
    "paddedId": "#0656",
    "fileId": "0656",
    "name": "呱呱泡蛙",
    "nameEn": "Froakie",
    "nameJa": "ケロマツ",
    "genus": "泡蛙寶可夢",
    "generation": 6,
    "region": "卡洛斯地區",
    "types": [
      "water"
    ],
    "height": 0.3,
    "weight": 7,
    "abilities": [
      {
        "name": "激流",
        "desc": "ＨＰ減少的時候， 水屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "變幻自如",
        "desc": "變為與自己使出的招式 相同的屬性。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 41,
      "atk": 56,
      "def": 40,
      "spa": 62,
      "spd": 44,
      "spe": 71,
      "total": 314
    },
    "flavorText": "以細膩的泡泡包住身體，保護皮膚。裝出一副悠閒的樣子，但其實精明地打量著四周。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "水中1"
    ],
    "evolutionStages": [
      [
        {
          "id": 656,
          "trigger": ""
        }
      ],
      [
        {
          "id": 657,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 658,
          "trigger": "Lv.36"
        }
      ]
    ],
    "image": "./images/pokemon/0656.png",
    "shinyImage": "./images/pokemon/shiny/0656.png"
  },
  {
    "id": 657,
    "paddedId": "#0657",
    "fileId": "0657",
    "name": "呱頭蛙",
    "nameEn": "Frogadier",
    "nameJa": "ゲコガシラ",
    "genus": "泡蛙寶可夢",
    "generation": 6,
    "region": "卡洛斯地區",
    "types": [
      "water"
    ],
    "height": 0.6,
    "weight": 10.9,
    "abilities": [
      {
        "name": "激流",
        "desc": "ＨＰ減少的時候， 水屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "變幻自如",
        "desc": "變為與自己使出的招式 相同的屬性。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 54,
      "atk": 63,
      "def": 52,
      "spa": 83,
      "spd": 56,
      "spe": 97,
      "total": 405
    },
    "flavorText": "靈巧的動作不會輸給任何人。只需１分鐘就能登上超過６００公尺高的塔頂。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "水中1"
    ],
    "evolutionStages": [
      [
        {
          "id": 656,
          "trigger": ""
        }
      ],
      [
        {
          "id": 657,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 658,
          "trigger": "Lv.36"
        }
      ]
    ],
    "image": "./images/pokemon/0657.png",
    "shinyImage": "./images/pokemon/shiny/0657.png"
  },
  {
    "id": 658,
    "paddedId": "#0658",
    "fileId": "0658",
    "name": "甲賀忍蛙",
    "nameEn": "Greninja",
    "nameJa": "ゲッコウガ",
    "genus": "忍者寶可夢",
    "generation": 6,
    "region": "卡洛斯地區",
    "types": [
      "water",
      "dark"
    ],
    "height": 1.5,
    "weight": 40,
    "abilities": [
      {
        "name": "激流",
        "desc": "ＨＰ減少的時候， 水屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "變幻自如",
        "desc": "變為與自己使出的招式 相同的屬性。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 72,
      "atk": 95,
      "def": 67,
      "spa": 103,
      "spd": 71,
      "spe": 122,
      "total": 530
    },
    "flavorText": "將水壓縮，做出手裡劍。高速旋轉射出的手裡劍，就連金屬也能一分為二。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "水中1"
    ],
    "evolutionStages": [
      [
        {
          "id": 656,
          "trigger": ""
        }
      ],
      [
        {
          "id": 657,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 658,
          "trigger": "Lv.36"
        }
      ]
    ],
    "image": "./images/pokemon/0658.png",
    "shinyImage": "./images/pokemon/shiny/0658.png"
  },
  {
    "id": 700,
    "paddedId": "#0700",
    "fileId": "0700",
    "name": "仙子伊布",
    "nameEn": "Sylveon",
    "nameJa": "ニンフィア",
    "genus": "連結寶可夢",
    "generation": 6,
    "region": "卡洛斯地區",
    "types": [
      "fairy"
    ],
    "height": 1,
    "weight": 23.5,
    "abilities": [
      {
        "name": "迷人之軀",
        "desc": "有時會讓接觸到自己的對手 陷入著迷狀態。",
        "isHidden": false
      },
      {
        "name": "妖精皮膚",
        "desc": "一般屬性的招式 會變為妖精屬性。 威力會少量提高。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 95,
      "atk": 65,
      "def": 65,
      "spa": 110,
      "spd": 130,
      "spe": 60,
      "total": 525
    },
    "flavorText": "用緞帶般的觸角挽著最喜歡的訓練家的手臂，一起行動。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "陸上"
    ],
    "evolutionStages": [
      [
        {
          "id": 133,
          "trigger": ""
        }
      ],
      [
        {
          "id": 134,
          "trigger": "水之石"
        },
        {
          "id": 135,
          "trigger": "雷之石"
        },
        {
          "id": 136,
          "trigger": "火之石"
        },
        {
          "id": 196,
          "trigger": "親密度 (白天)"
        },
        {
          "id": 197,
          "trigger": "親密度 (夜晚)"
        },
        {
          "id": 470,
          "trigger": "特定地點升級"
        },
        {
          "id": 471,
          "trigger": "特定地點升級"
        },
        {
          "id": 700,
          "trigger": "妖精招式 + 友好度"
        }
      ]
    ],
    "image": "./images/pokemon/0700.png",
    "shinyImage": "./images/pokemon/shiny/0700.png"
  },
  {
    "id": 704,
    "paddedId": "#0704",
    "fileId": "0704",
    "name": "黏黏寶",
    "nameEn": "Goomy",
    "nameJa": "ヌメラ",
    "genus": "軟體生物寶可夢",
    "generation": 6,
    "region": "卡洛斯地區",
    "types": [
      "dragon"
    ],
    "height": 0.3,
    "weight": 2.8,
    "abilities": [
      {
        "name": "食草",
        "desc": "受到草屬性的招式攻擊時， 不但不會受到傷害，反而攻擊會提高。",
        "isHidden": false
      },
      {
        "name": "濕潤之軀",
        "desc": "天氣為下雨時， 會治癒異常狀態。",
        "isHidden": false
      },
      {
        "name": "黏滑",
        "desc": "對手用攻擊接觸到自己時， 降低此對手的速度。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 45,
      "atk": 50,
      "def": 35,
      "spa": 55,
      "spd": 75,
      "spe": 40,
      "total": 300
    },
    "flavorText": "被黏呼呼的黏膜包裹的身體能讓敵人的拳擊或腳踢咕溜地滑開。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 35,
    "eggGroups": [
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 704,
          "trigger": ""
        }
      ],
      [
        {
          "id": 705,
          "trigger": "Lv.40"
        }
      ],
      [
        {
          "id": 706,
          "trigger": "Lv.50"
        }
      ]
    ],
    "image": "./images/pokemon/0704.png",
    "shinyImage": "./images/pokemon/shiny/0704.png"
  },
  {
    "id": 705,
    "paddedId": "#0705",
    "fileId": "0705",
    "name": "黏美兒",
    "nameEn": "Sliggoo",
    "nameJa": "ヌメイル",
    "genus": "軟體生物寶可夢",
    "generation": 6,
    "region": "卡洛斯地區",
    "types": [
      "dragon"
    ],
    "height": 0.8,
    "weight": 17.5,
    "abilities": [
      {
        "name": "食草",
        "desc": "受到草屬性的招式攻擊時， 不但不會受到傷害，反而攻擊會提高。",
        "isHidden": false
      },
      {
        "name": "濕潤之軀",
        "desc": "天氣為下雨時， 會治癒異常狀態。",
        "isHidden": false
      },
      {
        "name": "黏滑",
        "desc": "對手用攻擊接觸到自己時， 降低此對手的速度。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 68,
      "atk": 75,
      "def": 53,
      "spa": 83,
      "spd": 113,
      "spe": 60,
      "total": 452
    },
    "flavorText": "４隻角是高性能的雷達。會用它們代替耳朵與鼻子，感受聲音及氣味。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 35,
    "eggGroups": [
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 704,
          "trigger": ""
        }
      ],
      [
        {
          "id": 705,
          "trigger": "Lv.40"
        }
      ],
      [
        {
          "id": 706,
          "trigger": "Lv.50"
        }
      ]
    ],
    "image": "./images/pokemon/0705.png",
    "shinyImage": "./images/pokemon/shiny/0705.png"
  },
  {
    "id": 706,
    "paddedId": "#0706",
    "fileId": "0706",
    "name": "黏美龍",
    "nameEn": "Goodra",
    "nameJa": "ヌメルゴン",
    "genus": "龍寶可夢",
    "generation": 6,
    "region": "卡洛斯地區",
    "types": [
      "dragon"
    ],
    "height": 2,
    "weight": 150.5,
    "abilities": [
      {
        "name": "食草",
        "desc": "受到草屬性的招式攻擊時， 不但不會受到傷害，反而攻擊會提高。",
        "isHidden": false
      },
      {
        "name": "濕潤之軀",
        "desc": "天氣為下雨時， 會治癒異常狀態。",
        "isHidden": false
      },
      {
        "name": "黏滑",
        "desc": "對手用攻擊接觸到自己時， 降低此對手的速度。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 90,
      "atk": 100,
      "def": 70,
      "spa": 110,
      "spd": 150,
      "spe": 80,
      "total": 600
    },
    "flavorText": "親近人類的龍屬性寶可夢。抱著最喜歡的訓練家，用黏液把他弄得黏呼呼的。",
    "rarity": "pseudo",
    "captureRate": 45,
    "baseHappiness": 35,
    "eggGroups": [
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 704,
          "trigger": ""
        }
      ],
      [
        {
          "id": 705,
          "trigger": "Lv.40"
        }
      ],
      [
        {
          "id": 706,
          "trigger": "Lv.50"
        }
      ]
    ],
    "image": "./images/pokemon/0706.png",
    "shinyImage": "./images/pokemon/shiny/0706.png"
  },
  {
    "id": 716,
    "paddedId": "#0716",
    "fileId": "0716",
    "name": "哲爾尼亞斯",
    "nameEn": "Xerneas",
    "nameJa": "ゼルネアス",
    "genus": "生命寶可夢",
    "generation": 6,
    "region": "卡洛斯地區",
    "types": [
      "fairy"
    ],
    "height": 3,
    "weight": 215,
    "abilities": [
      {
        "name": "妖精氣場",
        "desc": "全體的妖精屬性招式變強。",
        "isHidden": false
      }
    ],
    "stats": {
      "hp": 126,
      "atk": 131,
      "def": 95,
      "spa": 131,
      "spd": 98,
      "spe": 99,
      "total": 680
    },
    "flavorText": "據說當頭上的角閃耀七色光芒時，就會分享永恆的生命。",
    "rarity": "legendary",
    "captureRate": 45,
    "baseHappiness": 0,
    "eggGroups": [
      "未發現"
    ],
    "evolutionStages": [
      [
        {
          "id": 716,
          "trigger": ""
        }
      ]
    ],
    "image": "./images/pokemon/0716.png",
    "shinyImage": "./images/pokemon/shiny/0716.png"
  },
  {
    "id": 722,
    "paddedId": "#0722",
    "fileId": "0722",
    "name": "木木梟",
    "nameEn": "Rowlet",
    "nameJa": "モクロー",
    "genus": "草羽寶可夢",
    "generation": 7,
    "region": "阿羅拉地區",
    "types": [
      "grass",
      "flying"
    ],
    "height": 0.3,
    "weight": 1.5,
    "abilities": [
      {
        "name": "茂盛",
        "desc": "ＨＰ減少的時候， 草屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "遠隔",
        "desc": "可以不接觸對手 就使出所有的招式。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 68,
      "atk": 55,
      "def": 55,
      "spa": 50,
      "spd": 50,
      "spe": 42,
      "total": 320
    },
    "flavorText": "在狹窄陰暗的地方才會感到安穩。有時也會用訓練家的懷抱或是包包代替巢穴。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "飛行"
    ],
    "evolutionStages": [
      [
        {
          "id": 722,
          "trigger": ""
        }
      ],
      [
        {
          "id": 723,
          "trigger": "Lv.17"
        }
      ],
      [
        {
          "id": 724,
          "trigger": "Lv.34"
        }
      ]
    ],
    "image": "./images/pokemon/0722.png",
    "shinyImage": "./images/pokemon/shiny/0722.png"
  },
  {
    "id": 723,
    "paddedId": "#0723",
    "fileId": "0723",
    "name": "投羽梟",
    "nameEn": "Dartrix",
    "nameJa": "フクスロー",
    "genus": "刃羽寶可夢",
    "generation": 7,
    "region": "阿羅拉地區",
    "types": [
      "grass",
      "flying"
    ],
    "height": 0.7,
    "weight": 16,
    "abilities": [
      {
        "name": "茂盛",
        "desc": "ＨＰ減少的時候， 草屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "遠隔",
        "desc": "可以不接觸對手 就使出所有的招式。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 78,
      "atk": 75,
      "def": 75,
      "spa": 70,
      "spd": 70,
      "spe": 52,
      "total": 420
    },
    "flavorText": "將被稱為刃羽的銳利羽毛射向敵人或獵物。基本上百發百中。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "飛行"
    ],
    "evolutionStages": [
      [
        {
          "id": 722,
          "trigger": ""
        }
      ],
      [
        {
          "id": 723,
          "trigger": "Lv.17"
        }
      ],
      [
        {
          "id": 724,
          "trigger": "Lv.34"
        }
      ]
    ],
    "image": "./images/pokemon/0723.png",
    "shinyImage": "./images/pokemon/shiny/0723.png"
  },
  {
    "id": 724,
    "paddedId": "#0724",
    "fileId": "0724",
    "name": "狙射樹梟",
    "nameEn": "Decidueye",
    "nameJa": "ジュナイパー",
    "genus": "箭羽寶可夢",
    "generation": 7,
    "region": "阿羅拉地區",
    "types": [
      "grass",
      "ghost"
    ],
    "height": 1.6,
    "weight": 36.6,
    "abilities": [
      {
        "name": "茂盛",
        "desc": "ＨＰ減少的時候， 草屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "遠隔",
        "desc": "可以不接觸對手 就使出所有的招式。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 78,
      "atk": 107,
      "def": 75,
      "spa": 100,
      "spd": 100,
      "spe": 70,
      "total": 530
    },
    "flavorText": "會搭上箭羽朝對手射出。在絕對必須射中的時候，會拉緊頭上的藤蔓來集中精神。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "飛行"
    ],
    "evolutionStages": [
      [
        {
          "id": 722,
          "trigger": ""
        }
      ],
      [
        {
          "id": 723,
          "trigger": "Lv.17"
        }
      ],
      [
        {
          "id": 724,
          "trigger": "Lv.34"
        }
      ]
    ],
    "image": "./images/pokemon/0724.png",
    "shinyImage": "./images/pokemon/shiny/0724.png"
  },
  {
    "id": 778,
    "paddedId": "#0778",
    "fileId": "0778",
    "name": "謎擬Ｑ",
    "nameEn": "Mimikyu",
    "nameJa": "ミミッキュ",
    "genus": "畫皮寶可夢",
    "generation": 7,
    "region": "阿羅拉地區",
    "types": [
      "ghost",
      "fairy"
    ],
    "height": 0.2,
    "weight": 0.7,
    "abilities": [
      {
        "name": "畫皮",
        "desc": "用畫皮覆蓋住身體， 可防住１次攻擊。",
        "isHidden": false
      }
    ],
    "stats": {
      "hp": 55,
      "atk": 90,
      "def": 80,
      "spa": 50,
      "spd": 105,
      "spe": 96,
      "total": 476
    },
    "flavorText": "最近才被認定成寶可夢。在那之前，牠一直被大家認為是穿著布的幽靈。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "不定形"
    ],
    "evolutionStages": [
      [
        {
          "id": 778,
          "trigger": ""
        }
      ]
    ],
    "image": "./images/pokemon/0778.png",
    "shinyImage": "./images/pokemon/shiny/0778.png"
  },
  {
    "id": 782,
    "paddedId": "#0782",
    "fileId": "0782",
    "name": "心鱗寶",
    "nameEn": "Jangmo-o",
    "nameJa": "ジャラコ",
    "genus": "鱗片寶可夢",
    "generation": 7,
    "region": "阿羅拉地區",
    "types": [
      "dragon"
    ],
    "height": 0.6,
    "weight": 29.7,
    "abilities": [
      {
        "name": "防彈",
        "desc": "可防住對手的 球和彈類的招式。",
        "isHidden": false
      },
      {
        "name": "隔音",
        "desc": "透過遮蔽聲音， 不受到聲音招式的攻擊。",
        "isHidden": false
      },
      {
        "name": "防塵",
        "desc": "不會受到沙暴或冰雹等的傷害。 不會受到粉末類招式的攻擊。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 45,
      "atk": 55,
      "def": 65,
      "spa": 45,
      "spd": 45,
      "spe": 45,
      "total": 300
    },
    "flavorText": "會透過敲擊鱗片的聲音來與夥伴溝通。成群在一起時非常吵。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 782,
          "trigger": ""
        }
      ],
      [
        {
          "id": 783,
          "trigger": "Lv.35"
        }
      ],
      [
        {
          "id": 784,
          "trigger": "Lv.45"
        }
      ]
    ],
    "image": "./images/pokemon/0782.png",
    "shinyImage": "./images/pokemon/shiny/0782.png"
  },
  {
    "id": 783,
    "paddedId": "#0783",
    "fileId": "0783",
    "name": "鱗甲龍",
    "nameEn": "Hakamo-o",
    "nameJa": "ジャランゴ",
    "genus": "鱗片寶可夢",
    "generation": 7,
    "region": "阿羅拉地區",
    "types": [
      "dragon",
      "fighting"
    ],
    "height": 1.2,
    "weight": 47,
    "abilities": [
      {
        "name": "防彈",
        "desc": "可防住對手的 球和彈類的招式。",
        "isHidden": false
      },
      {
        "name": "隔音",
        "desc": "透過遮蔽聲音， 不受到聲音招式的攻擊。",
        "isHidden": false
      },
      {
        "name": "防塵",
        "desc": "不會受到沙暴或冰雹等的傷害。 不會受到粉末類招式的攻擊。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 55,
      "atk": 75,
      "def": 90,
      "spa": 65,
      "spd": 70,
      "spe": 65,
      "total": 420
    },
    "flavorText": "會強而有勁地敲擊鱗片並且跳起舞來激勵自己。戰吼聲是牠開戰的信號。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 782,
          "trigger": ""
        }
      ],
      [
        {
          "id": 783,
          "trigger": "Lv.35"
        }
      ],
      [
        {
          "id": 784,
          "trigger": "Lv.45"
        }
      ]
    ],
    "image": "./images/pokemon/0783.png",
    "shinyImage": "./images/pokemon/shiny/0783.png"
  },
  {
    "id": 784,
    "paddedId": "#0784",
    "fileId": "0784",
    "name": "杖尾鱗甲龍",
    "nameEn": "Kommo-o",
    "nameJa": "ジャラランガ",
    "genus": "鱗片寶可夢",
    "generation": 7,
    "region": "阿羅拉地區",
    "types": [
      "dragon",
      "fighting"
    ],
    "height": 1.6,
    "weight": 78.2,
    "abilities": [
      {
        "name": "防彈",
        "desc": "可防住對手的 球和彈類的招式。",
        "isHidden": false
      },
      {
        "name": "隔音",
        "desc": "透過遮蔽聲音， 不受到聲音招式的攻擊。",
        "isHidden": false
      },
      {
        "name": "防塵",
        "desc": "不會受到沙暴或冰雹等的傷害。 不會受到粉末類招式的攻擊。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 75,
      "atk": 110,
      "def": 125,
      "spa": 100,
      "spd": 105,
      "spe": 85,
      "total": 600
    },
    "flavorText": "會敲響鱗片來測試對手的膽量。弱小的傢伙聽到那聲音就會嚇得逃之夭夭。",
    "rarity": "pseudo",
    "captureRate": 45,
    "baseHappiness": 70,
    "eggGroups": [
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 782,
          "trigger": ""
        }
      ],
      [
        {
          "id": 783,
          "trigger": "Lv.35"
        }
      ],
      [
        {
          "id": 784,
          "trigger": "Lv.45"
        }
      ]
    ],
    "image": "./images/pokemon/0784.png",
    "shinyImage": "./images/pokemon/shiny/0784.png"
  },
  {
    "id": 791,
    "paddedId": "#0791",
    "fileId": "0791",
    "name": "索爾迦雷歐",
    "nameEn": "Solgaleo",
    "nameJa": "ソルガレオ",
    "genus": "日輪寶可夢",
    "generation": 7,
    "region": "阿羅拉地區",
    "types": [
      "psychic",
      "steel"
    ],
    "height": 3.4,
    "weight": 230,
    "abilities": [
      {
        "name": "金屬防護",
        "desc": "不會因對手的招式或特性 而被降低能力。",
        "isHidden": false
      }
    ],
    "stats": {
      "hp": 137,
      "atk": 137,
      "def": 107,
      "spa": 113,
      "spd": 89,
      "spe": 97,
      "total": 680
    },
    "flavorText": "曾經被稱為 吞食太陽之獸。 能釋放出無盡的光能。",
    "rarity": "legendary",
    "captureRate": 45,
    "baseHappiness": 0,
    "eggGroups": [
      "未發現"
    ],
    "evolutionStages": [
      [
        {
          "id": 791,
          "trigger": "Lv.53"
        }
      ]
    ],
    "image": "./images/pokemon/0791.png",
    "shinyImage": "./images/pokemon/shiny/0791.png"
  },
  {
    "id": 813,
    "paddedId": "#0813",
    "fileId": "0813",
    "name": "炎兔兒",
    "nameEn": "Scorbunny",
    "nameJa": "ヒバニー",
    "genus": "兔子寶可夢",
    "generation": 8,
    "region": "伽勒爾地區",
    "types": [
      "fire"
    ],
    "height": 0.3,
    "weight": 4.5,
    "abilities": [
      {
        "name": "猛火",
        "desc": "ＨＰ減少的時候， 火屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "自由者",
        "desc": "變為與自己使出的招式 相同的屬性。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 50,
      "atk": 71,
      "def": 40,
      "spa": 40,
      "spd": 40,
      "spe": 69,
      "total": 310
    },
    "flavorText": "聚集了火之能量的腳底肉球會升至高溫，帶給對手巨大的傷害。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 50,
    "eggGroups": [
      "陸上",
      "人形"
    ],
    "evolutionStages": [
      [
        {
          "id": 813,
          "trigger": ""
        }
      ],
      [
        {
          "id": 814,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 815,
          "trigger": "Lv.35"
        }
      ]
    ],
    "image": "./images/pokemon/0813.png",
    "shinyImage": "./images/pokemon/shiny/0813.png"
  },
  {
    "id": 814,
    "paddedId": "#0814",
    "fileId": "0814",
    "name": "騰蹴小將",
    "nameEn": "Raboot",
    "nameJa": "ラビフット",
    "genus": "兔子寶可夢",
    "generation": 8,
    "region": "伽勒爾地區",
    "types": [
      "fire"
    ],
    "height": 0.6,
    "weight": 9,
    "abilities": [
      {
        "name": "猛火",
        "desc": "ＨＰ減少的時候， 火屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "自由者",
        "desc": "變為與自己使出的招式 相同的屬性。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 65,
      "atk": 86,
      "def": 60,
      "spa": 55,
      "spd": 60,
      "spe": 94,
      "total": 420
    },
    "flavorText": "以自己多彩多姿的踢技為傲，但利用因火焰而變熱的額頭使出的頭錘也十分強勁。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 50,
    "eggGroups": [
      "陸上",
      "人形"
    ],
    "evolutionStages": [
      [
        {
          "id": 813,
          "trigger": ""
        }
      ],
      [
        {
          "id": 814,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 815,
          "trigger": "Lv.35"
        }
      ]
    ],
    "image": "./images/pokemon/0814.png",
    "shinyImage": "./images/pokemon/shiny/0814.png"
  },
  {
    "id": 815,
    "paddedId": "#0815",
    "fileId": "0815",
    "name": "閃焰王牌",
    "nameEn": "Cinderace",
    "nameJa": "エースバーン",
    "genus": "前鋒寶可夢",
    "generation": 8,
    "region": "伽勒爾地區",
    "types": [
      "fire"
    ],
    "height": 1.4,
    "weight": 33,
    "abilities": [
      {
        "name": "猛火",
        "desc": "ＨＰ減少的時候， 火屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "自由者",
        "desc": "變為與自己使出的招式 相同的屬性。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 80,
      "atk": 116,
      "def": 75,
      "spa": 65,
      "spd": 75,
      "spe": 119,
      "total": 530
    },
    "flavorText": "會控制火焰做成的球來牽制對手，或將球用在障眼法上。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 50,
    "eggGroups": [
      "陸上",
      "人形"
    ],
    "evolutionStages": [
      [
        {
          "id": 813,
          "trigger": ""
        }
      ],
      [
        {
          "id": 814,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 815,
          "trigger": "Lv.35"
        }
      ]
    ],
    "image": "./images/pokemon/0815.png",
    "shinyImage": "./images/pokemon/shiny/0815.png"
  },
  {
    "id": 821,
    "paddedId": "#0821",
    "fileId": "0821",
    "name": "稚山雀",
    "nameEn": "Rookidee",
    "nameJa": "ココガラ",
    "genus": "小鳥寶可夢",
    "generation": 8,
    "region": "伽勒爾地區",
    "types": [
      "flying"
    ],
    "height": 0.2,
    "weight": 1.8,
    "abilities": [
      {
        "name": "銳利目光",
        "desc": "靠著銳利的目光， 命中率不會被降低。",
        "isHidden": false
      },
      {
        "name": "緊張感",
        "desc": "讓對手感到緊張， 無法吃樹果。",
        "isHidden": false
      },
      {
        "name": "健壯胸肌",
        "desc": "不會受到降低防禦的效果影響。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 38,
      "atk": 47,
      "def": 35,
      "spa": 33,
      "spd": 35,
      "spe": 57,
      "total": 245
    },
    "flavorText": "雌性比雄性還要神經質。一旦羽毛被弄髒了，就會滿腔怒火地用鳥嘴猛啄。",
    "rarity": "standard",
    "captureRate": 255,
    "baseHappiness": 50,
    "eggGroups": [
      "飛行"
    ],
    "evolutionStages": [
      [
        {
          "id": 821,
          "trigger": ""
        }
      ],
      [
        {
          "id": 822,
          "trigger": "Lv.18"
        }
      ],
      [
        {
          "id": 823,
          "trigger": "Lv.38"
        }
      ]
    ],
    "image": "./images/pokemon/0821.png",
    "shinyImage": "./images/pokemon/shiny/0821.png"
  },
  {
    "id": 822,
    "paddedId": "#0822",
    "fileId": "0822",
    "name": "藍鴉",
    "nameEn": "Corvisquire",
    "nameJa": "アオガラス",
    "genus": "烏鴉寶可夢",
    "generation": 8,
    "region": "伽勒爾地區",
    "types": [
      "flying"
    ],
    "height": 0.8,
    "weight": 16,
    "abilities": [
      {
        "name": "銳利目光",
        "desc": "靠著銳利的目光， 命中率不會被降低。",
        "isHidden": false
      },
      {
        "name": "緊張感",
        "desc": "讓對手感到緊張， 無法吃樹果。",
        "isHidden": false
      },
      {
        "name": "健壯胸肌",
        "desc": "不會受到降低防禦的效果影響。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 68,
      "atk": 67,
      "def": 55,
      "spa": 43,
      "spd": 55,
      "spe": 77,
      "total": 365
    },
    "flavorText": "頭腦聰明，凡是靠鳥嘴和爪子能夠操控的工具，牠都可以輕易地學會用法。",
    "rarity": "standard",
    "captureRate": 120,
    "baseHappiness": 50,
    "eggGroups": [
      "飛行"
    ],
    "evolutionStages": [
      [
        {
          "id": 821,
          "trigger": ""
        }
      ],
      [
        {
          "id": 822,
          "trigger": "Lv.18"
        }
      ],
      [
        {
          "id": 823,
          "trigger": "Lv.38"
        }
      ]
    ],
    "image": "./images/pokemon/0822.png",
    "shinyImage": "./images/pokemon/shiny/0822.png"
  },
  {
    "id": 823,
    "paddedId": "#0823",
    "fileId": "0823",
    "name": "鋼鎧鴉",
    "nameEn": "Corviknight",
    "nameJa": "アーマーガア",
    "genus": "烏鴉寶可夢",
    "generation": 8,
    "region": "伽勒爾地區",
    "types": [
      "flying",
      "steel"
    ],
    "height": 2.2,
    "weight": 75,
    "abilities": [
      {
        "name": "壓迫感",
        "desc": "給予對手壓迫感， 大量減少其使用招式的ＰＰ。",
        "isHidden": false
      },
      {
        "name": "緊張感",
        "desc": "讓對手感到緊張， 無法吃樹果。",
        "isHidden": false
      },
      {
        "name": "鏡甲",
        "desc": "只反彈自己受到的 能力降低效果。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 98,
      "atk": 87,
      "def": 105,
      "spa": 53,
      "spd": 85,
      "spe": 67,
      "total": 495
    },
    "flavorText": "部分的羽毛變成了鋼鐵。即使翅膀沉重也能夠悠遊自在地飛在空中。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 50,
    "eggGroups": [
      "飛行"
    ],
    "evolutionStages": [
      [
        {
          "id": 821,
          "trigger": ""
        }
      ],
      [
        {
          "id": 822,
          "trigger": "Lv.18"
        }
      ],
      [
        {
          "id": 823,
          "trigger": "Lv.38"
        }
      ]
    ],
    "image": "./images/pokemon/0823.png",
    "shinyImage": "./images/pokemon/shiny/0823.png"
  },
  {
    "id": 885,
    "paddedId": "#0885",
    "fileId": "0885",
    "name": "多龍梅西亞",
    "nameEn": "Dreepy",
    "nameJa": "ドラメシヤ",
    "genus": "哀怨寶可夢",
    "generation": 8,
    "region": "伽勒爾地區",
    "types": [
      "dragon",
      "ghost"
    ],
    "height": 0.5,
    "weight": 2,
    "abilities": [
      {
        "name": "恆淨之軀",
        "desc": "不會因對手的招式或特性 而被降低能力。",
        "isHidden": false
      },
      {
        "name": "穿透",
        "desc": "可穿透對手的屏障 或替身進行攻擊。",
        "isHidden": false
      },
      {
        "name": "詛咒之軀",
        "desc": "受到攻擊時， 有時會把對手的招式 變為定身法狀態。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 28,
      "atk": 60,
      "def": 30,
      "spa": 40,
      "spd": 30,
      "spe": 82,
      "total": 270
    },
    "flavorText": "明明不吃卻又愛死咬著鐵臂槍蝦不放，聽說是牠生前殘留下來的活動習性。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 50,
    "eggGroups": [
      "不定形",
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 885,
          "trigger": ""
        }
      ],
      [
        {
          "id": 886,
          "trigger": "Lv.50"
        }
      ],
      [
        {
          "id": 887,
          "trigger": "Lv.60"
        }
      ]
    ],
    "image": "./images/pokemon/0885.png",
    "shinyImage": "./images/pokemon/shiny/0885.png"
  },
  {
    "id": 886,
    "paddedId": "#0886",
    "fileId": "0886",
    "name": "多龍奇",
    "nameEn": "Drakloak",
    "nameJa": "ドロンチ",
    "genus": "保姆寶可夢",
    "generation": 8,
    "region": "伽勒爾地區",
    "types": [
      "dragon",
      "ghost"
    ],
    "height": 1.4,
    "weight": 11,
    "abilities": [
      {
        "name": "恆淨之軀",
        "desc": "不會因對手的招式或特性 而被降低能力。",
        "isHidden": false
      },
      {
        "name": "穿透",
        "desc": "可穿透對手的屏障 或替身進行攻擊。",
        "isHidden": false
      },
      {
        "name": "詛咒之軀",
        "desc": "受到攻擊時， 有時會把對手的招式 變為定身法狀態。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 68,
      "atk": 80,
      "def": 50,
      "spa": 60,
      "spd": 50,
      "spe": 102,
      "total": 410
    },
    "flavorText": "會用儲存在肺部的能量進行攻擊。在多龍梅西亞能獨當一面前，都會一起戰鬥並照顧起居。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 50,
    "eggGroups": [
      "不定形",
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 885,
          "trigger": ""
        }
      ],
      [
        {
          "id": 886,
          "trigger": "Lv.50"
        }
      ],
      [
        {
          "id": 887,
          "trigger": "Lv.60"
        }
      ]
    ],
    "image": "./images/pokemon/0886.png",
    "shinyImage": "./images/pokemon/shiny/0886.png"
  },
  {
    "id": 887,
    "paddedId": "#0887",
    "fileId": "0887",
    "name": "多龍巴魯托",
    "nameEn": "Dragapult",
    "nameJa": "ドラパルト",
    "genus": "隱形寶可夢",
    "generation": 8,
    "region": "伽勒爾地區",
    "types": [
      "dragon",
      "ghost"
    ],
    "height": 3,
    "weight": 50,
    "abilities": [
      {
        "name": "恆淨之軀",
        "desc": "不會因對手的招式或特性 而被降低能力。",
        "isHidden": false
      },
      {
        "name": "穿透",
        "desc": "可穿透對手的屏障 或替身進行攻擊。",
        "isHidden": false
      },
      {
        "name": "詛咒之軀",
        "desc": "受到攻擊時， 有時會把對手的招式 變為定身法狀態。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 88,
      "atk": 120,
      "def": 75,
      "spa": 100,
      "spd": 75,
      "spe": 142,
      "total": 600
    },
    "flavorText": "群體裡飛得最快的個體，身邊經常都圍繞著想體驗音速飛行的多龍梅西亞。",
    "rarity": "pseudo",
    "captureRate": 45,
    "baseHappiness": 50,
    "eggGroups": [
      "不定形",
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 885,
          "trigger": ""
        }
      ],
      [
        {
          "id": 886,
          "trigger": "Lv.50"
        }
      ],
      [
        {
          "id": 887,
          "trigger": "Lv.60"
        }
      ]
    ],
    "image": "./images/pokemon/0887.png",
    "shinyImage": "./images/pokemon/shiny/0887.png"
  },
  {
    "id": 888,
    "paddedId": "#0888",
    "fileId": "0888",
    "name": "蒼響",
    "nameEn": "Zacian",
    "nameJa": "ザシアン",
    "genus": "強者寶可夢",
    "generation": 8,
    "region": "伽勒爾地區",
    "types": [
      "fairy"
    ],
    "height": 2.8,
    "weight": 110,
    "abilities": [
      {
        "name": "不撓之劍",
        "desc": "出場時， 攻擊會提高。",
        "isHidden": false
      }
    ],
    "stats": {
      "hp": 92,
      "atk": 120,
      "def": 115,
      "spa": 80,
      "spd": 115,
      "spe": 138,
      "total": 660
    },
    "flavorText": "這隻寶可夢被認為是沉睡已久的 藏瑪然特的姐姐，也有人 認為牠們之間是勁敵關係。",
    "rarity": "legendary",
    "captureRate": 10,
    "baseHappiness": 0,
    "eggGroups": [
      "未發現"
    ],
    "evolutionStages": [
      [
        {
          "id": 888,
          "trigger": ""
        }
      ]
    ],
    "image": "./images/pokemon/0888.png",
    "shinyImage": "./images/pokemon/shiny/0888.png"
  },
  {
    "id": 906,
    "paddedId": "#0906",
    "fileId": "0906",
    "name": "新葉喵",
    "nameEn": "Sprigatito",
    "nameJa": "ニャオハ",
    "genus": "草貓寶可夢",
    "generation": 9,
    "region": "帕底亞地區",
    "types": [
      "grass"
    ],
    "height": 0.4,
    "weight": 4.1,
    "abilities": [
      {
        "name": "茂盛",
        "desc": "ＨＰ減少的時候， 草屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "變幻自如",
        "desc": "變為與自己使出的招式 相同的屬性。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 40,
      "atk": 61,
      "def": 54,
      "spa": 45,
      "spd": 45,
      "spe": 65,
      "total": 310
    },
    "flavorText": "會用身體發出甜甜香氣，讓周圍的一切為之傾倒。照到陽光後香氣會變得更濃郁。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 50,
    "eggGroups": [
      "陸上",
      "植物"
    ],
    "evolutionStages": [
      [
        {
          "id": 906,
          "trigger": ""
        }
      ],
      [
        {
          "id": 907,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 908,
          "trigger": "Lv.36"
        }
      ]
    ],
    "image": "./images/pokemon/0906.png",
    "shinyImage": "./images/pokemon/shiny/0906.png"
  },
  {
    "id": 907,
    "paddedId": "#0907",
    "fileId": "0907",
    "name": "蒂蕾喵",
    "nameEn": "Floragato",
    "nameJa": "ニャローテ",
    "genus": "草貓寶可夢",
    "generation": 9,
    "region": "帕底亞地區",
    "types": [
      "grass"
    ],
    "height": 0.9,
    "weight": 12.2,
    "abilities": [
      {
        "name": "茂盛",
        "desc": "ＨＰ減少的時候， 草屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "變幻自如",
        "desc": "變為與自己使出的招式 相同的屬性。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 61,
      "atk": 80,
      "def": 63,
      "spa": 60,
      "spd": 63,
      "spe": 83,
      "total": 410
    },
    "flavorText": "體毛的硬度會隨心情而變。進入迎戰狀態時，體毛會變得如針般尖銳。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 50,
    "eggGroups": [
      "陸上",
      "植物"
    ],
    "evolutionStages": [
      [
        {
          "id": 906,
          "trigger": ""
        }
      ],
      [
        {
          "id": 907,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 908,
          "trigger": "Lv.36"
        }
      ]
    ],
    "image": "./images/pokemon/0907.png",
    "shinyImage": "./images/pokemon/shiny/0907.png"
  },
  {
    "id": 908,
    "paddedId": "#0908",
    "fileId": "0908",
    "name": "魔幻假面喵",
    "nameEn": "Meowscarada",
    "nameJa": "マスカーニャ",
    "genus": "魔術師寶可夢",
    "generation": 9,
    "region": "帕底亞地區",
    "types": [
      "grass",
      "dark"
    ],
    "height": 1.5,
    "weight": 31.2,
    "abilities": [
      {
        "name": "茂盛",
        "desc": "ＨＰ減少的時候， 草屬性的招式威力會提高。",
        "isHidden": false
      },
      {
        "name": "變幻自如",
        "desc": "變為與自己使出的招式 相同的屬性。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 76,
      "atk": 110,
      "def": 70,
      "spa": 81,
      "spd": 70,
      "spe": 123,
      "total": 530
    },
    "flavorText": "會巧妙引開敵人的注意力，然後引爆牠在神不知鬼不覺間設置好的裝滿花粉的花炸彈。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 50,
    "eggGroups": [
      "陸上",
      "植物"
    ],
    "evolutionStages": [
      [
        {
          "id": 906,
          "trigger": ""
        }
      ],
      [
        {
          "id": 907,
          "trigger": "Lv.16"
        }
      ],
      [
        {
          "id": 908,
          "trigger": "Lv.36"
        }
      ]
    ],
    "image": "./images/pokemon/0908.png",
    "shinyImage": "./images/pokemon/shiny/0908.png"
  },
  {
    "id": 935,
    "paddedId": "#0935",
    "fileId": "0935",
    "name": "炭小侍",
    "nameEn": "Charcadet",
    "nameJa": "カルボウ",
    "genus": "小火星寶可夢",
    "generation": 9,
    "region": "帕底亞地區",
    "types": [
      "fire"
    ],
    "height": 0.6,
    "weight": 10.5,
    "abilities": [
      {
        "name": "引火",
        "desc": "受到火屬性的招式攻擊時， 吸收火焰，讓自己使出的 火屬性招式變強。",
        "isHidden": false
      },
      {
        "name": "火焰之軀",
        "desc": "有時會讓接觸到自己的 對手陷入灼傷狀態。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 40,
      "atk": 50,
      "def": 40,
      "spa": 50,
      "spd": 40,
      "spe": 35,
      "total": 255
    },
    "flavorText": "在進入戰鬥狀態後，火力會上升至攝氏１０００度。喜歡吃油脂含量高的樹果。",
    "rarity": "standard",
    "captureRate": 90,
    "baseHappiness": 50,
    "eggGroups": [
      "人形"
    ],
    "evolutionStages": [
      [
        {
          "id": 935,
          "trigger": ""
        }
      ],
      [
        {
          "id": 936,
          "trigger": "慶祝之鎧"
        },
        {
          "id": 937,
          "trigger": "咒術之鎧"
        }
      ]
    ],
    "image": "./images/pokemon/0935.png",
    "shinyImage": "./images/pokemon/shiny/0935.png"
  },
  {
    "id": 936,
    "paddedId": "#0936",
    "fileId": "0936",
    "name": "紅蓮鎧騎",
    "nameEn": "Armarouge",
    "nameJa": "グレンアルマ",
    "genus": "火戰士寶可夢",
    "generation": 9,
    "region": "帕底亞地區",
    "types": [
      "fire",
      "psychic"
    ],
    "height": 1.5,
    "weight": 85,
    "abilities": [
      {
        "name": "引火",
        "desc": "受到火屬性的招式攻擊時， 吸收火焰，讓自己使出的 火屬性招式變強。",
        "isHidden": false
      },
      {
        "name": "碎裂鎧甲",
        "desc": "因物理招式受到傷害時， 防禦會降低， 速度會大幅提高。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 85,
      "atk": 60,
      "def": 100,
      "spa": 125,
      "spd": 80,
      "spe": 75,
      "total": 525
    },
    "flavorText": "身上包裹著受到超能力和火焰能量強化的鎧甲。會釋放熾熱的火球。",
    "rarity": "standard",
    "captureRate": 25,
    "baseHappiness": 20,
    "eggGroups": [
      "人形"
    ],
    "evolutionStages": [
      [
        {
          "id": 935,
          "trigger": ""
        }
      ],
      [
        {
          "id": 936,
          "trigger": "慶祝之鎧"
        },
        {
          "id": 937,
          "trigger": "咒術之鎧"
        }
      ]
    ],
    "image": "./images/pokemon/0936.png",
    "shinyImage": "./images/pokemon/shiny/0936.png"
  },
  {
    "id": 937,
    "paddedId": "#0937",
    "fileId": "0937",
    "name": "蒼炎刃鬼",
    "nameEn": "Ceruledge",
    "nameJa": "ソウブレイズ",
    "genus": "火劍士寶可夢",
    "generation": 9,
    "region": "帕底亞地區",
    "types": [
      "fire",
      "ghost"
    ],
    "height": 1.6,
    "weight": 62,
    "abilities": [
      {
        "name": "引火",
        "desc": "受到火屬性的招式攻擊時， 吸收火焰，讓自己使出的 火屬性招式變強。",
        "isHidden": false
      },
      {
        "name": "碎裂鎧甲",
        "desc": "因物理招式受到傷害時， 防禦會降低， 速度會大幅提高。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 75,
      "atk": 125,
      "def": 80,
      "spa": 60,
      "spd": 100,
      "spe": 85,
      "total": 525
    },
    "flavorText": "憑藉滲進怨念的舊鎧甲而進化成的樣子。會毫不留情地斬斷敵人。",
    "rarity": "standard",
    "captureRate": 25,
    "baseHappiness": 20,
    "eggGroups": [
      "人形"
    ],
    "evolutionStages": [
      [
        {
          "id": 935,
          "trigger": ""
        }
      ],
      [
        {
          "id": 936,
          "trigger": "慶祝之鎧"
        },
        {
          "id": 937,
          "trigger": "咒術之鎧"
        }
      ]
    ],
    "image": "./images/pokemon/0937.png",
    "shinyImage": "./images/pokemon/shiny/0937.png"
  },
  {
    "id": 996,
    "paddedId": "#0996",
    "fileId": "0996",
    "name": "涼脊龍",
    "nameEn": "Frigibax",
    "nameJa": "セビエ",
    "genus": "冰鰭寶可夢",
    "generation": 9,
    "region": "帕底亞地區",
    "types": [
      "dragon",
      "ice"
    ],
    "height": 0.5,
    "weight": 17,
    "abilities": [
      {
        "name": "熱交換",
        "desc": "受到火屬性的招式攻擊時， 攻擊會提高。 不會陷入灼傷狀態。",
        "isHidden": false
      },
      {
        "name": "冰凍之軀",
        "desc": "天氣為冰雹時， 會漸漸回復ＨＰ。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 65,
      "atk": 75,
      "def": 45,
      "spa": 35,
      "spd": 45,
      "spe": 55,
      "total": 320
    },
    "flavorText": "棲息在岩石地帶或森林裡。會用背鰭的力量將巢穴裡的溫度降到如冷凍庫般寒冷。",
    "rarity": "standard",
    "captureRate": 45,
    "baseHappiness": 50,
    "eggGroups": [
      "礦物",
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 996,
          "trigger": ""
        }
      ],
      [
        {
          "id": 997,
          "trigger": "Lv.35"
        }
      ],
      [
        {
          "id": 998,
          "trigger": "Lv.54"
        }
      ]
    ],
    "image": "./images/pokemon/0996.png",
    "shinyImage": "./images/pokemon/shiny/0996.png"
  },
  {
    "id": 997,
    "paddedId": "#0997",
    "fileId": "0997",
    "name": "凍脊龍",
    "nameEn": "Arctibax",
    "nameJa": "セゴール",
    "genus": "冰鰭寶可夢",
    "generation": 9,
    "region": "帕底亞地區",
    "types": [
      "dragon",
      "ice"
    ],
    "height": 0.8,
    "weight": 30,
    "abilities": [
      {
        "name": "熱交換",
        "desc": "受到火屬性的招式攻擊時， 攻擊會提高。 不會陷入灼傷狀態。",
        "isHidden": false
      },
      {
        "name": "冰凍之軀",
        "desc": "天氣為冰雹時， 會漸漸回復ＨＰ。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 90,
      "atk": 95,
      "def": 66,
      "spa": 45,
      "spd": 65,
      "spe": 62,
      "total": 423
    },
    "flavorText": "會使出前空翻，並利用凍住背鰭形成的劍來攻擊對手。唯有具備強健的下盤才能練就此功夫。",
    "rarity": "standard",
    "captureRate": 25,
    "baseHappiness": 50,
    "eggGroups": [
      "礦物",
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 996,
          "trigger": ""
        }
      ],
      [
        {
          "id": 997,
          "trigger": "Lv.35"
        }
      ],
      [
        {
          "id": 998,
          "trigger": "Lv.54"
        }
      ]
    ],
    "image": "./images/pokemon/0997.png",
    "shinyImage": "./images/pokemon/shiny/0997.png"
  },
  {
    "id": 998,
    "paddedId": "#0998",
    "fileId": "0998",
    "name": "戟脊龍",
    "nameEn": "Baxcalibur",
    "nameJa": "セグレイブ",
    "genus": "冰龍寶可夢",
    "generation": 9,
    "region": "帕底亞地區",
    "types": [
      "dragon",
      "ice"
    ],
    "height": 2.1,
    "weight": 210,
    "abilities": [
      {
        "name": "熱交換",
        "desc": "受到火屬性的招式攻擊時， 攻擊會提高。 不會陷入灼傷狀態。",
        "isHidden": false
      },
      {
        "name": "冰凍之軀",
        "desc": "天氣為冰雹時， 會漸漸回復ＨＰ。",
        "isHidden": true
      }
    ],
    "stats": {
      "hp": 115,
      "atk": 145,
      "def": 92,
      "spa": 75,
      "spd": 86,
      "spe": 87,
      "total": 600
    },
    "flavorText": "會倒轉身體並從口中吐出冷氣，然後利用其推力朝敵人猛衝，以背鰭的劍給予致命一擊。",
    "rarity": "pseudo",
    "captureRate": 10,
    "baseHappiness": 50,
    "eggGroups": [
      "礦物",
      "龍"
    ],
    "evolutionStages": [
      [
        {
          "id": 996,
          "trigger": ""
        }
      ],
      [
        {
          "id": 997,
          "trigger": "Lv.35"
        }
      ],
      [
        {
          "id": 998,
          "trigger": "Lv.54"
        }
      ]
    ],
    "image": "./images/pokemon/0998.png",
    "shinyImage": "./images/pokemon/shiny/0998.png"
  },
  {
    "id": 1007,
    "paddedId": "#1007",
    "fileId": "1007",
    "name": "故勒頓",
    "nameEn": "Koraidon",
    "nameJa": "コライドン",
    "genus": "悖謬寶可夢",
    "generation": 9,
    "region": "帕底亞地區",
    "types": [
      "fighting",
      "dragon"
    ],
    "height": 2.5,
    "weight": 303,
    "abilities": [
      {
        "name": "緋紅脈動",
        "desc": "出場時，會將天氣變為晴朗。 日照很強時，會因為古代的脈動 而使攻擊升高。",
        "isHidden": false
      }
    ],
    "stats": {
      "hp": 100,
      "atk": 135,
      "def": 115,
      "spa": 85,
      "spd": 100,
      "spe": 135,
      "total": 670
    },
    "flavorText": "雖然長相相似，但頑強凶暴的程度卻是凌駕於摩托蜥之上。牠的生態等資訊目前一切不明。",
    "rarity": "legendary",
    "captureRate": 3,
    "baseHappiness": 0,
    "eggGroups": [
      "未發現"
    ],
    "evolutionStages": [
      [
        {
          "id": 1007,
          "trigger": ""
        }
      ]
    ],
    "image": "./images/pokemon/1007.png",
    "shinyImage": "./images/pokemon/shiny/1007.png"
  },
  {
    "id": 1008,
    "paddedId": "#1008",
    "fileId": "1008",
    "name": "密勒頓",
    "nameEn": "Miraidon",
    "nameJa": "ミライドン",
    "genus": "悖謬寶可夢",
    "generation": 9,
    "region": "帕底亞地區",
    "types": [
      "electric",
      "dragon"
    ],
    "height": 3.5,
    "weight": 240,
    "abilities": [
      {
        "name": "強子引擎",
        "desc": "出場時，會布下電氣場地。 在電氣場地時，會因為未來的機關 而使特攻升高。",
        "isHidden": false
      }
    ],
    "stats": {
      "hp": 100,
      "atk": 85,
      "def": 100,
      "spa": 135,
      "spd": 115,
      "spe": 135,
      "total": 670
    },
    "flavorText": "牠似乎就是古書裡所提及的鐵大蛇。傳說牠曾用雷電將大地化成了一片灰。",
    "rarity": "legendary",
    "captureRate": 3,
    "baseHappiness": 0,
    "eggGroups": [
      "未發現"
    ],
    "evolutionStages": [
      [
        {
          "id": 1008,
          "trigger": ""
        }
      ]
    ],
    "image": "./images/pokemon/1008.png",
    "shinyImage": "./images/pokemon/shiny/1008.png"
  }
];
