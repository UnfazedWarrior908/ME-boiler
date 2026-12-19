export function BrandMark({ className = 'w-8 h-8 sm:w-9 sm:h-9 shrink-0' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M20 3C20 3 9 14.5 9 23.5C9 29.8513 13.9249 35 20 35C26.0751 35 31 29.8513 31 23.5C31 19.2 28.9 15.1 26.2 11.8C25.6 15.2 23.4 17.4 23.4 17.4C23.4 17.4 24.5 11.2 20 3Z"
        fill="#0F2A44"
      />
      <path
        d="M20 15.5C20 15.5 14.5 21.2 14.5 25.8C14.5 28.948 16.9624 31.5 20 31.5C23.0376 31.5 25.5 28.948 25.5 25.8C25.5 23.5 24.2 21.2 22.8 19.6C22.4 21.5 21.2 22.7 21.2 22.7C21.2 22.7 21.9 19.3 20 15.5Z"
        fill="#C81E1E"
      />
    </svg>
  );
}
