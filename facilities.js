// [역 편의시설(서비스기기) 데이터]
// 1) FACILITY_TYPES: 기기 종류. 위치는 data.js에 '역번호 + 종류코드 + 번호' ID로 등록합니다.
//    예) 211ATM001 = 가정역 현금지급기 1번, 114LOCKER001 = 계산역 물품보관함 1번
//    안내 페이지는 data.js에 위치(좌표)가 등록된 기기만 버튼으로 보여 줍니다.
//    alwaysOffer: 현황표에 없어도 demo의 [새 장소 추가]에 항상 보여 주는 종류 (예: AED, 211AED001)
// 2) stationFacilities: 인천교통공사 '기본편의시설' 표(호선별 역별 대수). demo의 등록 현황 확인용입니다.

const FACILITY_TYPES = {
    AED:     { label: '자동심장충격기(AED)', icon: 'ecg_heart',     color: '#dc2626', alwaysOffer: true },
    LOCKER:  { label: '물품보관함',       icon: 'lock',               color: '#2563eb' },
    ATM:     { label: '현금지급기',       icon: 'local_atm',          color: '#059669' },
    CIVIL:   { label: '무인민원발급기',   icon: 'badge',              color: '#7c3aed' },
    LIBRARY: { label: '스마트도서관',     icon: 'local_library',      color: '#c2410c' },
    BOOKBOX: { label: '무인도서관함',     icon: 'menu_book',          color: '#c2410c' },
    HYGIENE: { label: '위생용품자판기',   icon: 'sanitizer',          color: '#db2777' },
    PHOTO:   { label: '즉석사진기',       icon: 'photo_camera',       color: '#0891b2' },
    PROMO:   { label: '디지털홍보시스템', icon: 'connected_tv',       color: '#475569' }
};

