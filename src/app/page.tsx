import { getOrPromoteJourneyRow, serializeState } from '@/lib/supabaseAdmin';
import { JourneyClient } from '@/components/JourneyClient';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const row = await getOrPromoteJourneyRow();
  const initialState = serializeState(row);

  return <JourneyClient initialState={initialState} />;
}