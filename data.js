var APP_DATA = {
  "scenes": [
    {
      "id": "0-panorama_outdoor",
      "name": "panorama_outdoor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.0019689926403874125,
          "pitch": 0.21764641538386087,
          "rotation": 0,
          "target": "1-panorama_int"
        },
        {
          "yaw": 0.9293918755854982,
          "pitch": 0.04066471729466059,
          "rotation": 5.497787143782138,
          "target": "3-garden"
        },
        {
          "yaw": -1.1991919918003333,
          "pitch": 0.03610720333645823,
          "rotation": 0,
          "target": "2-panorama_int2"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -0.6238800427054088,
          "pitch": -0.3080520989953861,
          "title": "노출콘크리트 전원주택",
          "text": "주소지, 대지 면적, 특징"
        }
      ]
    },
    {
      "id": "1-panorama_int",
      "name": "panorama_int",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.9422340336521433,
          "pitch": 0.049991612637098726,
          "rotation": 1.5707963267948966,
          "target": "0-panorama_outdoor"
        },
        {
          "yaw": -0.4926540034702569,
          "pitch": -0.0019023971824729813,
          "rotation": 5.497787143782138,
          "target": "3-garden"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-panorama_int2",
      "name": "panorama_int2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.035643963573280146,
          "pitch": 0.18522309900959044,
          "rotation": 0,
          "target": "1-panorama_int"
        },
        {
          "yaw": 0.6007980072672758,
          "pitch": 0.038646603758454745,
          "rotation": 1.5707963267948966,
          "target": "0-panorama_outdoor"
        },
        {
          "yaw": -0.3129498874678376,
          "pitch": 0.010617506029431567,
          "rotation": 5.497787143782138,
          "target": "3-garden"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-garden",
      "name": "garden",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 3.04371131891363,
          "pitch": -0.017048368478697284,
          "rotation": 5.497787143782138,
          "target": "2-panorama_int2"
        },
        {
          "yaw": 2.7958262995803533,
          "pitch": 0.10264754406960819,
          "rotation": 11.780972450961727,
          "target": "1-panorama_int"
        },
        {
          "yaw": 2.003478551022427,
          "pitch": 0.0830615707397726,
          "rotation": 4.71238898038469,
          "target": "0-panorama_outdoor"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
