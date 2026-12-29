import { isClosed } from '$lib/opportunities';
import { supabase } from '$lib/supabaseClient';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ setHeaders }) => {
    // 1. Fetch the first 4 active programs to highlight on the homepage
    const { data: programs, error: progErr } = await supabase
        .from('programs')
        .select('*')
        .eq('is_published', true)
        .limit(4);

    // 2. Fetch the team, founders first
    const { data: team, error: teamErr } = await supabase
        .from('team_members')
        .select('name, role, image_url')
        .order('display_order', { ascending: true });

    // 3. Fetch recent opportunities and show the first 3 that are still open
    const { data: recent, error: oppErr } = await supabase
        .from('opportunities')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(30);

    const failure = progErr || teamErr || oppErr;
    if (failure) {
        console.error('Error fetching home data:', failure);
    } else {
        // Only cache complete pages, so a brief outage is not served for an hour
        setHeaders({
            'cache-control': 'public, max-age=3600, s-maxage=3600'
        });
    }

    return {
        programs: programs || [],
        team: team || [],
        opportunities: (recent || []).filter((o) => !isClosed(o.deadline)).slice(0, 3)
    };
};