// 호선(역번호 첫 자리) → 역명(‘역’ 제외) → { 종류코드: 대수 }
const stationFacilities = {
    "1": {
        "검단호수공원": { HYGIENE: 1 },
        "신검단중앙": { HYGIENE: 1 },
        "아라": { HYGIENE: 1 },
        "계양": { LOCKER: 1, ATM: 1, HYGIENE: 1 },
        "귤현": { HYGIENE: 1 },
        "박촌": { ATM: 1, CIVIL: 1, HYGIENE: 1 },
        "임학": { LOCKER: 1, ATM: 1, HYGIENE: 1, PHOTO: 1 },
        "계산": { LOCKER: 1, ATM: 1, HYGIENE: 1, PHOTO: 1 },
        "경인교대입구": { LOCKER: 1, ATM: 1, HYGIENE: 1 },
        "작전": { LOCKER: 1, ATM: 1, CIVIL: 1, HYGIENE: 1, PHOTO: 1 },
        "갈산": { LOCKER: 1, ATM: 1, HYGIENE: 1 },
        "부평구청": { ATM: 1, HYGIENE: 1 },
        "부평시장": { LOCKER: 1, ATM: 1, HYGIENE: 1, PHOTO: 1 },
        "부평": { LOCKER: 2, ATM: 1, HYGIENE: 1, PHOTO: 1 },
        "동수": { ATM: 1, HYGIENE: 1 },
        "부평삼거리": { ATM: 1, HYGIENE: 1 },
        "간석오거리": { LOCKER: 1, ATM: 1, LIBRARY: 1, HYGIENE: 1, PHOTO: 1 },
        "인천시청": { LOCKER: 1, ATM: 1, HYGIENE: 1 },
        "예술회관": { LOCKER: 1, ATM: 1, LIBRARY: 1, HYGIENE: 1 },
        "인천터미널": { LOCKER: 1, ATM: 1, HYGIENE: 1, PHOTO: 1 },
        "문학경기장": { LOCKER: 1, ATM: 1, HYGIENE: 1 },
        "선학": { LOCKER: 1, ATM: 1, HYGIENE: 1, PHOTO: 1 },
        "신연수": { ATM: 1, HYGIENE: 1 },
        "원인재": { ATM: 1, HYGIENE: 1 },
        "동춘": { ATM: 1, HYGIENE: 1, PHOTO: 1 },
        "동막": { ATM: 1, HYGIENE: 1 },
        "캠퍼스타운": { ATM: 1, HYGIENE: 1, PHOTO: 1 },
        "테크노파크": { LOCKER: 1, ATM: 1, HYGIENE: 1, PHOTO: 1 },
        "지식정보단지": { ATM: 1, HYGIENE: 1 },
        "인천대입구": { LOCKER: 1, ATM: 1, HYGIENE: 1 },
        "센트럴파크": { LOCKER: 1, ATM: 1, HYGIENE: 1 },
        "국제업무지구": { HYGIENE: 1 },
        "송도달빛축제공원": {}
    },
    "2": {
        "검단오류": {},
        "왕길": {},
        "검단사거리": { LOCKER: 1, ATM: 1, LIBRARY: 1, HYGIENE: 1, PHOTO: 1 },
        "마전": { ATM: 1, CIVIL: 1, HYGIENE: 1 },
        "완정": { LOCKER: 1, ATM: 1, LIBRARY: 1, HYGIENE: 1, PHOTO: 1 },
        "독정": { HYGIENE: 1 },
        "검암": { ATM: 1, LIBRARY: 1, HYGIENE: 1 },
        "검바위": { HYGIENE: 1 },
        "아시아드경기장": { ATM: 1, HYGIENE: 1 },
        "서해구청": { ATM: 1, LIBRARY: 1, HYGIENE: 1, PHOTO: 1 },
        "가정": { ATM: 1, CIVIL: 1, LIBRARY: 1, HYGIENE: 2 },
        "가정중앙시장": { ATM: 1, HYGIENE: 1 },
        "석남": { ATM: 1, CIVIL: 1, HYGIENE: 1 },
        "서부여성회관": { HYGIENE: 1 },
        "인천가좌": { ATM: 1, HYGIENE: 1 },
        "가재울": { CIVIL: 1, HYGIENE: 1 },
        "주안국가산단": {},
        "주안": { LOCKER: 1, ATM: 1, HYGIENE: 1 },
        "시민공원": { LOCKER: 1, ATM: 1, HYGIENE: 2, PHOTO: 1 },
        "석바위시장": { HYGIENE: 2 },
        "인천시청": { HYGIENE: 1 },
        "석천사거리": { HYGIENE: 1 },
        "모래내시장": { ATM: 1, HYGIENE: 1, PHOTO: 1 },
        "만수": { ATM: 1, HYGIENE: 1 },
        "남동구청": { HYGIENE: 1 },
        "인천대공원": { ATM: 1, HYGIENE: 1 },
        "운연": {}
    },
    "7": {
        "석남": { LOCKER: 1, ATM: 1, BOOKBOX: 1 },
        "산곡": { LOCKER: 1, ATM: 1, BOOKBOX: 1 },
        "부평구청": { LOCKER: 1, ATM: 1, PROMO: 1 },
        "굴포천": { LOCKER: 1, ATM: 1 },
        "삼산체육관": { LOCKER: 1, ATM: 1 },
        "상동": { LOCKER: 1, ATM: 1, CIVIL: 1 },
        "부천시청": { LOCKER: 1, ATM: 1 },
        "신중동": { LOCKER: 1, ATM: 1, CIVIL: 1 },
        "춘의": { LOCKER: 1, ATM: 1 },
        "부천종합운동장": { ATM: 1 },
        "까치울": { LOCKER: 1, ATM: 1 }
    }
};

// 위치 ID가 편의시설이면 종류코드를, 아니면 null (예: '211ATM001' → 'ATM')
function getFacilityType(id) {
    const m = String(id || '').match(/^\d{3}([A-Z]+)\d+$/);
    return m && FACILITY_TYPES[m[1]] ? m[1] : null;
}

// 표에서 해당 역의 기기 대수 (역번호 첫 자리 = 호선, 역명의 '역'은 떼고 찾음)
function getStationFacilityCounts(stationCode, stationName) {
    const line = String(stationCode || '').charAt(0);
    const name = String(stationName || '').replace(/역$/, '');
    return stationFacilities[line]?.[name] || null;
}
