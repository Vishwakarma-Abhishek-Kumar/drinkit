import { Check, Crosshair, Loader2, MapPin, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { LOCATIONS } from '@/data/locations';
import { useUIStore } from '@/store/uiStore';
import { useUserStore } from '@/store/userStore';
import type { DeliveryLocation } from '@/types';
import { cn } from '@/utils/format';
import { Modal } from '../common/Overlay';

export function LocationModal() {
  const open = useUIStore((s) => s.locationOpen);
  const close = useUIStore((s) => s.closeLocation);
  const current = useUserStore((s) => s.location);
  const setLocation = useUserStore((s) => s.setLocation);
  const [query, setQuery] = useState('');
  const [detecting, setDetecting] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? LOCATIONS.filter((l) => `${l.area} ${l.city} ${l.pincode}`.toLowerCase().includes(q)) : LOCATIONS;
  }, [query]);

  const choose = (loc: DeliveryLocation) => {
    setLocation(loc);
    toast.success(`Delivering to ${loc.area}`, { description: `Your drinks arrive in ~${loc.eta} minutes` });
    setQuery('');
    close();
  };

  const detect = () => {
    if (!('geolocation' in navigator)) {
      toast.error('Location services are not available in this browser');
      return;
    }
    setDetecting(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        // Prototype: map the coordinates to the nearest serviceable demo area by longitude band.
        const idx = Math.abs(Math.round(pos.coords.longitude * 10)) % LOCATIONS.length;
        setDetecting(false);
        choose(LOCATIONS[idx]);
      },
      () => {
        setDetecting(false);
        toast.error('Couldn’t detect your location', { description: 'Please allow location access or pick an area below.' });
      },
      { timeout: 8000 },
    );
  };

  return (
    <Modal open={open} onClose={close} title="Change location">
      <div className="p-5 sm:p-6">
        <h2 className="pr-10 text-xl font-extrabold">Change Location</h2>
        <p className="mt-1 text-sm text-muted">We deliver drinks in minutes across these neighbourhoods.</p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={detect}
            disabled={detecting}
            className="flex h-11 items-center justify-center gap-2 rounded-xl bg-fresh px-4 text-sm font-bold text-white transition hover:bg-fresh-dark disabled:opacity-70"
          >
            {detecting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Crosshair className="h-4 w-4" />}
            Detect my location
          </button>
          <label className="flex h-11 flex-1 items-center gap-2 rounded-xl border border-line px-3 focus-within:border-ink/40">
            <Search className="h-4 w-4 text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search area, city or pincode"
              className="w-full bg-transparent text-sm outline-none"
              aria-label="Search delivery area"
            />
          </label>
        </div>
        <ul className="mt-4 max-h-[46vh] divide-y divide-line overflow-y-auto rounded-2xl border border-line">
          {results.length === 0 && (
            <li className="p-6 text-center text-sm text-muted">We’re not in “{query}” yet. Try a nearby area or pincode.</li>
          )}
          {results.map((loc) => {
            const active = loc.id === current.id;
            return (
              <li key={loc.id}>
                <button
                  type="button"
                  onClick={() => choose(loc)}
                  className={cn('flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-surface', active && 'bg-brand-50')}
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-surface">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold">{loc.area}</span>
                    <span className="block text-xs text-muted">
                      {loc.city} · {loc.pincode}
                    </span>
                  </span>
                  <span className="shrink-0 rounded-md bg-fresh-50 px-2 py-1 text-[11px] font-bold text-fresh">{loc.eta} mins</span>
                  {active && <Check className="h-4 w-4 shrink-0 text-fresh" />}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </Modal>
  );
}
