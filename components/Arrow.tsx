const paths = {
  upRight: "M5 19 19 5M6 5h13v13",
  left: "M20 12H4m7-7-7 7 7 7",
  right: "M4 12h16m-7-7 7 7-7 7",
  down: "M12 4v16m-7-7 7 7 7-7",
};

export default function Arrow({ direction = "upRight" }: { direction?: keyof typeof paths }) {
  return (
    <svg
      aria-hidden="true"
      className="inline-block align-[-0.125em] shrink-0"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d={paths[direction]} />
    </svg>
  );
}
