import type { Menu, Tab } from '../type'

export const categories: Tab[] = ["전체", "빵", "브런치", "디저트", "케이크", "음료"];

export const menus: Menu[] = [
    { id: 1, name: "바게트", category: "빵", price: 1500, emoji: "🥖", color: "#FEF0C0", desc: "겉은 바삭하고 속은 쫄깃한 프랑스 전통 빵이에요." },
    { id: 2, name: "식빵", category: "빵", price: 2000, emoji: "🍞", color: "#FFE3AB", desc: "부드럽고 촉촉한 식감의 담백한 식빵이에요." },
    { id: 3, name: "크루아상", category: "빵", price: 3000, emoji: "🥐", color: "#FDEDD6", desc: "고소한 버터 향과 겹겹이 바삭한 식감이 매력적인 빵이에요." },
    { id: 4, name: "프레첼", category: "빵", price: 1500, emoji: "🥨", color: "#FDEAD5", desc: "짭짤한 소금과 쫄깃한 식감이 잘 어울리는 빵이에요." },
    { id: 5, name: "베이글", category: "브런치", price: 2000, emoji: "🥯", color: "#FDF0D3", desc: "담백하고 쫄깃한 식감의 동그란 빵이에요." },
    { id: 6, name: "플랫브레드", category: "빵", price: 1500, emoji: "🫓", color: "#FDF6E8", desc: "얇고 담백하게 구워낸 고소한 빵이에요." },
    { id: 7, name: "소금빵", category: "빵", price: 2500, emoji: "🥐", color: "#F8E9C9", desc: "고소한 버터와 짭짤한 소금이 어우러진 빵이에요." },
    { id: 8, name: "팬케이크", category: "브런치", price: 2000, emoji: "🥞", color: "#FFEDA3", desc: "폭신한 팬케이크에 달콤한 메이플 시럽을 곁들였어요." },
    { id: 9, name: "와플", category: "브런치", price: 2000, emoji: "🧇", color: "#FFE8B0", desc: "겉은 바삭하고 속은 부드러운 벨기에식 와플이에요." },
    { id: 10, name: "햄치즈 샌드위치", category: "브런치", price: 6500, emoji: "🥪", color: "#E9EDD7", desc: "신선한 채소와 햄, 치즈를 넣은 든든한 샌드위치예요." },
    { id: 11, name: "에그 토스트", category: "브런치", price: 5500, emoji: "🍳", color: "#FFF0C8", desc: "바삭한 토스트 위에 부드러운 달걀을 올렸어요." },
    { id: 12, name: "그린 샐러드", category: "브런치", price: 7000, emoji: "🥗", color: "#E5EFDB", desc: "신선한 채소와 상큼한 드레싱을 곁들인 샐러드예요." },
    { id: 13, name: "딸기 도넛", category: "디저트", price: 2800, emoji: "🍩", color: "#FCE3E6", desc: "상큼하고 달콤한 딸기 글레이즈를 입힌 도넛이에요." },
    { id: 14, name: "초코칩 쿠키", category: "디저트", price: 2000, emoji: "🍪", color: "#F3E3CE", desc: "고소한 반죽에 달콤한 초코칩을 듬뿍 넣었어요." },
    { id: 15, name: "블루베리 머핀", category: "디저트", price: 3000, emoji: "🧁", color: "#E9E4F2", desc: "상큼한 블루베리를 듬뿍 넣어 구운 촉촉한 머핀이에요." },
    { id: 16, name: "커스터드 푸딩", category: "디저트", price: 3500, emoji: "🍮", color: "#FFF1D0", desc: "부드러운 커스터드와 달콤한 카라멜이 어우러진 푸딩이에요." },
    { id: 17, name: "딸기 생크림 케이크", category: "케이크", price: 6500, emoji: "🍰", color: "#FCE5E8", desc: "신선한 딸기와 부드러운 생크림을 올린 케이크예요." },
    { id: 18, name: "치즈케이크", category: "케이크", price: 5500, emoji: "🍰", color: "#FFF2D0", desc: "진한 크림치즈의 풍미가 가득한 케이크예요." },
    { id: 19, name: "초콜릿 케이크", category: "케이크", price: 6000, emoji: "🍰", color: "#E6D3C5", desc: "진하고 달콤한 초콜릿을 가득 담은 케이크예요." },
    { id: 20, name: "말차 케이크", category: "케이크", price: 6000, emoji: "🍰", color: "#E4ECD6", desc: "쌉싸름한 말차와 부드러운 크림이 조화로운 케이크예요." },
    { id: 21, name: "아메리카노", category: "음료", price: 4000, emoji: "☕", color: "#EADDCF", desc: "고소하고 진한 에스프레소로 만든 기본 커피예요." },
    { id: 22, name: "카페라테", category: "음료", price: 4500, emoji: "🥛", color: "#F0E8DC", desc: "진한 에스프레소에 부드러운 우유를 더했어요." },
    { id: 23, name: "레몬 에이드", category: "음료", price: 5000, emoji: "🍋", color: "#FCF3C3", desc: "상큼한 레몬과 탄산수로 만든 시원한 음료예요." },
    { id: 24, name: "딸기 스무디", category: "음료", price: 5500, emoji: "🍓", color: "#F8DDE4", desc: "신선한 딸기를 갈아 만든 달콤하고 상큼한 음료예요." },
];
