'use client';

import { useRouter, useSearchParams } from 'next/navigation';

export function EventFilters() {
  const router = useRouter();
  const params = useSearchParams();

  const apply = (formData: FormData) => {
    const next = new URLSearchParams(params.toString());
    formData.forEach((v, k) => {
      if (String(v)) next.set(k, String(v));
      else next.delete(k);
    });
    router.push(`/events?${next.toString()}`);
  };

  return (
    <form className="card" action={apply}>
      <input name="q" placeholder="Search title/description" defaultValue={params.get('q') ?? ''} />
      <input name="city" placeholder="City" defaultValue={params.get('city') ?? ''} />
      <input name="state" placeholder="State" defaultValue={params.get('state') ?? ''} />
      <input name="minFee" type="number" placeholder="Min fee" defaultValue={params.get('minFee') ?? ''} />
      <input name="maxFee" type="number" placeholder="Max fee" defaultValue={params.get('maxFee') ?? ''} />
      <select name="juried" defaultValue={params.get('juried') ?? ''}><option value="">Juried?</option><option value="yes">Yes</option><option value="no">No</option></select>
      <select name="electricity" defaultValue={params.get('electricity') ?? ''}><option value="">Electricity?</option><option value="yes">Yes</option><option value="no">No</option></select>
      <select name="sort" defaultValue={params.get('sort') ?? 'soonest'}><option value="soonest">Soonest</option><option value="deadline">Deadline soonest</option><option value="cheapest">Cheapest fee</option><option value="newest">Newest</option></select>
      <button type="submit">Apply filters</button>
    </form>
  );
}
