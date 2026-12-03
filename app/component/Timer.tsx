"use client";

import { useState, useEffect } from "react";
import { createRealtimeClient, type SealedLiveQuery } from "@neon/realtime/client";
import { RealtimeProvider, useLiveQuery } from "@neon/realtime-react";
import { dseg, dseg14 } from "../ui/fonts";

type ClockRow = {
    offset_seconds: number;
};

type Props = {
    sealedQuery: SealedLiveQuery<ClockRow>;
};

export default function Timer({ sealedQuery }: Props) {
    const [client] = useState(() =>
        createRealtimeClient({
            url: process.env.NEXT_PUBLIC_NEON_REALTIME_URL!,
        })
    );

    return (
        <RealtimeProvider client={client}>
            <TimerDisplay sealedQuery={sealedQuery} />
        </RealtimeProvider>
    );
}

function TimerDisplay({ sealedQuery }: Props) {
    const { data } = useLiveQuery(sealedQuery);
    const offsetSeconds = data?.[0]?.offset_seconds ?? 0;

    // 初期値を 0秒（AM 00:00）に設定
    const [totalSeconds, setTotalSeconds] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setTotalSeconds((prev) => (prev + 1) % 86400);
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    // ローカルの経過秒数 + スマホからのズレ（0〜86399に収める）
    const currentSeconds = (((totalSeconds + offsetSeconds) % 86400) + 86400) % 86400;

    const hours24 = Math.floor(currentSeconds / 3600);
    const minutes = Math.floor((currentSeconds % 3600) / 60);
    const period = hours24 >= 12 ? "PM" : "AM";
    const hours12 = hours24 % 12;

    const displayHours = String(hours12).padStart(2, "0");
    const displayMinutes = String(minutes).padStart(2, "0");

    // 14時台（PM 02:00〜02:59）の間表示する
    // ※「14:00の1分間だけ」なら hours24 === 14 && minutes === 0
    // ※「14:00以降ずっと」なら hours24 >= 14
    const showMessage = hours24 === 14 && minutes === 0;

    return (
        <div className="flex h-screen w-full flex-col items-center justify-center bg-[#6a7260] text-[#1a1f16]">
            <div className="flex items-center">
                <p className={`${dseg14.className} text-[80px] font-bold`}>{period}</p>
                <div className={`${dseg.className} flex items-center text-[240px] tracking-[-0.08em]`}>
                    <span>{displayHours}</span>
                    <span className={currentSeconds % 2 === 0 ? "opacity-100" : "opacity-0"}>:</span>
                    <span>{displayMinutes}</span>
                </div>
            </div>

            {showMessage && (
                <p className="mt-6 text-4xl font-bold tracking-widest">password; イプシロン</p>
            )}
        </div>
    );
}