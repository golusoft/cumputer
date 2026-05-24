export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-6">
        <div className="relative h-14 w-14">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 blur-md opacity-70 animate-pulse" />
          <div className="relative h-14 w-14 rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
            R
          </div>
        </div>
        <div className="w-48 h-0.5 rounded-full bg-white/5 overflow-hidden">
          <div className="h-full w-1/2 loader-bar rounded-full" />
        </div>
      </div>
    </div>
  );
}
