import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
    const authHeader = req.headers.get('authorization');
    if (process.env.CRON_SECRET && authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
        return new Response('Unauthorized', { status: 401 });
    }

    const supabase = await getSupabaseServerClient();

    // Call the database function to calculate scores for everyone
    const { data, error } = await supabase.rpc('calculate_weekly_scores');

    if (error) {
        console.error('Weekly score job failed:', error);
        return new Response(`Error: ${error.message}`, { status: 500 });
    }

    console.log("Weekly score job executed:", data);
    return NextResponse.json({ ok: true, result: data });
}