export default function CoursesLoading() {
  return (
    <div
      className="mx-auto grid max-w-7xl gap-5 px-5 py-8 sm:px-6 md:grid-cols-2 lg:px-8 xl:grid-cols-3"
      aria-label="Loading courses"
      role="status"
    >
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="min-h-[390px] animate-pulse rounded-lg border border-slate-200 bg-white"
        >
          <div className="h-32 bg-slate-200" />
          <div className="p-5">
            <div className="h-5 w-28 rounded bg-slate-200" />
            <div className="mt-5 h-6 w-48 rounded bg-slate-200" />
            <div className="mt-4 h-16 rounded bg-slate-100" />
          </div>
        </div>
      ))}
      <span className="sr-only">Loading published courses</span>
    </div>
  );
}
