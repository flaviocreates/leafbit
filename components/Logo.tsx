export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Leaf shape */}
        <path
          d="M8 28C8 28 6 18 12 12C18 6 28 4 28 4C28 4 26 14 20 20C14 26 8 28 8 28Z"
          stroke="#10b981"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Leaf vein */}
        <path
          d="M28 4C28 4 18 14 8 28"
          stroke="#10b981"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Bite mark */}
        <path
          d="M22 8C20 9 19 11 20 13C21 11 22 9.5 22 8Z"
          fill="white"
          stroke="white"
          strokeWidth="2"
        />
      </svg>
      <span className="text-xl font-semibold tracking-tight text-primary">
        leafbit
      </span>
    </div>
  );
}
