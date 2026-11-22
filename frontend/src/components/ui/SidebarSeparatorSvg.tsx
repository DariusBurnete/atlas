const mirrored = false;

type CurvedLineProps = {
  color?: string;
  strokeWidth?: number;
};

export default function CurvedLine({
  color = "#1F2937",
  strokeWidth = 2,
}: CurvedLineProps) {
  return (
    <div className="relative w-full">
    <svg
      viewBox="0 0 957 130"
      preserveAspectRatio="none"
      className="absolute top-0 left-0 w-full h-[82.5px] z-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
        <g
            style={{
                transform: `scaleX(${mirrored ? -1 : 1})`,
                transformOrigin: "center",
                transition: "transform 300ms ease"
            }}
        >
            <path
                d="
                    M 0 126
                    H 439.5
                    Q 478.5 126 478.5 87
                    V 35
                    Q 478.5 -2 517.5 -2
                    H 583.5
                "
                stroke={color}
                strokeWidth={strokeWidth}
                strokeLinecap="butt"
                vectorEffect="non-scaling-stroke"
                strokeLinejoin="round"
            />
        </g>
    </svg>
    </div>
  );
}
