// Vuetify 로고 (흰색, 조각마다 투명도를 달리해 구조를 살림. 파랑 바탕)
// — 전달받은 이미지를 보고 다시 그린 근사치
export function VuetifyLogo() {
  return (
    <svg viewBox="0 0 300 265" className="mt-2 h-auto w-14">
      <path fill="#FFFFFF" fillOpacity="0.55" d="M0 0H155L78 138Z" />
      <path
        fill="#FFFFFF"
        fillOpacity="0.75"
        d="M155 0L78 138C72 95 70 40 100 18C112 9 130 3 155 0Z"
      />
      <path fill="#FFFFFF" fillOpacity="0.8" d="M187 0L93 163L150 265C185 180 200 80 187 0Z" />
      <path fill="#FFFFFF" d="M187 0H300L150 265C185 180 200 80 187 0Z" />
    </svg>
  );
}
