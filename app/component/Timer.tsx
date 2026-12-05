"use client";

import { useState, useEffect } from "react";
import { dseg, dseg14 } from "../ui/fonts";

export default function Timer() {
    const [offsetSeconds, setOffsetSeconds] = useState(0);

    // 初期値を 0秒（AM 00:00:00）に設定
    const [totalSeconds, setTotalSeconds] = useState(0);

    // 1秒ごとに時計を進める
    useEffect(() => {
        const timer = setInterval(() => {
            setTotalSeconds((prev) => (prev + 1) % 86400);
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    // 1秒ごとにサーバーから最新のズレを取得する
    useEffect(() => {
        const fetchOffset = async () => {
            try {
                const res = await fetch("/api/clock", { cache: "no-store" });
                if (!res.ok) return;
                const data = await res.json();
                setOffsetSeconds(data.offsetSeconds ?? 0);
            } catch {
                // 通信エラー時は無視（次の1秒後に再試行される）
            }
        };

        fetchOffset();
        const poller = setInterval(fetchOffset, 1000);

        return () => clearInterval(poller);
    }, []);

    // ローカルの経過秒数 + スマホからのズレ（0〜86399に収める）
    const currentSeconds = (((totalSeconds + offsetSeconds) % 86400) + 86400) % 86400;

    const hours24 = Math.floor(currentSeconds / 3600);
    const minutes = Math.floor((currentSeconds % 3600) / 60);
    const seconds = currentSeconds % 60;
    const period = hours24 >= 12 ? "PM" : "AM";
    const hours12 = hours24 % 12;

    const displayHours = String(hours12).padStart(2, "0");
    const displayMinutes = String(minutes).padStart(2, "0");
    const displaySeconds = String(seconds).padStart(2, "0");

    // 14時台（PM 02:00〜02:59）の間表示する
    // ※「14:00の1分間だけ」なら hours24 === 14 && minutes === 0
    // ※「14:00以降ずっと」なら hours24 >= 14
    const showMessage = hours24 === 14 && minutes === 0;

    return (
        <div className="flex h-screen w-full flex-col items-center justify-center bg-[#6a7260] text-[#1a1f16]">
            <div className="flex items-baseline">
                <p className={`${dseg14.className} mr-4 text-[80px] font-bold`}>{period}</p>
                <div className={`${dseg.className} flex items-baseline text-[240px] tracking-[-0.08em]`}>
                    <span>{displayHours}</span>
                    <span className={currentSeconds % 2 === 0 ? "opacity-100" : "opacity-0"}>:</span>
                    <span>{displayMinutes}</span>
                    <span className="ml-4 text-[120px]">{displaySeconds}</span>
                </div>
            </div>

            {showMessage && (
                <p className="mt-6 text-4xl font-bold tracking-widest">password; イプシロン</p>
            )}
        </div>
    );
}