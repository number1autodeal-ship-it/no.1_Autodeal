export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black/80">
      <div className="container-page py-8 md:py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
        <p>
          © {new Date().getFullYear()} No. 1 Auto Deal. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <p className="uppercase tracking-[0.2em] text-[10px]">
            Power • Performance • Reliability
          </p>
        </div>
      </div>
    </footer>
  );
}

