import { MISSION_IDS } from '../../../lib/content/types';
import type { EntryGenerator } from './$types';

export const entries: EntryGenerator = () => MISSION_IDS.map((id) => ({ id }));
