import FullscreenIcon from '@/assets/svg/FullscreenIcon';
import { useRequestDisplayMode } from '@/hooks/use-request-display-mode';

export default function FullscreenButton() {
  const requestDisplayMode = useRequestDisplayMode();

  return (
    <button
      aria-label='Enter fullscreen'
      data-expand-button
      className='fixed top-4 right-4 z-50 cursor-pointer rounded-full bg-white p-2.5 text-slate-700 shadow-lg ring-1 ring-slate-900/10 transition-colors hover:bg-slate-50'
      onClick={() => requestDisplayMode('fullscreen')}
    >
      <FullscreenIcon />
    </button>
  );
}
