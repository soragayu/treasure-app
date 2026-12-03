"use client";

export default function RemotePage() {
    const updateOffset = async (deltaSeconds: number, reset = false) => {
        await fetch("/api/clock", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ deltaSeconds, reset }),
        });
    };

    return (
        <div className="flex h-screen flex-col items-center justify-center gap-6 bg-neutral-900 p-6 text-white">
            <h1 className="text-2xl font-bold">時計リモコン</h1>

            {/* 分の操作 */}
            <div className="flex w-full max-w-xs gap-4">
                <button
                    onClick={() => updateOffset(-60)}
                    className="flex-1 rounded-xl bg-neutral-700 py-6 text-2xl font-bold active:scale-95"
                >
                    -1分
                </button>
                <button
                    onClick={() => updateOffset(60)}
                    className="flex-1 rounded-xl bg-emerald-600 py-6 text-2xl font-bold active:scale-95"
                >
                    +1分
                </button>
            </div>

            {/* 10分の操作 */}
            <div className="flex w-full max-w-xs gap-4">
                <button
                    onClick={() => updateOffset(-600)}
                    className="flex-1 rounded-xl bg-neutral-700 py-5 text-xl font-bold active:scale-95"
                >
                    -10分
                </button>
                <button
                    onClick={() => updateOffset(600)}
                    className="flex-1 rounded-xl bg-emerald-600/90 py-5 text-xl font-bold active:scale-95"
                >
                    +10分
                </button>
            </div>

            {/* 時間の操作 */}
            <div className="flex w-full max-w-xs gap-4">
                <button
                    onClick={() => updateOffset(-3600)}
                    className="flex-1 rounded-xl bg-neutral-700 py-4 text-lg font-bold active:scale-95"
                >
                    -1時間
                </button>
                <button
                    onClick={() => updateOffset(3600)}
                    className="flex-1 rounded-xl bg-emerald-700 py-4 text-lg font-bold active:scale-95"
                >
                    +1時間
                </button>
            </div>

            <button
                onClick={() => updateOffset(0, true)}
                className="mt-4 rounded-lg bg-red-600/80 px-6 py-3 text-sm active:scale-95"
            >
                00:00（ズレ0）にリセット
            </button>
        </div>
    );
}