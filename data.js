// [장소 데이터] 총 357건
const placeData = {
    "114EXIT001": {
        "station": "계산역",
        "title": "계산역 1번 출입구",
        "phone": "032-546-3151",
        "image_name": "114.jpg",
        "x_percent": 78.07,
        "y_percent": 25.86,
        "marker_type": "pin",
        "marker_color": "blue"
    },
    "761ES001": {
        "station": "석남역",
        "title": "석남역(7호선) 상선승강장",
        "phone": "032-451-1402",
        "image_name": "761.jpg",
        "x_percent": 65.57,
        "y_percent": 84.31,
        "marker_type": "beacon",
        "marker_color": "green"
    },
    "201TOILET": {
        "station": "검단오류역",
        "title": "검단오류역 지상 2층 대합실 게이트 밖",
        "phone": "032-451-4301",
        "image_name": "201.jpg"
    },
    "201ES001": {
        "station": "검단오류역",
        "title": "검단오류역 지상 1층 2번 출구",
        "phone": "032-451-4301",
        "image_name": "201.jpg"
    },
    "201ES002": {
        "station": "검단오류역",
        "title": "검단오류역 지상 2층 2번 출구 방향",
        "phone": "032-451-4301",
        "image_name": "201.jpg"
    },
    "201ES003": {
        "station": "검단오류역",
        "title": "검단오류역 지상 2층 상선",
        "phone": "032-451-4301",
        "image_name": "201.jpg"
    },
    "201ES004": {
        "station": "검단오류역",
        "title": "검단오류역 지상 3층 상선",
        "phone": "032-451-4301",
        "image_name": "201.jpg"
    },
    "201ES005": {
        "station": "검단오류역",
        "title": "검단오류역 지상 2층 하선",
        "phone": "032-451-4301",
        "image_name": "201.jpg"
    },
    "201ES006": {
        "station": "검단오류역",
        "title": "검단오류역 지상 3층 하선",
        "phone": "032-451-4301",
        "image_name": "201.jpg"
    },
    "201STAIR001": {
        "station": "검단오류역",
        "title": "검단오류역 지상 2층 대합실 -> 1번 출구",
        "phone": "032-451-4301",
        "image_name": "201.jpg"
    },
    "201STAIR002": {
        "station": "검단오류역",
        "title": "검단오류역 지상 2층 대합실 -> 상선 승강장",
        "phone": "032-451-4301",
        "image_name": "201.jpg"
    },
    "201STAIR003": {
        "station": "검단오류역",
        "title": "검단오류역 지상 2층 대합실 -> 하선 승강장",
        "phone": "032-451-4301",
        "image_name": "201.jpg"
    },
    "202TOILET": {
        "station": "왕길역",
        "title": "왕길역 (지상 2층) 대합실",
        "phone": "032-451-4302",
        "image_name": "202.jpg"
    },
    "202ES001": {
        "station": "왕길역",
        "title": "왕길역 (지상 2층) 1번 출구 방향",
        "phone": "032-451-4302",
        "image_name": "202.jpg"
    },
    "202ES002": {
        "station": "왕길역",
        "title": "왕길역 (지상 1층) 1번 출구",
        "phone": "032-451-4302",
        "image_name": "202.jpg"
    },
    "202ES003": {
        "station": "왕길역",
        "title": "왕길역 (지상 3층) 검단오류 방면 승강장 방향",
        "phone": "032-451-4302",
        "image_name": "202.jpg"
    },
    "202ES004": {
        "station": "왕길역",
        "title": "왕길역 (지상 2층) 대합실",
        "phone": "032-451-4302",
        "image_name": "202.jpg"
    },
    "202ES005": {
        "station": "왕길역",
        "title": "왕길역 (지상 3층) 운연 방면 승강장 방향",
        "phone": "032-451-4302",
        "image_name": "202.jpg"
    },
    "202ES006": {
        "station": "왕길역",
        "title": "왕길역 (지상 2층) 대합실",
        "phone": "032-451-4302",
        "image_name": "202.jpg"
    },
    "202STAIR001": {
        "station": "왕길역",
        "title": "왕길역 (지상 2층) 2번 출구",
        "phone": "032-451-4302",
        "image_name": "202.jpg"
    },
    "202STAIR002": {
        "station": "왕길역",
        "title": "왕길역 검단오류 방면 승강장 <-> 대합실 방향",
        "phone": "032-451-4302",
        "image_name": "202.jpg"
    },
    "202STAIR003": {
        "station": "왕길역",
        "title": "왕길역 운연 방면 승강장 <-> 대합실 방향",
        "phone": "032-451-4302",
        "image_name": "202.jpg"
    },
    "203TOILET": {
        "station": "검단사거리역",
        "title": "검단사거리역 지하 1층 1번출구 측",
        "phone": "032-451-4303",
        "image_name": "203.jpg"
    },
    "203ES001": {
        "station": "검단사거리역",
        "title": "검단사거리역 지하 1층 상선승강장측 대합실",
        "phone": "032-451-4303",
        "image_name": "203.jpg"
    },
    "203ES002": {
        "station": "검단사거리역",
        "title": "검단사거리역 지하 2층 상선승강장",
        "phone": "032-451-4303",
        "image_name": "203.jpg"
    },
    "203ES003": {
        "station": "검단사거리역",
        "title": "검단사거리역 지하 1층 하선승강장측 대합실",
        "phone": "032-451-4303",
        "image_name": "203.jpg"
    },
    "203ES004": {
        "station": "검단사거리역",
        "title": "검단사거리역 지하 2층 하선승강장",
        "phone": "032-451-4303",
        "image_name": "203.jpg"
    },
    "203ES005": {
        "station": "검단사거리역",
        "title": "검단사거리역 지하 1층 1번출구 방향",
        "phone": "032-451-4303",
        "image_name": "203.jpg"
    },
    "203STAIR001": {
        "station": "검단사거리역",
        "title": "검단사거리역 지하 2층 상선승강장",
        "phone": "032-451-4303",
        "image_name": "203.jpg"
    },
    "203STAIR002": {
        "station": "검단사거리역",
        "title": "검단사거리역 지하 2층 하선승강장",
        "phone": "032-451-4303",
        "image_name": "203.jpg"
    },
    "203STAIR003": {
        "station": "검단사거리역",
        "title": "검단사거리역 지하 1층 1번출구 방향",
        "phone": "032-451-4303",
        "image_name": "203.jpg"
    },
    "203STAIR004": {
        "station": "검단사거리역",
        "title": "검단사거리역 지하 1층 2번출구 방향",
        "phone": "032-451-4303",
        "image_name": "203.jpg"
    },
    "203STAIR005": {
        "station": "검단사거리역",
        "title": "검단사거리역 지하 1층 3번출구 방향",
        "phone": "032-451-4303",
        "image_name": "203.jpg"
    },
    "204TOILET": {
        "station": "마전역",
        "title": "마전역 지하1층 3번 출구 측",
        "phone": "032-451-4304",
        "image_name": "204.jpg"
    },
    "204ES001": {
        "station": "마전역",
        "title": "마전역 (지하1층) 상선승강장 방향",
        "phone": "032-451-4304",
        "image_name": "204.jpg"
    },
    "204ES002": {
        "station": "마전역",
        "title": "마전역 (지하3층) 상선승강장",
        "phone": "032-451-4304",
        "image_name": "204.jpg"
    },
    "204ES003": {
        "station": "마전역",
        "title": "마전역 (지하1층) 하선승강장 방향",
        "phone": "032-451-4304",
        "image_name": "204.jpg"
    },
    "204ES004": {
        "station": "마전역",
        "title": "마전역 (지하3층) 하선승강장",
        "phone": "032-451-4304",
        "image_name": "204.jpg"
    },
    "204ES005": {
        "station": "마전역",
        "title": "마전역 (지상1층) 1번 출구 방향",
        "phone": "032-451-4304",
        "image_name": "204.jpg"
    },
    "204ES006": {
        "station": "마전역",
        "title": "마전역 (지하1층) 1번 출구 방향",
        "phone": "032-451-4304",
        "image_name": "204.jpg"
    },
    "204STAIR001": {
        "station": "마전역",
        "title": "마전역 지하1층 1번 출구 방향",
        "phone": "032-451-4304",
        "image_name": "204.jpg"
    },
    "204STAIR002": {
        "station": "마전역",
        "title": "마전역 지하1층 2번 출구 방향",
        "phone": "032-451-4304",
        "image_name": "204.jpg"
    },
    "204STAIR003": {
        "station": "마전역",
        "title": "마전역 지하1층 3번 출구 방향",
        "phone": "032-451-4304",
        "image_name": "204.jpg"
    },
    "204STAIR004": {
        "station": "마전역",
        "title": "마전역 지하2층 중층",
        "phone": "032-451-4304",
        "image_name": "204.jpg"
    },
    "204STAIR005": {
        "station": "마전역",
        "title": "마전역 지하3층 상선승강장",
        "phone": "032-451-4304",
        "image_name": "204.jpg"
    },
    "204STAIR006": {
        "station": "마전역",
        "title": "마전역 지하3층 하선승강장",
        "phone": "032-451-4304",
        "image_name": "204.jpg"
    },
    "205STAIR001": {
        "station": "완정역",
        "title": "완정역 3번 출구 ➡ 대합실 방향",
        "phone": "032-451-4305",
        "image_name": "205.jpg"
    },
    "205STAIR002": {
        "station": "완정역",
        "title": "완정역 4번 출구 ➡ 대합실 방향",
        "phone": "032-451-4305",
        "image_name": "205.jpg"
    },
    "205STAIR003": {
        "station": "완정역",
        "title": "완정역 대합실(B1) ➡ 대합실(B2) 방향",
        "phone": "032-451-4305",
        "image_name": "205.jpg"
    },
    "205STAIR004": {
        "station": "완정역",
        "title": "완정역 대합실(B2) ➡ 상선 승강장 방향",
        "phone": "032-451-4305",
        "image_name": "205.jpg"
    },
    "205STAIR005": {
        "station": "완정역",
        "title": "완정역 대합실(B2) ➡ 하선 승강장 방향",
        "phone": "032-451-4305",
        "image_name": "205.jpg"
    },
    "205ES001": {
        "station": "완정역",
        "title": "완정역 (지하1층) 1번 출구방향",
        "phone": "032-451-4305",
        "image_name": "205.jpg"
    },
    "205ES002": {
        "station": "완정역",
        "title": "완정역 (지하1층) 1번 출구방향",
        "phone": "032-451-4305",
        "image_name": "205.jpg"
    },
    "205ES003": {
        "station": "완정역",
        "title": "완정역 (지하1층) 2번 출구방향",
        "phone": "032-451-4305",
        "image_name": "205.jpg"
    },
    "205ES004": {
        "station": "완정역",
        "title": "완정역 (지하1층) 2번 출구방향",
        "phone": "032-451-4305",
        "image_name": "205.jpg"
    },
    "205ES005": {
        "station": "완정역",
        "title": "완정역 (지하2층)",
        "phone": "032-451-4305",
        "image_name": "205.jpg"
    },
    "205ES006": {
        "station": "완정역",
        "title": "완정역 (지하2층)",
        "phone": "032-451-4305",
        "image_name": "205.jpg"
    },
    "205ES007": {
        "station": "완정역",
        "title": "완정역 (지하3층 상선)",
        "phone": "032-451-4305",
        "image_name": "205.jpg"
    },
    "205ES008": {
        "station": "완정역",
        "title": "완정역 (지하3층 상선)",
        "phone": "032-451-4305",
        "image_name": "205.jpg"
    },
    "205ES009": {
        "station": "완정역",
        "title": "완정역 (지하3층 하선)",
        "phone": "032-451-4305",
        "image_name": "205.jpg"
    },
    "205ES010": {
        "station": "완정역",
        "title": "완정역 (지하3층 하선)",
        "phone": "032-451-4305",
        "image_name": "205.jpg"
    },
    "205TOILET001": {
        "station": "완정역",
        "title": "완정역 대합실(B1) 남자(장애인) 화장실",
        "phone": "032-451-4305",
        "image_name": "205.jpg"
    },
    "205TOILET002": {
        "station": "완정역",
        "title": "완정역 대합실(B1) 여자(장애인) 화장실",
        "phone": "032-451-4305",
        "image_name": "205.jpg"
    },
    "206TOILET": {
        "station": "독정역",
        "title": "독정역 지하 1층 대합실 게이트 밖",
        "phone": "032-451-4306",
        "image_name": "206.jpg"
    },
    "206ES001": {
        "station": "독정역",
        "title": "독정역 (지하 1층) 1번출구 방향",
        "phone": "032-451-4306",
        "image_name": "206.jpg"
    },
    "206ES002": {
        "station": "독정역",
        "title": "독정역 (지상 1층) 1번 출구",
        "phone": "032-451-4306",
        "image_name": "206.jpg"
    },
    "206ES003": {
        "station": "독정역",
        "title": "독정역 (지하 1층) 3번출구 방향",
        "phone": "032-451-4306",
        "image_name": "206.jpg"
    },
    "206ES004": {
        "station": "독정역",
        "title": "독정역 (지상 1층) 3번출구",
        "phone": "032-451-4306",
        "image_name": "206.jpg"
    },
    "206STAIR001": {
        "station": "독정역",
        "title": "독정역 지하 1층 대합실 ↔ 2번출구",
        "phone": "032-451-4306",
        "image_name": "206.jpg"
    },
    "206STAIR002": {
        "station": "독정역",
        "title": "독정역 지하 1층 대합실 ↔ 지하 2층 대합실",
        "phone": "032-451-4306",
        "image_name": "206.jpg"
    },
    "206ES005": {
        "station": "독정역",
        "title": "독정역 (지하 1층 대합실 방향) 지하 2층 대합실",
        "phone": "032-451-4306",
        "image_name": "206.jpg"
    },
    "206STAIR003": {
        "station": "독정역",
        "title": "독정역 (상선승강장 방향) 지하 2층 대합실",
        "phone": "032-451-4306",
        "image_name": "206.jpg"
    },
    "206ES006": {
        "station": "독정역",
        "title": "독정역 (상선승강장 방향) 지하 2층 대합실",
        "phone": "032-451-4306",
        "image_name": "206.jpg"
    },
    "206ES007": {
        "station": "독정역",
        "title": "독정역 (지하 3층) 상선승강장",
        "phone": "032-451-4306",
        "image_name": "206.jpg"
    },
    "206STAIR004": {
        "station": "독정역",
        "title": "독정역 (하선승강장 방향) 지하 2층 대합실",
        "phone": "032-451-4306",
        "image_name": "206.jpg"
    },
    "206ES008": {
        "station": "독정역",
        "title": "독정역 (하선승강장 방향) 지하 2층 대합실",
        "phone": "032-451-4306",
        "image_name": "206.jpg"
    },
    "206ES009": {
        "station": "독정역",
        "title": "독정역 (지하 3층) 하선승강장",
        "phone": "032-451-4306",
        "image_name": "206.jpg"
    },
    "207TOILET": {
        "station": "검암역",
        "title": "검암역 (지상 2층) 대합실 게이트 밖, 3번 출구 방향",
        "phone": "032-451-4307",
        "image_name": "207.jpg"
    },
    "207ES001": {
        "station": "검암역",
        "title": "검암역 (지상 1층) 2번 출구 방향",
        "phone": "032-451-4307",
        "image_name": "207.jpg"
    },
    "207ES002": {
        "station": "검암역",
        "title": "검암역 (지상 2층) 2번 출구 방향",
        "phone": "032-451-4307",
        "image_name": "207.jpg"
    },
    "207ES003": {
        "station": "검암역",
        "title": "검암역 (지상 1층) 환승통로",
        "phone": "032-451-4307",
        "image_name": "207.jpg"
    },
    "207ES004": {
        "station": "검암역",
        "title": "검암역 (지상 2층) 환승통로",
        "phone": "032-451-4307",
        "image_name": "207.jpg"
    },
    "207ES005": {
        "station": "검암역",
        "title": "검암역 (지상 2층) 지상 3층 대합실 방향",
        "phone": "032-451-4307",
        "image_name": "207.jpg"
    },
    "207ES006": {
        "station": "검암역",
        "title": "검암역 (지상 3층) 지상 2층 대합실 방향",
        "phone": "032-451-4307",
        "image_name": "207.jpg"
    },
    "207ES007": {
        "station": "검암역",
        "title": "검암역 (지상 4층) 지상 3층 대합실 방향",
        "phone": "032-451-4307",
        "image_name": "207.jpg"
    },
    "207ES008": {
        "station": "검암역",
        "title": "검암역 (지상 3층) 지상 4층 상선승강장 방향",
        "phone": "032-451-4307",
        "image_name": "207.jpg"
    },
    "207ES009": {
        "station": "검암역",
        "title": "검암역 (지상 4층) 지상 3층 대합실 방향",
        "phone": "032-451-4307",
        "image_name": "207.jpg"
    },
    "207ES010": {
        "station": "검암역",
        "title": "검암역 (지상 3층) 지상 4층 하선승강장 방향",
        "phone": "032-451-4307",
        "image_name": "207.jpg"
    },
    "207STAIR001": {
        "station": "검암역",
        "title": "검암역 (지상 2층) 대합실 ↔ 2번 출구 방향",
        "phone": "032-451-4307",
        "image_name": "207.jpg"
    },
    "207STAIR002": {
        "station": "검암역",
        "title": "검암역 지상 2층 대합실 ↔ 지상 3층 대합실",
        "phone": "032-451-4307",
        "image_name": "207.jpg"
    },
    "207STAIR003": {
        "station": "검암역",
        "title": "검암역 지상 3층 대합실 ↔ 지상 4층 상선승강장",
        "phone": "032-451-4307",
        "image_name": "207.jpg"
    },
    "207STAIR004": {
        "station": "검암역",
        "title": "검암역 지상 3층 대합실 ↔ 지상 4층 상선승강장",
        "phone": "032-451-4307",
        "image_name": "207.jpg"
    },
    "208TOILET": {
        "station": "검바위역",
        "title": "검바위역 지상 2층 대합실",
        "phone": "032-451-4308",
        "image_name": "208.jpg"
    },
    "208ES001": {
        "station": "검바위역",
        "title": "검바위역 (4번 출구) 지상 1층",
        "phone": "032-451-4308",
        "image_name": "208.jpg"
    },
    "208ES002": {
        "station": "검바위역",
        "title": "검바위역 (4번 출구 )지상 2층",
        "phone": "032-451-4308",
        "image_name": "208.jpg"
    },
    "208ES003": {
        "station": "검바위역",
        "title": "검바위역 (상선승강장 방향) 지상 2층 대합실",
        "phone": "032-451-4308",
        "image_name": "208.jpg"
    },
    "208ES004": {
        "station": "검바위역",
        "title": "검바위역 (대합실 방향) 지상 3층 상선 승강장",
        "phone": "032-451-4308",
        "image_name": "208.jpg"
    },
    "208ES005": {
        "station": "검바위역",
        "title": "검바위역 (하선승강장 방향) 지상 2층 대합실",
        "phone": "032-451-4308",
        "image_name": "208.jpg"
    },
    "208ES006": {
        "station": "검바위역",
        "title": "검바위역 (대합실 방향) 지상 3층 하선 승강장",
        "phone": "032-451-4308",
        "image_name": "208.jpg"
    },
    "208STAIR001": {
        "station": "검바위역",
        "title": "검바위역 외부 출구 1번 및 2번 합류 지점",
        "phone": "032-451-4308",
        "image_name": "208.jpg"
    },
    "208STAIR002": {
        "station": "검바위역",
        "title": "검바위역 외부 출구 3번",
        "phone": "032-451-4308",
        "image_name": "208.jpg"
    },
    "209TOILET": {
        "station": "아시아드경기장역",
        "title": "아시아드경기장역 지하 1층 3번 출구 측",
        "phone": "032-451-4309",
        "image_name": "209.jpg",
        "x_percent": 46.1,
        "y_percent": 59.32,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "209ES001": {
        "station": "아시아드경기장역",
        "title": "아시아드경기장역 (지하 2층) 상선승강장",
        "phone": "032-451-4309",
        "image_name": "209.jpg",
        "x_percent": 67.76,
        "y_percent": 71.8,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "209ES002": {
        "station": "아시아드경기장역",
        "title": "아시아드경기장역 (지하 1층) 대합실",
        "phone": "032-451-4309",
        "image_name": "209.jpg",
        "x_percent": 53.53,
        "y_percent": 42.96,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "209ES003": {
        "station": "아시아드경기장역",
        "title": "아시아드경기장역 (지하 2층) 하선승강장",
        "phone": "032-451-4309",
        "image_name": "209.jpg",
        "x_percent": 70.61,
        "y_percent": 81.48,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "209ES004": {
        "station": "아시아드경기장역",
        "title": "아시아드경기장역 (지하 1층) 대합실",
        "phone": "032-451-4309",
        "image_name": "209.jpg",
        "x_percent": 58.97,
        "y_percent": 51.79,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "209ES005": {
        "station": "아시아드경기장역",
        "title": "아시아드경기장역 (지하 1층) 1번 출구 방향",
        "phone": "032-451-4309",
        "image_name": "209.jpg",
        "x_percent": 24.57,
        "y_percent": 44.47,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "209ES006": {
        "station": "아시아드경기장역",
        "title": "아시아드경기장역 (지상 1층) 1번 출구 방향",
        "phone": "032-451-4309",
        "image_name": "209.jpg",
        "x_percent": 2.54,
        "y_percent": 19.72,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "209ES007": {
        "station": "아시아드경기장역",
        "title": "아시아드경기장역 (지하 1층) 4번 출구 방향",
        "phone": "032-451-4309",
        "image_name": "209.jpg",
        "x_percent": 30.62,
        "y_percent": 62.76,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "209ES008": {
        "station": "아시아드경기장역",
        "title": "아시아드경기장역 (지상 1층) 4번 출구 방향",
        "phone": "032-451-4309",
        "image_name": "209.jpg",
        "x_percent": 6.5,
        "y_percent": 36.08,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "209STAIR001": {
        "station": "아시아드경기장역",
        "title": "아시아드경기장역 3번 출구 계단",
        "phone": "032-451-4309",
        "image_name": "209.jpg",
        "x_percent": 45.73,
        "y_percent": 59.32,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "209STAIR002": {
        "station": "아시아드경기장역",
        "title": "아시아드경기장역 2번 출구 계단",
        "phone": "032-451-4309",
        "image_name": "209.jpg",
        "x_percent": 39.42,
        "y_percent": 43.61,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "209STAIR003": {
        "station": "아시아드경기장역",
        "title": "아시아드경기장역 지하 2층 하선 승강장 -> 지하 1층 대합실 방향",
        "phone": "032-451-4309",
        "image_name": "209.jpg",
        "x_percent": 40.9,
        "y_percent": 87.73,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "209STAIR004": {
        "station": "아시아드경기장역",
        "title": "아시아드경기장역 지하 2층 상선 승강장 -> 지하 1층 대합실 방향",
        "phone": "032-451-4309",
        "image_name": "209.jpg",
        "x_percent": 37.81,
        "y_percent": 77.61,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "210TOILET": {
        "station": "서해구청역",
        "title": "서해구청역 지하 1층 대합실 게이트 밖",
        "phone": "032-451-4310",
        "image_name": "210.jpg",
        "x_percent": 36.08,
        "y_percent": 37.59,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "210ES001": {
        "station": "서해구청역",
        "title": "서해구청역 지하 2층 중층 상선승강장측 대합실",
        "phone": "032-451-4310",
        "image_name": "210.jpg",
        "x_percent": 59.7,
        "y_percent": 66.14,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "210ES002": {
        "station": "서해구청역",
        "title": "서해구청역 지하 3층 상선승강장",
        "phone": "032-451-4310",
        "image_name": "210.jpg",
        "x_percent": 68.64,
        "y_percent": 86.16,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "210ES003": {
        "station": "서해구청역",
        "title": "서해구청역 지하 2층 중층 하선승강장측 대합실",
        "phone": "032-451-4310",
        "image_name": "210.jpg",
        "x_percent": 62.05,
        "y_percent": 56.76,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "210ES004": {
        "station": "서해구청역",
        "title": "서해구청역 지하 3층 하선승강장",
        "phone": "032-451-4310",
        "image_name": "210.jpg",
        "x_percent": 71.25,
        "y_percent": 76.22,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "210ES005": {
        "station": "서해구청역",
        "title": "서해구청역 지하 2층 중층 하선승강장측 대합실",
        "phone": "032-451-4310",
        "image_name": "210.jpg",
        "x_percent": 57.99,
        "y_percent": 59.38,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "210ES006": {
        "station": "서해구청역",
        "title": "서해구청역 지하 1층 대합실",
        "phone": "032-451-4310",
        "image_name": "210.jpg",
        "x_percent": 46.53,
        "y_percent": 37.85,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "210ES007": {
        "station": "서해구청역",
        "title": "서해구청역 지하 1층 1번 출구 방향",
        "phone": "032-451-4310",
        "image_name": "210.jpg",
        "x_percent": 41.38,
        "y_percent": 47.65,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "210ES008": {
        "station": "서해구청역",
        "title": "서해구청역 1층 1번 출구",
        "phone": "032-451-4310",
        "image_name": "210.jpg",
        "x_percent": 59.72,
        "y_percent": 34.18,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "210ES009": {
        "station": "서해구청역",
        "title": "서해구청역 지하 1층 4번 출구 방향",
        "phone": "032-451-4310",
        "image_name": "210.jpg",
        "x_percent": 50.68,
        "y_percent": 31.92,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "210ES010": {
        "station": "서해구청역",
        "title": "서해구청역 1층 4번 출구",
        "phone": "032-451-4310",
        "image_name": "210.jpg",
        "x_percent": 69,
        "y_percent": 18.85,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "210STAIR001": {
        "station": "서해구청역",
        "title": "서해구청역 지하 3층 상선승강장",
        "phone": "032-451-4310",
        "image_name": "210.jpg",
        "x_percent": 44.49,
        "y_percent": 78.85,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "210STAIR002": {
        "station": "서해구청역",
        "title": "서해구청역 지하 3층 하선승강장",
        "phone": "032-451-4310",
        "image_name": "210.jpg",
        "x_percent": 47.46,
        "y_percent": 69.01,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "210STAIR003": {
        "station": "서해구청역",
        "title": "서해구청역 지하 2층 대합실",
        "phone": "032-451-4310",
        "image_name": "210.jpg",
        "x_percent": 59.72,
        "y_percent": 60.68,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "210STAIR004": {
        "station": "서해구청역",
        "title": "서해구청역 2번 출구",
        "phone": "032-451-4310",
        "image_name": "210.jpg",
        "x_percent": 30.51,
        "y_percent": 44.4,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "210STAIR005": {
        "station": "서해구청역",
        "title": "서해구청역 3번 출구",
        "phone": "032-451-4310",
        "image_name": "210.jpg",
        "x_percent": 28.53,
        "y_percent": 30.78,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "211TOILET001": {
        "station": "가정역",
        "title": "가정역 6번 출구 측 지하1층",
        "phone": "032-451-4311",
        "image_name": "211.jpg",
        "x_percent": 53.73,
        "y_percent": 26.94,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "211TOILET002": {
        "station": "가정역",
        "title": "가정역 5번 출구 측 지하1층",
        "phone": "032-451-4311",
        "image_name": "211.jpg",
        "x_percent": 30.52,
        "y_percent": 30.27,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "211ES001": {
        "station": "가정역",
        "title": "가정역 (6번출구 측 지하 2층) 상선 방면 대합실",
        "phone": "032-451-4311",
        "image_name": "211.jpg",
        "x_percent": 79.05,
        "y_percent": 67.77,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "211ES002": {
        "station": "가정역",
        "title": "가정역 (지하 3층) 상선승강장",
        "phone": "032-451-4311",
        "image_name": "211.jpg",
        "x_percent": 72.7,
        "y_percent": 87.49,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "211ES003": {
        "station": "가정역",
        "title": "가정역 (5번출구 측 지하 2층) 상선 방면 대합실",
        "phone": "032-451-4311",
        "image_name": "211.jpg",
        "x_percent": 46.8,
        "y_percent": 75.41,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "211ES004": {
        "station": "가정역",
        "title": "가정역 (지하 3층) 상선승강장",
        "phone": "032-451-4311",
        "image_name": "211.jpg",
        "x_percent": 55.73,
        "y_percent": 92.09,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "211ES005": {
        "station": "가정역",
        "title": "가정역 (5번출구 측 지하2층) 하선 방면 대합실",
        "phone": "032-451-4311",
        "image_name": "211.jpg",
        "x_percent": 42.9,
        "y_percent": 71.12,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "211ES006": {
        "station": "가정역",
        "title": "가정역 (지하 3층) 하선승강장",
        "phone": "032-451-4311",
        "image_name": "211.jpg",
        "x_percent": 50.21,
        "y_percent": 87.28,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "211ES007": {
        "station": "가정역",
        "title": "가정역 (6번출구 측 지하2층) 상선방면 대합실",
        "phone": "032-451-4311",
        "image_name": "211.jpg",
        "x_percent": 76.23,
        "y_percent": 63.84,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "211ES008": {
        "station": "가정역",
        "title": "가정역 (6번출구 측 지하2층) 하선방면 대합실",
        "phone": "032-451-4311",
        "image_name": "211.jpg",
        "x_percent": 66.84,
        "y_percent": 83.54,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "211ES009": {
        "station": "가정역",
        "title": "가정역 (6번출구 측 지하2층) 중층 방면",
        "phone": "032-451-4311",
        "image_name": "211.jpg",
        "x_percent": 78.4,
        "y_percent": 66.31,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "211ES010": {
        "station": "가정역",
        "title": "가정역 6번출구 측 중층",
        "phone": "032-451-4311",
        "image_name": "211.jpg",
        "x_percent": 66.38,
        "y_percent": 55.07,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "211ES011": {
        "station": "가정역",
        "title": "가정역 (5번출구 측 지하2층) 하선방면 대합실",
        "phone": "032-451-4311",
        "image_name": "211.jpg",
        "x_percent": 44.25,
        "y_percent": 72.73,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "211ES012": {
        "station": "가정역",
        "title": "가정역 (5번출구 측 중층) 지하2층 방면",
        "phone": "032-451-4311",
        "image_name": "211.jpg",
        "x_percent": 55.63,
        "y_percent": 56.35,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "211ES013": {
        "station": "가정역",
        "title": "가정역 (6번출구 측 중층) 지하1층 방면",
        "phone": "032-451-4311",
        "image_name": "211.jpg",
        "x_percent": 68.01,
        "y_percent": 56.67,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "211ES014": {
        "station": "가정역",
        "title": "가정역 (6번출구 측 지하1층) 중층 방면",
        "phone": "032-451-4311",
        "image_name": "211.jpg",
        "x_percent": 75.78,
        "y_percent": 42.01,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "211ES015": {
        "station": "가정역",
        "title": "가정역 (5번출구 측 중층) 지하1층 방면",
        "phone": "032-451-4311",
        "image_name": "211.jpg",
        "x_percent": 55.45,
        "y_percent": 56.67,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "211ES016": {
        "station": "가정역",
        "title": "가정역 (5번출구 측 지하1층) 중층 방면",
        "phone": "032-451-4311",
        "image_name": "211.jpg",
        "x_percent": 46.87,
        "y_percent": 43.3,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "211ES017": {
        "station": "가정역",
        "title": "가정역 (지하1층) 5번 출구 방면",
        "phone": "032-451-4311",
        "image_name": "211.jpg",
        "x_percent": 30.7,
        "y_percent": 30.67,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "211ES018": {
        "station": "가정역",
        "title": "가정역 (지상1층) 5번 출구 방면",
        "phone": "032-451-4311",
        "image_name": "211.jpg",
        "x_percent": 25.45,
        "y_percent": 6.27,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "211STAIR001": {
        "station": "가정역",
        "title": "가정역 5번출구 측 지하1층 ↔ 지하2층",
        "phone": "032-451-4311",
        "image_name": "211.jpg",
        "x_percent": 53.45,
        "y_percent": 46.27,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "211STAIR002": {
        "station": "가정역",
        "title": "가정역 (지하 1층) 6번출구 ↔ 외부출입구",
        "phone": "032-451-4311",
        "image_name": "211.jpg",
        "x_percent": 53.45,
        "y_percent": 26.6,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "211STAIR003": {
        "station": "가정역",
        "title": "가정역 6번출구 측 지하1층 ↔ 지하2층",
        "phone": "032-451-4311",
        "image_name": "211.jpg",
        "x_percent": 67.24,
        "y_percent": 40.11,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "212TOILET": {
        "station": "가정중앙시장역",
        "title": "가정중앙시장역 지하1층 1번출구 측",
        "phone": "032-451-4312",
        "image_name": "212.jpg",
        "x_percent": 25.06,
        "y_percent": 33.16,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "212STAIR001": {
        "station": "가정중앙시장역",
        "title": "가정중앙시장역 1번 출구 ES 옆 인접 계단",
        "phone": "032-451-4312",
        "image_name": "212.jpg",
        "x_percent": 32.49,
        "y_percent": 32,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "212STAIR002": {
        "station": "가정중앙시장역",
        "title": "가정중앙시장역 2번 출구 계단",
        "phone": "032-451-4312",
        "image_name": "212.jpg",
        "x_percent": 21.6,
        "y_percent": 46.49,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "212STAIR003": {
        "station": "가정중앙시장역",
        "title": "가정중앙시장역 (지하1층)대합실-> (지하2층)상선승강장",
        "phone": "032-451-4312",
        "image_name": "212.jpg",
        "x_percent": 37.07,
        "y_percent": 40.31,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "212STAIR004": {
        "station": "가정중앙시장역",
        "title": "가정중앙시장역 (지하1층)대합실-> (지하2층)상선승강장",
        "phone": "032-451-4312",
        "image_name": "212.jpg",
        "x_percent": 31.75,
        "y_percent": 47.84,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "212ES001": {
        "station": "가정중앙시장역",
        "title": "가정중앙시장역 (지하1층) 1번출구방면",
        "phone": "032-451-4312",
        "image_name": "212.jpg",
        "x_percent": 32.24,
        "y_percent": 32.77,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "212ES002": {
        "station": "가정중앙시장역",
        "title": "가정중앙시장역 (지하1층)대합실-> (지하2층)상선승강장",
        "phone": "032-451-4312",
        "image_name": "212.jpg",
        "x_percent": 44,
        "y_percent": 40.31,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "212ES003": {
        "station": "가정중앙시장역",
        "title": "가정중앙시장역 (지하1층)대합실-> (지하2층)상선승강장",
        "phone": "032-451-4312",
        "image_name": "212.jpg",
        "x_percent": 39.79,
        "y_percent": 46.88,
        "marker_type": "beacon",
        "marker_color": "red"
    },
    "213TOILET": {
        "station": "석남역",
        "title": "석남역 지하 1층 대합실 게이트 밖",
        "phone": "032-451-4313",
        "image_name": "213.jpg"
    },
    "213ES001": {
        "station": "석남역",
        "title": "석남역 (지하2층) 상선승강장",
        "phone": "032-451-4313",
        "image_name": "213.jpg"
    },
    "213ES002": {
        "station": "석남역",
        "title": "석남역 (지하1층) 대합실",
        "phone": "032-451-4313",
        "image_name": "213.jpg"
    },
    "213ES003": {
        "station": "석남역",
        "title": "석남역 (지하2층) 하선승강장",
        "phone": "032-451-4313",
        "image_name": "213.jpg"
    },
    "213ES004": {
        "station": "석남역",
        "title": "석남역 (지하1층) 대합실",
        "phone": "032-451-4313",
        "image_name": "213.jpg"
    },
    "213STAIR001": {
        "station": "석남역",
        "title": "석남역 1번 출구 <-> 지하1층 대합실",
        "phone": "032-451-4313",
        "image_name": "213.jpg"
    },
    "213STAIR002": {
        "station": "석남역",
        "title": "석남역 2번 출구 <-> 지하1층 대합실",
        "phone": "032-451-4313",
        "image_name": "213.jpg"
    },
    "213STAIR003": {
        "station": "석남역",
        "title": "석남역 지하 1층 대합실 <-> 지하2층 상선승강장",
        "phone": "032-451-4313",
        "image_name": "213.jpg"
    },
    "213STAIR004": {
        "station": "석남역",
        "title": "석남역 지하 1층 대합실 <-> 지하2층 하선승강장",
        "phone": "032-451-4313",
        "image_name": "213.jpg"
    },
    "214TOILET": {
        "station": "서부여성회관역",
        "title": "서부여성회관역 지하 1층 대합실 게이트 밖",
        "phone": "032-451-4314",
        "image_name": "214.jpg"
    },
    "214ES001": {
        "station": "서부여성회관역",
        "title": "서부여성회관역 (지하2층) 상선승강장",
        "phone": "032-451-4314",
        "image_name": "214.jpg"
    },
    "214ES002": {
        "station": "서부여성회관역",
        "title": "서부여성회관역 (지하1층) 대합실",
        "phone": "032-451-4314",
        "image_name": "214.jpg"
    },
    "214ES003": {
        "station": "서부여성회관역",
        "title": "서부여성회관역 (지하2층) 하선승강장",
        "phone": "032-451-4314",
        "image_name": "214.jpg"
    },
    "214ES004": {
        "station": "서부여성회관역",
        "title": "서부여성회관역 (지하1층) 대합실",
        "phone": "032-451-4314",
        "image_name": "214.jpg"
    },
    "214STAIR001": {
        "station": "서부여성회관역",
        "title": "서부여성회관역 1번 출구 <-> 지하1층 대합실",
        "phone": "032-451-4314",
        "image_name": "214.jpg"
    },
    "214STAIR002": {
        "station": "서부여성회관역",
        "title": "서부여성회관역 2번 출구 <-> 지하1층 대합실",
        "phone": "032-451-4314",
        "image_name": "214.jpg"
    },
    "214STAIR003": {
        "station": "서부여성회관역",
        "title": "서부여성회관역 지하 1층 대합실 <-> 지하2층 상선승강장",
        "phone": "032-451-4314",
        "image_name": "214.jpg"
    },
    "214STAIR004": {
        "station": "서부여성회관역",
        "title": "서부여성회관역 지하 1층 대합실 <-> 지하2층 하선승강장",
        "phone": "032-451-4314",
        "image_name": "214.jpg"
    },
    "215TOILET": {
        "station": "인천가좌역",
        "title": "인천가좌역 지하 1층 대합실 게이트 밖",
        "phone": "032-451-4315",
        "image_name": "215.jpg"
    },
    "215ES001": {
        "station": "인천가좌역",
        "title": "인천가좌역 (지하3층) 상선승강장",
        "phone": "032-451-4315",
        "image_name": "215.jpg"
    },
    "215ES002": {
        "station": "인천가좌역",
        "title": "인천가좌역 (지하2층) 대합실",
        "phone": "032-451-4315",
        "image_name": "215.jpg"
    },
    "215ES003": {
        "station": "인천가좌역",
        "title": "인천가좌역 (지하3층) 하선승강장",
        "phone": "032-451-4315",
        "image_name": "215.jpg"
    },
    "215ES004": {
        "station": "인천가좌역",
        "title": "인천가좌역 (지하2층) 대합실",
        "phone": "032-451-4315",
        "image_name": "215.jpg"
    },
    "215ES005": {
        "station": "인천가좌역",
        "title": "인천가좌역 (지하2층) 대합실",
        "phone": "032-451-4315",
        "image_name": "215.jpg"
    },
    "215ES006": {
        "station": "인천가좌역",
        "title": "인천가좌역 시안 03. 12p가 잘못됨 : (지하층)대합실 되어 있음  1이 빠짐",
        "phone": "032-451-4315",
        "image_name": "215.jpg"
    },
    "215STAIR001": {
        "station": "인천가좌역",
        "title": "인천가좌역 1번 출구 계단",
        "phone": "032-451-4315",
        "image_name": "215.jpg"
    },
    "215STAIR002": {
        "station": "인천가좌역",
        "title": "인천가좌역 2번 출구 계단",
        "phone": "032-451-4315",
        "image_name": "215.jpg"
    },
    "215STAIR003": {
        "station": "인천가좌역",
        "title": "인천가좌역 지하1층 대합실 <-> 지하2층 대합실",
        "phone": "032-451-4315",
        "image_name": "215.jpg"
    },
    "215STAIR004": {
        "station": "인천가좌역",
        "title": "인천가좌역 지하2층 대합실 <-> 지하3층 상선승강장",
        "phone": "032-451-4315",
        "image_name": "215.jpg"
    },
    "215STAIR005": {
        "station": "인천가좌역",
        "title": "인천가좌역 지하2층 대합실 <-> 지하3층 하선승강장",
        "phone": "032-451-4315",
        "image_name": "215.jpg"
    },
    "216TOILET": {
        "station": "가재울역",
        "title": "가재울역 지하 1층 대합실 게이트 밖",
        "phone": "032-451-4316",
        "image_name": "216.jpg"
    },
    "216ES001": {
        "station": "가재울역",
        "title": "가재울역 (지하3층) 상선승강장",
        "phone": "032-451-4316",
        "image_name": "216.jpg"
    },
    "216ES002": {
        "station": "가재울역",
        "title": "가재울역 (지하2층) 대합실",
        "phone": "032-451-4316",
        "image_name": "216.jpg"
    },
    "216ES003": {
        "station": "가재울역",
        "title": "가재울역 (지하3층) 하선승강장",
        "phone": "032-451-4316",
        "image_name": "216.jpg"
    },
    "216ES004": {
        "station": "가재울역",
        "title": "가재울역 (지하2층) 대합실",
        "phone": "032-451-4316",
        "image_name": "216.jpg"
    },
    "216ES005": {
        "station": "가재울역",
        "title": "가재울역 (지하2층) 대합실",
        "phone": "032-451-4316",
        "image_name": "216.jpg"
    },
    "216ES006": {
        "station": "가재울역",
        "title": "가재울역 (지하1층) 대합실",
        "phone": "032-451-4316",
        "image_name": "216.jpg"
    },
    "216ES007": {
        "station": "가재울역",
        "title": "가재울역 (지하1층) 대합실",
        "phone": "032-451-4316",
        "image_name": "216.jpg"
    },
    "216ES008": {
        "station": "가재울역",
        "title": "가재울역 (지상층) 외부출입구 2번 진입",
        "phone": "032-451-4316",
        "image_name": "216.jpg"
    },
    "216STAIR001": {
        "station": "가재울역",
        "title": "가재울역 1번 출구 계단",
        "phone": "032-451-4316",
        "image_name": "216.jpg"
    },
    "216STAIR002": {
        "station": "가재울역",
        "title": "가재울역 3번 출구 계단",
        "phone": "032-451-4316",
        "image_name": "216.jpg"
    },
    "216STAIR003": {
        "station": "가재울역",
        "title": "가재울역 4번 출구 계단",
        "phone": "032-451-4316",
        "image_name": "216.jpg"
    },
    "216STAIR004": {
        "station": "가재울역",
        "title": "가재울역 지하1층 대합실 <-> 지하 2층 대합실",
        "phone": "032-451-4316",
        "image_name": "216.jpg"
    },
    "216STAIR005": {
        "station": "가재울역",
        "title": "가재울역 지하2층 대합실 <-> 지하 3층 상선승강장",
        "phone": "032-451-4316",
        "image_name": "216.jpg"
    },
    "216STAIR006": {
        "station": "가재울역",
        "title": "가재울역 지하2층 대합실 <-> 지하 3층 하선승강장",
        "phone": "032-451-4316",
        "image_name": "216.jpg"
    },
    "217TOILET": {
        "station": "주안국가산단역",
        "title": "주안국가산단역 지하 1층 대합실 게이트 밖",
        "phone": "032-451-4317",
        "image_name": "217.jpg"
    },
    "217ES001": {
        "station": "주안국가산단역",
        "title": "주안국가산단역 지하3층 상성승강장",
        "phone": "032-451-4317",
        "image_name": "217.jpg"
    },
    "217ES002": {
        "station": "주안국가산단역",
        "title": "주안국가산단역 지하2층 대합실",
        "phone": "032-451-4317",
        "image_name": "217.jpg"
    },
    "217ES003": {
        "station": "주안국가산단역",
        "title": "주안국가산단역 지하3층 하선승강장",
        "phone": "032-451-4317",
        "image_name": "217.jpg"
    },
    "217ES004": {
        "station": "주안국가산단역",
        "title": "주안국가산단역 지하2층 대합실",
        "phone": "032-451-4317",
        "image_name": "217.jpg"
    },
    "217ES005": {
        "station": "주안국가산단역",
        "title": "주안국가산단역 지하2층 대합실",
        "phone": "032-451-4317",
        "image_name": "217.jpg"
    },
    "217ES006": {
        "station": "주안국가산단역",
        "title": "주안국가산단역 지하1층 대합실",
        "phone": "032-451-4317",
        "image_name": "217.jpg"
    },
    "217STAIR001": {
        "station": "주안국가산단역",
        "title": "주안국가산단역 지하 3층 상선승강장 -> 지하2층 대합실 방향",
        "phone": "032-451-4317",
        "image_name": "217.jpg"
    },
    "217STAIR002": {
        "station": "주안국가산단역",
        "title": "주안국가산단역 지하 3층 하선승강장 -> 지하2층 대합실 방향",
        "phone": "032-451-4317",
        "image_name": "217.jpg"
    },
    "217STAIR003": {
        "station": "주안국가산단역",
        "title": "주안국가산단역 지하2층 -> 지하1층 방향",
        "phone": "032-451-4317",
        "image_name": "217.jpg"
    },
    "217STAIR004": {
        "station": "주안국가산단역",
        "title": "주안국가산단역 외부 1번 출구",
        "phone": "032-451-4317",
        "image_name": "217.jpg"
    },
    "217STAIR005": {
        "station": "주안국가산단역",
        "title": "주안국가산단역 외부 2번 출구",
        "phone": "032-451-4317",
        "image_name": "217.jpg"
    },
    "218TOILET": {
        "station": "주안역",
        "title": "주안역 지하 1층 대합실 게이트 밖 (5번 출구 옆)",
        "phone": "032-451-4318",
        "image_name": "218.jpg"
    },
    "218ES001": {
        "station": "주안역",
        "title": "주안역 (지하2층) 상선 방면",
        "phone": "032-451-4318",
        "image_name": "218.jpg"
    },
    "218ES002": {
        "station": "주안역",
        "title": "주안역 (지하3층) 상선",
        "phone": "032-451-4318",
        "image_name": "218.jpg"
    },
    "218ES003": {
        "station": "주안역",
        "title": "주안역 (지하2층) 하선 방면",
        "phone": "032-451-4318",
        "image_name": "218.jpg"
    },
    "218ES004": {
        "station": "주안역",
        "title": "주안역 (지하3층) 하선",
        "phone": "032-451-4318",
        "image_name": "218.jpg"
    },
    "218ES005": {
        "station": "주안역",
        "title": "주안역 (지하1층) 대합실",
        "phone": "032-451-4318",
        "image_name": "218.jpg"
    },
    "218ES006": {
        "station": "주안역",
        "title": "주안역 (지하2층) 중층",
        "phone": "032-451-4318",
        "image_name": "218.jpg"
    },
    "218ES007": {
        "station": "주안역",
        "title": "주안역 (지하1층) 5번출구 방면",
        "phone": "032-451-4318",
        "image_name": "218.jpg"
    },
    "218ES008": {
        "station": "주안역",
        "title": "주안역 (지상1층) 5번출구",
        "phone": "032-451-4318",
        "image_name": "218.jpg"
    },
    "218ES009": {
        "station": "주안역",
        "title": "주안역 (지하1층) 대합실 서울 방면",
        "phone": "032-451-4318",
        "image_name": "218.jpg"
    },
    "218ES010": {
        "station": "주안역",
        "title": "주안역 (지상1층) 서울 방면 승강장",
        "phone": "032-451-4318",
        "image_name": "218.jpg"
    },
    "218ES011": {
        "station": "주안역",
        "title": "주안역 (지하1층) 대합실 인천 방면",
        "phone": "032-451-4318",
        "image_name": "218.jpg"
    },
    "218ES012": {
        "station": "주안역",
        "title": "주안역 (지상1층) 인천 방면 승강장",
        "phone": "032-451-4318",
        "image_name": "218.jpg"
    },
    "218STAIR001": {
        "station": "주안역",
        "title": "주안역 지하 2층 ~ 지하 3층 상선",
        "phone": "032-451-4318",
        "image_name": "218.jpg"
    },
    "218STAIR002": {
        "station": "주안역",
        "title": "주안역 지하 2층 ~ 지하 3층 하선",
        "phone": "032-451-4318",
        "image_name": "218.jpg"
    },
    "218STAIR003": {
        "station": "주안역",
        "title": "주안역 지하 1층 ~ 지하 2층",
        "phone": "032-451-4318",
        "image_name": "218.jpg"
    },
    "218STAIR004": {
        "station": "주안역",
        "title": "주안역 지하 1층 6번 출구 방면",
        "phone": "032-451-4318",
        "image_name": "218.jpg"
    },
    "218STAIR005": {
        "station": "주안역",
        "title": "주안역 지하 1층 5번 출구 방면",
        "phone": "032-451-4318",
        "image_name": "218.jpg"
    },
    "219TOILET001": {
        "station": "시민공원역",
        "title": "시민공원역 지하1층 대합실",
        "phone": "032-451-4319",
        "image_name": "219.jpg"
    },
    "219TOILET002": {
        "station": "시민공원역",
        "title": "시민공원역 중층(지하0.5층)",
        "phone": "032-451-4319",
        "image_name": "219.jpg"
    },
    "219ES001": {
        "station": "시민공원역",
        "title": "시민공원역 (지하3층) 상선승강장",
        "phone": "032-451-4319",
        "image_name": "219.jpg"
    },
    "219ES002": {
        "station": "시민공원역",
        "title": "시민공원역 (지하3층) 상선승강장",
        "phone": "032-451-4319",
        "image_name": "219.jpg"
    },
    "219ES003": {
        "station": "시민공원역",
        "title": "시민공원역 (지하3층) 하선승강장",
        "phone": "032-451-4319",
        "image_name": "219.jpg"
    },
    "219ES004": {
        "station": "시민공원역",
        "title": "시민공원역 (지하3층) 하선승강장",
        "phone": "032-451-4319",
        "image_name": "219.jpg"
    },
    "219ES005": {
        "station": "시민공원역",
        "title": "시민공원역 (지하1층) 중층방향",
        "phone": "032-451-4319",
        "image_name": "219.jpg"
    },
    "219STAIR001": {
        "station": "시민공원역",
        "title": "시민공원역 지하1층 1번출구 방향",
        "phone": "032-451-4319",
        "image_name": "219.jpg"
    },
    "219STAIR002": {
        "station": "시민공원역",
        "title": "시민공원역 지하1층 2번출구 방향",
        "phone": "032-451-4319",
        "image_name": "219.jpg"
    },
    "219STAIR003": {
        "station": "시민공원역",
        "title": "시민공원역 지하3층 상선승강장",
        "phone": "032-451-4319",
        "image_name": "219.jpg"
    },
    "219STAIR004": {
        "station": "시민공원역",
        "title": "시민공원역 지하3층 하선승강장",
        "phone": "032-451-4319",
        "image_name": "219.jpg"
    },
    "219STAIR005": {
        "station": "시민공원역",
        "title": "시민공원역 지하1층 지하도상가 방향",
        "phone": "032-451-4319",
        "image_name": "219.jpg"
    },
    "220TOILET001": {
        "station": "석바위시장역",
        "title": "석바위시장역 지하 1층 대합실",
        "phone": "032-451-4320",
        "image_name": "220.jpg"
    },
    "220TOILET002": {
        "station": "석바위시장역",
        "title": "석바위시장역 지하 0.5층 지하도상가",
        "phone": "032-451-4320",
        "image_name": "220.jpg"
    },
    "220ES001": {
        "station": "석바위시장역",
        "title": "석바위시장역 지하 3층 상선승강장 방향",
        "phone": "032-451-4320",
        "image_name": "220.jpg"
    },
    "220ES002": {
        "station": "석바위시장역",
        "title": "석바위시장역 지하 1층 상선승강장 방향",
        "phone": "032-451-4320",
        "image_name": "220.jpg"
    },
    "220ES003": {
        "station": "석바위시장역",
        "title": "석바위시장역 지하 3층 하선승강장 방향",
        "phone": "032-451-4320",
        "image_name": "220.jpg"
    },
    "220ES004": {
        "station": "석바위시장역",
        "title": "석바위시장역 지하 1층 하선승강장 방향",
        "phone": "032-451-4320",
        "image_name": "220.jpg"
    },
    "220ES005": {
        "station": "석바위시장역",
        "title": "석바위시장역 지하 1층 지하도상가 방향",
        "phone": "032-451-4320",
        "image_name": "220.jpg"
    },
    "220STAIR001": {
        "station": "석바위시장역",
        "title": "석바위시장역 상선승강장 계단",
        "phone": "032-451-4320",
        "image_name": "220.jpg"
    },
    "220STAIR002": {
        "station": "석바위시장역",
        "title": "석바위시장역 하선승강장 계단",
        "phone": "032-451-4320",
        "image_name": "220.jpg"
    },
    "220STAIR003": {
        "station": "석바위시장역",
        "title": "석바위시장역 1번 출구",
        "phone": "032-451-4320",
        "image_name": "220.jpg"
    },
    "220STAIR004": {
        "station": "석바위시장역",
        "title": "석바위시장역 2번 출구",
        "phone": "032-451-4320",
        "image_name": "220.jpg"
    },
    "220STAIR005": {
        "station": "석바위시장역",
        "title": "석바위시장역 지하도상가 방향",
        "phone": "032-451-4320",
        "image_name": "220.jpg"
    },
    "221TOILET": {
        "station": "인천시청역",
        "title": "인천시청역 지하 1층 대합실",
        "phone": "032-451-4321",
        "image_name": "221.jpg"
    },
    "221ES001": {
        "station": "인천시청역",
        "title": "인천시청역 (지하2층) 상선승강장",
        "phone": "032-451-4321",
        "image_name": "221.jpg"
    },
    "221ES002": {
        "station": "인천시청역",
        "title": "인천시청역 (지하1층) 상선 승강장 방향",
        "phone": "032-451-4321",
        "image_name": "221.jpg"
    },
    "221ES003": {
        "station": "인천시청역",
        "title": "인천시청역 (지하2층) 하선 승강장",
        "phone": "032-451-4321",
        "image_name": "221.jpg"
    },
    "221ES004": {
        "station": "인천시청역",
        "title": "인천시청역 (지하1층) 하선 승강장 방향",
        "phone": "032-451-4321",
        "image_name": "221.jpg"
    },
    "221ES005": {
        "station": "인천시청역",
        "title": "인천시청역 (지하4층) 1호선 상선승강장",
        "phone": "032-451-4321",
        "image_name": "221.jpg"
    },
    "221ES006": {
        "station": "인천시청역",
        "title": "인천시청역 (지하4층) 1호선 하선승강장",
        "phone": "032-451-4321",
        "image_name": "221.jpg"
    },
    "221ES007": {
        "station": "인천시청역",
        "title": "인천시청역 (지하3층) 환승홀",
        "phone": "032-451-4321",
        "image_name": "221.jpg"
    },
    "221ES008": {
        "station": "인천시청역",
        "title": "인천시청역 (지하3층) 환승홀",
        "phone": "032-451-4321",
        "image_name": "221.jpg"
    },
    "221ES009": {
        "station": "인천시청역",
        "title": "인천시청역 (지하1층) 8번 출구 방향",
        "phone": "032-451-4321",
        "image_name": "221.jpg"
    },
    "221ES010": {
        "station": "인천시청역",
        "title": "인천시청역 (지상1층) 8번 출구 방향  :  시안이 지하로 표기",
        "phone": "032-451-4321",
        "image_name": "221.jpg"
    },
    "221ES011": {
        "station": "인천시청역",
        "title": "인천시청역 (지하1층) 7번 출구 방향",
        "phone": "032-451-4321",
        "image_name": "221.jpg"
    },
    "221ES012": {
        "station": "인천시청역",
        "title": "인천시청역 (지상1층) 7번 출구 방향 : 시안이 지하로 표기",
        "phone": "032-451-4321",
        "image_name": "221.jpg"
    },
    "221STAIR001": {
        "station": "인천시청역",
        "title": "인천시청역 7번 출구 계단",
        "phone": "032-451-4321",
        "image_name": "221.jpg"
    },
    "221STAIR002": {
        "station": "인천시청역",
        "title": "인천시청역 8번 출구 계단",
        "phone": "032-451-4321",
        "image_name": "221.jpg"
    },
    "221STAIR003": {
        "station": "인천시청역",
        "title": "인천시청역 1호선 상선승강장 -> 환승홀",
        "phone": "032-451-4321",
        "image_name": "221.jpg"
    },
    "221STAIR004": {
        "station": "인천시청역",
        "title": "인천시청역 1호선 하선승강장 -> 환승홀",
        "phone": "032-451-4321",
        "image_name": "221.jpg"
    },
    "221STAIR005": {
        "station": "인천시청역",
        "title": "인천시청역 환승홀 -> 상선승강장",
        "phone": "032-451-4321",
        "image_name": "221.jpg"
    },
    "221STAIR006": {
        "station": "인천시청역",
        "title": "인천시청역 환승홀 -> 하선승강장",
        "phone": "032-451-4321",
        "image_name": "221.jpg"
    },
    "221STAIR007": {
        "station": "인천시청역",
        "title": "인천시청역 상선승강장 -> (지하1층)대합실",
        "phone": "032-451-4321",
        "image_name": "221.jpg"
    },
    "221STAIR008": {
        "station": "인천시청역",
        "title": "인천시청역 하선승강장 ->  (지하1층)대합실",
        "phone": "032-451-4321",
        "image_name": "221.jpg"
    },
    "221STAIR009": {
        "station": "인천시청역",
        "title": "인천시청역 오디세이 광장 -> 대합실 방향",
        "phone": "032-451-4321",
        "image_name": "221.jpg"
    },
    "222TOILET": {
        "station": "석천사거리역",
        "title": "석천사거리역 (지하1층) 1번 출구 방향",
        "phone": "032-451-4322",
        "image_name": "222.jpg"
    },
    "222STAIR001": {
        "station": "석천사거리역",
        "title": "석천사거리역 4번 출구 계단",
        "phone": "032-451-4322",
        "image_name": "222.jpg"
    },
    "222STAIR002": {
        "station": "석천사거리역",
        "title": "석천사거리역 3번 출구 계단",
        "phone": "032-451-4322",
        "image_name": "222.jpg"
    },
    "222STAIR003": {
        "station": "석천사거리역",
        "title": "석천사거리역 상선승강장 → 대합실",
        "phone": "032-451-4322",
        "image_name": "222.jpg"
    },
    "222STAIR004": {
        "station": "석천사거리역",
        "title": "석천사거리역 하선승강장 → 대합실",
        "phone": "032-451-4322",
        "image_name": "222.jpg"
    },
    "222ES001": {
        "station": "석천사거리역",
        "title": "석천사거리역 (지하1층) 1번 출구 방향",
        "phone": "032-451-4322",
        "image_name": "222.jpg"
    },
    "222ES002": {
        "station": "석천사거리역",
        "title": "석천사거리역 (지상1층) 1번 출구 방향",
        "phone": "032-451-4322",
        "image_name": "222.jpg"
    },
    "222ES003": {
        "station": "석천사거리역",
        "title": "석천사거리역 (지하1층) 2번 출구 방향",
        "phone": "032-451-4322",
        "image_name": "222.jpg"
    },
    "222ES004": {
        "station": "석천사거리역",
        "title": "석천사거리역 (지상1층) 3번 출구 방향",
        "phone": "032-451-4322",
        "image_name": "222.jpg"
    },
    "222ES005": {
        "station": "석천사거리역",
        "title": "석천사거리역 (지하1층) 3번 출구 방향",
        "phone": "032-451-4322",
        "image_name": "222.jpg"
    },
    "222ES006": {
        "station": "석천사거리역",
        "title": "석천사거리역 (지하1층) 상선승강장 방향",
        "phone": "032-451-4322",
        "image_name": "222.jpg"
    },
    "222ES007": {
        "station": "석천사거리역",
        "title": "석천사거리역 (지하2층) 상선승강장",
        "phone": "032-451-4322",
        "image_name": "222.jpg"
    },
    "222ES008": {
        "station": "석천사거리역",
        "title": "석천사거리역 (지하1층) 하선승강장 방향",
        "phone": "032-451-4322",
        "image_name": "222.jpg"
    },
    "222ES009": {
        "station": "석천사거리역",
        "title": "석천사거리역 (지하2층) 하선승강장",
        "phone": "032-451-4322",
        "image_name": "222.jpg"
    },
    "223TOILET001": {
        "station": "모래내시장역",
        "title": "모래내시장역 (지하 2층) ES 5호기 옆 통로",
        "phone": "032-451-4323",
        "image_name": "223.jpg"
    },
    "223TOILET002": {
        "station": "모래내시장역",
        "title": "모래내시장역 (지하 1층) 대합실",
        "phone": "032-451-4323",
        "image_name": "223.jpg"
    },
    "223ES001": {
        "station": "모래내시장역",
        "title": "모래내시장역 (지하 3층) 상선승강장",
        "phone": "032-451-4323",
        "image_name": "223.jpg"
    },
    "223ES002": {
        "station": "모래내시장역",
        "title": "모래내시장역 (지하 2층) 상선승강장 방향",
        "phone": "032-451-4323",
        "image_name": "223.jpg"
    },
    "223ES003": {
        "station": "모래내시장역",
        "title": "모래내시장역 (지하 3층) 하선승강장",
        "phone": "032-451-4323",
        "image_name": "223.jpg"
    },
    "223ES004": {
        "station": "모래내시장역",
        "title": "모래내시장역 (지하 2층) 하선승강장 방향",
        "phone": "032-451-4323",
        "image_name": "223.jpg"
    },
    "223ES005": {
        "station": "모래내시장역",
        "title": "모래내시장역 (지하 2층) 대합실",
        "phone": "032-451-4323",
        "image_name": "223.jpg"
    },
    "223ES006": {
        "station": "모래내시장역",
        "title": "모래내시장역 (지하 1층) 대합실",
        "phone": "032-451-4323",
        "image_name": "223.jpg"
    },
    "223ES007": {
        "station": "모래내시장역",
        "title": "모래내시장역 (지하 1층) 1번출구 방향",
        "phone": "032-451-4323",
        "image_name": "223.jpg"
    },
    "223ES008": {
        "station": "모래내시장역",
        "title": "모래내시장역 (지상 1층) 1번출구 방향",
        "phone": "032-451-4323",
        "image_name": "223.jpg"
    },
    "223ES009": {
        "station": "모래내시장역",
        "title": "모래내시장역 (지하 1층) 4번출구 방향",
        "phone": "032-451-4323",
        "image_name": "223.jpg"
    },
    "223ES010": {
        "station": "모래내시장역",
        "title": "모래내시장역 (지상 1층) 4번출구 방향",
        "phone": "032-451-4323",
        "image_name": "223.jpg"
    },
    "223STAIR001": {
        "station": "모래내시장역",
        "title": "모래내시장역 상선승강장 → 대합실",
        "phone": "032-451-4323",
        "image_name": "223.jpg"
    },
    "223STAIR002": {
        "station": "모래내시장역",
        "title": "모래내시장역 하선승강장 → 대합실",
        "phone": "032-451-4323",
        "image_name": "223.jpg"
    },
    "223STAIR003": {
        "station": "모래내시장역",
        "title": "모래내시장역 (지하 2층) 대합실 → (지하 1층) 대합실",
        "phone": "032-451-4323",
        "image_name": "223.jpg"
    },
    "223STAIR004": {
        "station": "모래내시장역",
        "title": "모래내시장역 2번 출구 계단",
        "phone": "032-451-4323",
        "image_name": "223.jpg"
    },
    "223STAIR005": {
        "station": "모래내시장역",
        "title": "모래내시장역 3번 출구 계단",
        "phone": "032-451-4323",
        "image_name": "223.jpg"
    },
    "224TOILET": {
        "station": "만수역",
        "title": "만수역 지하 1층 대합실",
        "phone": "032-451-4324",
        "image_name": "224.jpg"
    },
    "224ES001": {
        "station": "만수역",
        "title": "만수역 지하 1층 상선 승강장 방향",
        "phone": "032-451-4324",
        "image_name": "224.jpg"
    },
    "224ES002": {
        "station": "만수역",
        "title": "만수역 지하 2층 상선 승강장",
        "phone": "032-451-4324",
        "image_name": "224.jpg"
    },
    "224ES003": {
        "station": "만수역",
        "title": "만수역 지하 1층 하선 승강장 방향",
        "phone": "032-451-4324",
        "image_name": "224.jpg"
    },
    "224ES004": {
        "station": "만수역",
        "title": "만수역 지하 2층 하선 승강장",
        "phone": "032-451-4324",
        "image_name": "224.jpg"
    },
    "224ES005": {
        "station": "만수역",
        "title": "만수역 지하 1층 1번 출구",
        "phone": "032-451-4324",
        "image_name": "224.jpg"
    },
    "224ES006": {
        "station": "만수역",
        "title": "만수역 지상 1층 1번 출구",
        "phone": "032-451-4324",
        "image_name": "224.jpg"
    },
    "224ES007": {
        "station": "만수역",
        "title": "만수역 지하 1층 3번 출구",
        "phone": "032-451-4324",
        "image_name": "224.jpg"
    },
    "224ES008": {
        "station": "만수역",
        "title": "만수역 지상 1층 3번 출구",
        "phone": "032-451-4324",
        "image_name": "224.jpg"
    },
    "224STAIR001": {
        "station": "만수역",
        "title": "만수역 지하 1층 2번 출구",
        "phone": "032-451-4324",
        "image_name": "224.jpg"
    },
    "224STAIR002": {
        "station": "만수역",
        "title": "만수역 지하 1층 4번 출구",
        "phone": "032-451-4324",
        "image_name": "224.jpg"
    },
    "224STAIR003": {
        "station": "만수역",
        "title": "만수역 지하 2층 상선 승강장",
        "phone": "032-451-4324",
        "image_name": "224.jpg"
    },
    "224STAIR004": {
        "station": "만수역",
        "title": "만수역 지하 2층 하선 승강장",
        "phone": "032-451-4324",
        "image_name": "224.jpg"
    },
    "225TOILET": {
        "station": "남동구청역",
        "title": "남동구청역 지하 1층 대합실 게이트 밖",
        "phone": "032-451-4325",
        "image_name": "225.jpg"
    },
    "225ES001": {
        "station": "남동구청역",
        "title": "남동구청역 (지하 1층) 대합실",
        "phone": "032-451-4325",
        "image_name": "225.jpg"
    },
    "225ES002": {
        "station": "남동구청역",
        "title": "남동구청역 (지하 2층) 상선승강장",
        "phone": "032-451-4325",
        "image_name": "225.jpg"
    },
    "225ES003": {
        "station": "남동구청역",
        "title": "남동구청역 (지하 1층) 대합실",
        "phone": "032-451-4325",
        "image_name": "225.jpg"
    },
    "225ES004": {
        "station": "남동구청역",
        "title": "남동구청역 (지하 2층) 하선승강장",
        "phone": "032-451-4325",
        "image_name": "225.jpg"
    },
    "225ES005": {
        "station": "남동구청역",
        "title": "남동구청역 (지하 1층) 2번 출구 방향",
        "phone": "032-451-4325",
        "image_name": "225.jpg"
    },
    "225ES006": {
        "station": "남동구청역",
        "title": "남동구청역 (지상 1층) 2번 출구",
        "phone": "032-451-4325",
        "image_name": "225.jpg"
    },
    "225ES007": {
        "station": "남동구청역",
        "title": "남동구청역 (지하 1층) 4번 출구 방향",
        "phone": "032-451-4325",
        "image_name": "225.jpg"
    },
    "225ES008": {
        "station": "남동구청역",
        "title": "남동구청역 (지상 1층) 4번 출구",
        "phone": "032-451-4325",
        "image_name": "225.jpg"
    },
    "225STAIR001": {
        "station": "남동구청역",
        "title": "남동구청역 대합실 -> 인천대공원역 방면",
        "phone": "032-451-4325",
        "image_name": "225.jpg"
    },
    "225STAIR002": {
        "station": "남동구청역",
        "title": "남동구청역 대합실 -> 인천대공원역 방면",
        "phone": "032-451-4325",
        "image_name": "225.jpg"
    },
    "225STAIR003": {
        "station": "남동구청역",
        "title": "남동구청역 1번 출구 -> 대합실 방향",
        "phone": "032-451-4325",
        "image_name": "225.jpg"
    },
    "225STAIR004": {
        "station": "남동구청역",
        "title": "남동구청역 3번 출구 -> 대합실 방향",
        "phone": "032-451-4325",
        "image_name": "225.jpg"
    },
    "226TOILET": {
        "station": "인천대공원역",
        "title": "인천대공원역 지상 2층 대합실 출구 측",
        "phone": "032-451-4326",
        "image_name": "226.jpg"
    },
    "226ES001": {
        "station": "인천대공원역",
        "title": "인천대공원역 (지상 1층) 3번 출구",
        "phone": "032-451-4326",
        "image_name": "226.jpg"
    },
    "226ES002": {
        "station": "인천대공원역",
        "title": "인천대공원역 (지상 2층) 3번 출구 방향",
        "phone": "032-451-4326",
        "image_name": "226.jpg"
    },
    "226ES003": {
        "station": "인천대공원역",
        "title": "인천대공원역 (지상 3층) 상선승강장",
        "phone": "032-451-4326",
        "image_name": "226.jpg"
    },
    "226ES004": {
        "station": "인천대공원역",
        "title": "인천대공원역 (지상 2층) 대합실 (상선승강장 방향)",
        "phone": "032-451-4326",
        "image_name": "226.jpg"
    },
    "226ES005": {
        "station": "인천대공원역",
        "title": "인천대공원역 (지상 3층) 하선승강장",
        "phone": "032-451-4326",
        "image_name": "226.jpg"
    },
    "226ES006": {
        "station": "인천대공원역",
        "title": "인천대공원역 (지상 2층) 대합실 (하선승강장 방향)",
        "phone": "032-451-4326",
        "image_name": "226.jpg"
    },
    "226STAIR001": {
        "station": "인천대공원역",
        "title": "인천대공원역 1번 출구 ~ 육교",
        "phone": "032-451-4326",
        "image_name": "226.jpg"
    },
    "226STAIR002": {
        "station": "인천대공원역",
        "title": "인천대공원역 2번 출구 ~ 육교",
        "phone": "032-451-4326",
        "image_name": "226.jpg"
    },
    "226STAIR003": {
        "station": "인천대공원역",
        "title": "인천대공원역 대합실 ~ 상선승강장",
        "phone": "032-451-4326",
        "image_name": "226.jpg"
    },
    "226STAIR004": {
        "station": "인천대공원역",
        "title": "인천대공원역 대합실 ~ 하선승강장",
        "phone": "032-451-4326",
        "image_name": "226.jpg"
    },
    "227TOILET": {
        "station": "운연역",
        "title": "운연역 1층 대합실 게이트 내부 (1번출구앞)",
        "phone": "032-451-4327",
        "image_name": "227.jpg"
    },
    "227ES001": {
        "station": "운연역",
        "title": "운연역 (지하 1층) 상선승강장",
        "phone": "032-451-4327",
        "image_name": "227.jpg"
    },
    "227ES002": {
        "station": "운연역",
        "title": "운연역 (지상 1층) 대합실",
        "phone": "032-451-4327",
        "image_name": "227.jpg"
    },
    "227ES003": {
        "station": "운연역",
        "title": "운연역 (지하 1층) 하선승강장",
        "phone": "032-451-4327",
        "image_name": "227.jpg"
    },
    "227ES004": {
        "station": "운연역",
        "title": "운연역 (지상 1층) 대합실",
        "phone": "032-451-4327",
        "image_name": "227.jpg"
    },
    "227STAIR001": {
        "station": "운연역",
        "title": "운연역 지하 1층 상선승강장 ~ 1층 대합실 방향",
        "phone": "032-451-4327",
        "image_name": "227.jpg"
    },
    "227STAIR002": {
        "station": "운연역",
        "title": "운연역 지하 1층 하선승강장 ~ 1층 대합실 방향",
        "phone": "032-451-4327",
        "image_name": "227.jpg"
    }
};
