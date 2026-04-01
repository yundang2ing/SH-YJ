/**
 * Original Warm Wedding Invitation Configuration
 *
 * 이 파일에서 청첩장의 모든 정보를 수정할 수 있습니다.
 * 이미지는 설정이 필요 없습니다. 아래 폴더에 순번 파일명으로 넣으면 자동 감지됩니다.
 *
 * 이미지 폴더 구조 (파일명 규칙):
 *   images/hero/1.jpg      - 메인 사진 (1장, 필수)
 *   images/story/1.jpg, 2.jpg, ...  - 스토리 사진들 (순번, 자동 감지)
 *   images/gallery/1.jpg, 2.jpg, ... - 갤러리 사진들 (순번, 자동 감지)
 *   images/location/1.jpg  - 약도/지도 이미지 (1장)
 *   images/og/1.jpg        - 카카오톡 공유 썸네일 (1장)
 */

const CONFIG = {
  // ── 초대장 열기 ──
  useCurtain: false,  // 커튼 열림 애니메이션 사용 여부 (true: 사용, false: 바로 본문 표시)

  // ── 메인 (히어로) ──
  groom: {
    name: "이선혁",
    father: "이용섭",
    mother: "송은주",
    fatherDeceased: false,
    motherDeceased: false
  },

  bride: {
    name: "김윤진",
    father: "김인환",
    mother: "김선미",
    fatherDeceased: false,
    motherDeceased: false
  },

  wedding: {
    date: "2026-06-27",
    time: "17:40",
    venue: "더컨벤션 잠실 1층 그랜드볼룸",
    address: "서울 송파구 올림픽로 319",
    mapLinks: {
      kakao: "https://map.kakao.com/?urlX=523433.00000000105&urlY=1115645.0000000023&urlLevel=3&itemId=17651361&q=%EB%8D%94%EC%BB%A8%EB%B2%A4%EC%85%98%20%EC%9E%A0%EC%8B%A4&srcid=17651361&map_type=TYPE_MAP",
      naver: "https://naver.me/F1rxJcrX"
    }
  },

  // ── 우리의 이야기 ──
  story: {
    title: "우리의 이야기",
    content: "서로의 곁을 지켜온 저희가\n모든 일상을 함께하려 합니다.\n\n그 시작의 순간을\n따뜻한 축복으로 함께해 주시면 감사하겠습니다."
  },

  // ── 오시는 길 ──
  // (mapLinks는 wedding 객체 내에 포함)

  // ── 마음 전하실 곳 ──

  accounts: {
    groom: [
      { role: "이선혁", bank: "신한은행", number: "111-111-11111" },
      { role: "이용섭", bank: "신한은행", number: "111-111-11111" },
      { role: "송은주", bank: "신한은행", number: "111-111-11111" }
    ],
    bride: [
      { role: "김윤진", bank: "신한은행", number: "111-111-11111" },
      { role: "김인환", bank: "신한은행", number: "111-111-11111" },
      { role: "김선미", bank: "신한은행", number: "111-111-11111" }
    ]
  },

  // ── 링크 공유 시 나타나는 문구 ──
  meta: {
    title: "이선혁 ♥ 김윤진 결혼합니다",
    description: "2026년 6월 27일, 소중한 분들을 초대합니다."
  }
};