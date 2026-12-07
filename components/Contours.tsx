// Decorative contour lines, like a relief map of hill country. Purely visual.
export function MastheadContours() {
  return (
    <svg
      className="contours"
      aria-hidden="true"
      width="620"
      height="220"
      viewBox="0 0 620 220"
      fill="none"
      stroke="#1F5F6B"
      strokeOpacity="0.10"
      strokeWidth="1.5"
    >
      <path d="M0 180C90 150 140 190 220 160S360 90 440 110 560 170 620 140" />
      <path d="M0 150C80 125 150 160 230 132S360 65 445 84 565 140 620 112" />
      <path d="M0 120C85 100 155 130 235 104S365 42 450 58 570 110 620 84" />
      <path d="M20 90C100 75 160 98 240 76S370 20 455 32 575 80 620 56" />
      <path d="M60 60C130 50 180 68 250 50S380 0 460 8 580 50 620 30" />
      <path
        d="M300 220C320 190 300 160 330 140S400 120 410 90 380 40 400 0"
        strokeDasharray="5 6"
        strokeOpacity="0.22"
      />
    </svg>
  );
}

export function BandContours() {
  return (
    <svg
      className="band-contours"
      aria-hidden="true"
      width="420"
      height="200"
      viewBox="0 0 420 200"
      fill="none"
      stroke="#FFFFFF"
      strokeOpacity="0.08"
      strokeWidth="1.5"
    >
      <path d="M0 160C70 130 120 170 190 140S300 80 360 96 410 130 420 120" />
      <path d="M0 125C75 100 125 135 195 108S305 50 365 64 412 96 420 88" />
      <path d="M0 90C80 70 130 100 200 76S310 20 370 32 414 62 420 56" />
    </svg>
  );
}
