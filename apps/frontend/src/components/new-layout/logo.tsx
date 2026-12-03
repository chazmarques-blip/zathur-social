'use client';

export const Logo = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="60"
      height="60"
      viewBox="0 0 100 100"
      fill="none"
      className="mt-[8px] min-w-[60px] min-h-[60px]"
      role="img"
      aria-label="Zathur Social"
    >
      <g transform="translate(10 10) scale(0.8)">
        <polygon
          points="10,14 90,14 90,30 45.8,64 32.8,64 77,30 10,30"
          fill="#4DA2E3"
        />
        <polygon
          points="90,86 10,86 10,70 54.2,36 67.2,36 23,70 90,70"
          fill="#4DA2E3"
        />
      </g>
    </svg>
  );
};
