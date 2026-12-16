import { Menu, Moon, Sun } from 'lucide-react';

interface MobileHeaderProps {
  dark: boolean;
  onToggleTheme: () => void;
  onOpenSidebar: () => void;
}

export function MobileHeader({
  dark,
  onToggleTheme,
  onOpenSidebar
}: MobileHeaderProps) {
  return (
    <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 border-b backdrop-blur-md bg-[#FAF8F5]/90 border-stone-200/80 dark:bg-[#13110F]/90 dark:border-white/[0.08]">
      <button
        type="button"
        onClick={onOpenSidebar}
        className="p-2 rounded-lg hover:bg-stone-500/10"
        aria-label="Abrir menu"
      >
        <Menu className="w-5 h-5" />
      </button>
      <span className="font-serif font-bold text-base">Cordas &amp; Teoria</span>
      <button
        type="button"
        onClick={onToggleTheme}
        className="p-2 rounded-lg hover:bg-stone-500/10"
        aria-label={dark ? 'Ativar Modo Papel (Claro)' : 'Ativar Modo Estúdio (Escuro)'}
      >
        {dark ? (
          <Sun className="w-5 h-5 text-amber-400" />
        ) : (
          <Moon className="w-5 h-5 text-stone-700" />
        )}
      </button>
    </header>
  );
}
