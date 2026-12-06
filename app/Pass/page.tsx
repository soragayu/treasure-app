"use client";

import { useState } from "react";
import Link from "next/link";

type Camera = {
    id: number;
    name: string;
    cameraNumber: string;
    link: string;
}

const CAMERAS: Camera[] = [
    { id: 1, name: "太子倉庫", cameraNumber: "CAM-01", link: "/Gotouti" },
    { id: 2, name: "能勢", cameraNumber: "CAM-02", link: "/Interview2" },
    { id: 3, name: "大阪城", cameraNumber: "CAM-03", link: "/Interview" },
    { id: 4, name: "大仙公園", cameraNumber: "CAM-04", link: "/Girisya" },
    { id: 5, name: "万博公園", cameraNumber: "CAM-05", link: "/Time" },
    { id: 6, name: "関西空港", cameraNumber: "CAM-06", link: "/Interview3" },
];

export default function Pass() {

    const [camera, setCamera] = useState<number>(1);
    const [date, setDate] = useState<number>(1);
    const [password, setPassword] = useState<string>("");
    const [video, setVideo] = useState<number>(0);

    const handleUnlock = () => {
        if (camera === 1 && date === 2 && password === "イプシロン") {
            setVideo(1);
            alert("映像が見つかりました");
        } else if (camera === 5 && date === 2 && password === "シグマ") {
            setVideo(2);
            alert("映像が見つかりました");
        } else if (camera === 4 && date === 3 && password === "ガンマ") {
            setVideo(3);
            alert("映像が見つかりました");
        } else if (camera === 1 && date === 3 && password === "ラムダ") {
            setVideo(4);
            alert("映像が見つかりました");
        } else {
            alert("映像がありません");
        }
    }

    return (
        <div className="w-full h-screen flex justify-center">
            <div className="w-full max-w-100 p-9 flex flex-col gap-8">
                <div className="w-full pb-2 border-b border-[#182331] flex flex-col">
                    <p className="text-[#02e5a0] text-base font-bold">SEC-CAM TERMINAL</p>
                    <p className="text-[#94a3b8] text-sm">STATUS: normal</p>
                </div>
                <div className="w-full flex flex-col gap-4">
                    <div className="w-full flex justify-between">
                        <p className="text-[#94a3b8] text-base">01 // TARGET CAMERA</p>
                        <p className="text-[#02e5a0] text-base">場所を選択</p>
                    </div>
                    <div onClick={() => setCamera(1)} className={`w-full py-2 px-4 bg-[#111822] flex justify-between border rounded-xl ${camera === 1 ? "border-[#02e5a0]" : "border-[#94a3b8]"}`}>
                        <p className={` ${camera === 1 ? "text-[#02e5a0]" : "text-[#94a3b8]"} text-base flex items-center gap-2`}>{camera === 1 ? <span className="material-symbols-outlined text-[#02e5a0]">radio_button_checked</span> : <span className="material-symbols-outlined text-[#94a3b8]">radio_button_unchecked</span>} CAM-01<span className="text-white text-base font-bold">太子倉庫</span></p>
                        <p className="text-[#94a3b8] text-sm px-2 bg-[#1c2835] flex items-center rounded">LOCKED</p>
                    </div>
                    <div onClick={() => setCamera(2)} className={`w-full py-2 px-4 bg-[#111822] flex justify-between border rounded-xl ${camera === 2 ? "border-[#02e5a0]" : "border-[#94a3b8]"}`}>
                        <p className={` ${camera === 2 ? "text-[#02e5a0]" : "text-[#94a3b8]"} text-base flex items-center gap-2`}>{camera === 2 ? <span className="material-symbols-outlined text-[#02e5a0]">radio_button_checked</span> : <span className="material-symbols-outlined text-[#94a3b8]">radio_button_unchecked</span>} CAM-02<span className="text-white text-base font-bold">能勢</span></p>
                        <p className="text-[#94a3b8] text-sm px-2 bg-[#1c2835] flex items-center rounded">LOCKED</p>
                    </div>
                    <div onClick={() => setCamera(3)} className={`w-full py-2 px-4 bg-[#111822] flex justify-between border rounded-xl ${camera === 3 ? "border-[#02e5a0]" : "border-[#94a3b8]"}`}>
                        <p className={` ${camera === 3 ? "text-[#02e5a0]" : "text-[#94a3b8]"} text-base flex items-center gap-2`}>{camera === 3 ? <span className="material-symbols-outlined text-[#02e5a0]">radio_button_checked</span> : <span className="material-symbols-outlined text-[#94a3b8]">radio_button_unchecked</span>} CAM-03<span className="text-white text-base font-bold">大阪城</span></p>
                        <p className="text-[#94a3b8] text-sm px-2 bg-[#1c2835] flex items-center rounded">LOCKED</p>
                    </div>
                    <div onClick={() => setCamera(4)} className={`w-full py-2 px-4 bg-[#111822] flex justify-between border rounded-xl ${camera === 4 ? "border-[#02e5a0]" : "border-[#94a3b8]"}`}>
                        <p className={` ${camera === 4 ? "text-[#02e5a0]" : "text-[#94a3b8]"} text-base flex items-center gap-2`}>{camera === 4 ? <span className="material-symbols-outlined text-[#02e5a0]">radio_button_checked</span> : <span className="material-symbols-outlined text-[#94a3b8]">radio_button_unchecked</span>} CAM-04<span className="text-white text-base font-bold">大仙公園</span></p>
                        <p className="text-[#94a3b8] text-sm px-2 bg-[#1c2835] flex items-center rounded">LOCKED</p>
                    </div>
                    <div onClick={() => setCamera(5)} className={`w-full py-2 px-4 bg-[#111822] flex justify-between border rounded-xl ${camera === 5 ? "border-[#02e5a0]" : "border-[#94a3b8]"}`}>
                        <p className={` ${camera === 5 ? "text-[#02e5a0]" : "text-[#94a3b8]"} text-base flex items-center gap-2`}>{camera === 5 ? <span className="material-symbols-outlined text-[#02e5a0]">radio_button_checked</span> : <span className="material-symbols-outlined text-[#94a3b8]">radio_button_unchecked</span>} CAM-05<span className="text-white text-base font-bold">万博公園</span></p>
                        <p className="text-[#94a3b8] text-sm px-2 bg-[#1c2835] flex items-center rounded">LOCKED</p>
                    </div>
                    <div onClick={() => setCamera(6)} className={`w-full py-2 px-4 bg-[#111822] flex justify-between border rounded-xl ${camera === 6 ? "border-[#02e5a0]" : "border-[#94a3b8]"}`}>
                        <p className={` ${camera === 6 ? "text-[#02e5a0]" : "text-[#94a3b8]"} text-base flex items-center gap-2`}>{camera === 6 ? <span className="material-symbols-outlined text-[#02e5a0]">radio_button_checked</span> : <span className="material-symbols-outlined text-[#94a3b8]">radio_button_unchecked</span>} CAM-06<span className="text-white text-base font-bold">関西空港</span></p>
                        <p className="text-[#94a3b8] text-sm px-2 bg-[#1c2835] flex items-center rounded">LOCKED</p>
                    </div>
                </div>
                <div className="w-full flex flex-col gap-4">
                    <div className="w-full flex justify-between">
                        <p className="text-[#94a3b8] text-base">02 // RECORDING DATE</p>
                        <p className="text-[#02e5a0] text-base">日にちを選択</p>
                    </div>
                    <div className="w-full flex gap-1 justify-between">
                        <div onClick={() => setDate(1)} className={`w-1/4 border ${date === 1 ? "border-[#02e5a0]" : "border-[#94a3b8]"} bg-[#111822] rounded-xl p-2 flex flex-col justify-center items-center`}>
                            <p className={`text-base ${date === 1 ? "text-[#02e5a0]" : "text-white"}`}>12/04</p>
                            <p className={`text-sm ${date === 1 ? "text-[#02e5a0]" : "text-[#94a3b8]"}`}>FRI</p>
                        </div>
                        <div onClick={() => setDate(2)} className={`w-1/4 border ${date === 2 ? "border-[#02e5a0]" : "border-[#94a3b8]"} bg-[#111822] rounded-xl p-2 flex flex-col justify-center items-center`}>
                            <p className={`text-base ${date === 2 ? "text-[#02e5a0]" : "text-white"}`}>12/05</p>
                            <p className={`text-sm ${date === 2 ? "text-[#02e5a0]" : "text-[#94a3b8]"}`}>SAT</p>
                        </div>
                        <div onClick={() => setDate(3)} className={`w-1/4 border ${date === 3 ? "border-[#02e5a0]" : "border-[#94a3b8]"} bg-[#111822] rounded-xl p-2 flex flex-col justify-center items-center`}>
                            <p className={`text-base ${date === 3 ? "text-[#02e5a0]" : "text-white"}`}>12/06</p>
                            <p className={`text-sm ${date === 3 ? "text-[#02e5a0]" : "text-[#94a3b8]"}`}>SUN</p>
                        </div>
                    </div>
                </div>
                <div className="w-full flex flex-col gap-4 p-5 border border-[#94a3b8] bg-[#111822] rounded-xl">
                    <div className="w-full flex justify-between">
                        <p className="text-[#94a3b8] text-sm">03 // TIME PASSCODE</p>
                        <p className="text-[#02e5a0] text-sm">{CAMERAS[camera - 1].cameraNumber} {CAMERAS[camera - 1].name}</p>
                    </div>
                    <input type="text" placeholder="パスワードを入力" onChange={(e) => setPassword(e.target.value)} className="w-full border border-[#94a3b8] p-2 rounded-xl bg-black text-[#94a3b8]" />
                    <Link href={`${CAMERAS[camera - 1].link}`} className="text-blue-500">パスワードを忘れた方はこちら</Link>
                    <div onClick={handleUnlock} className="w-full p-2 rounded-xl bg-[#02e5a0] text-black font-bold flex justify-center">ロック解除</div>
                </div>
                {video === 1 ? (
                    <div className="w-full flex flex-col gap-4">
                        <p className="text-[#94a3b8] text-base">04 // OPEN VIDEO</p>
                        <div>
                            <p className="text-white text-lg font-bold">5:00 太子倉庫</p>
                            <video src="/movie1.mov" controls loop playsInline className="w-full rounded-xl border border-[#94a3b8] bg-black" />
                        </div>
                    </div>
                ) : null}
                {video === 2 ? (
                    <div className="w-full flex flex-col gap-4">
                        <p className="text-[#94a3b8] text-base">04 // OPEN VIDEO</p>
                        <div>
                            <p className="text-white text-lg font-bold">18:00 万博公園</p>
                            <video src="/movie2.mov" controls loop playsInline className="w-full rounded-xl border border-[#94a3b8] bg-black" />
                        </div>
                    </div>
                ) : null}
                {video === 3 ? (
                    <div className="w-full flex flex-col gap-4">
                        <p className="text-[#94a3b8] text-base">04 // OPEN VIDEO</p>
                        <div>
                            <p className="text-white text-base">この動画を見たら一度報告しよう!</p>
                            <p className="text-white text-lg font-bold">3:00 大仙公園</p>
                            <video src="/movie3.mov" controls loop playsInline className="w-full rounded-xl border border-[#94a3b8] bg-black" />
                        </div>
                    </div>
                ) : null}
                {video === 4 ? (
                    <div className="w-full flex flex-col gap-4">
                        <p className="text-[#94a3b8] text-base">04 // OPEN VIDEO</p>
                        <div>
                            <p className="text-white text-lg font-bold">11:00 太子倉庫</p>
                            <video src="/movie4.mov" controls loop playsInline className="w-full rounded-xl border border-[#94a3b8] bg-black" />
                        </div>
                    </div>
                ) : null}
            </div>
        </div>
    )
}