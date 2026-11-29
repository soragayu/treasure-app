import { Suspense } from "react";
import { createRealtime, rawSql } from "@neon/realtime/server";
import Timer from "@/app/component/Timer";

const realtime = createRealtime({
    db: process.env.PGDATABASE ?? "neondb",
    secret: process.env.NEON_REALTIME_SECRET!,
});

async function TimerLoader() {
    const sealedQuery = await realtime.seal({
        query: rawSql<{ offset_seconds: number }>(
            "SELECT offset_seconds FROM clock_state WHERE id = 1"
        ),
    });

    return <Timer sealedQuery={sealedQuery} />;
}

export default function Page() {
    return (
        <Suspense
            fallback={
                <div className="flex h-screen w-full items-center justify-center bg-[#6a7260] text-[#1a1f16]">
                    Loading...
                </div>
            }
        >
            <TimerLoader />
        </Suspense>
    );
}