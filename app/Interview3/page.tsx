import Image from "next/image";
import { yuji_syuku } from "../ui/fonts";

export default function InterviewKomonjo() {
    return (
        <>
            {/* 背景固定画像 */}
            <div className="fixed inset-0 -z-10 flex justify-center">
                <Image src="/back.jpg" alt="back" width={1276} height={2381} className="w-full h-screen object-cover" />
            </div>

            <div className="w-full flex justify-center">
                <div className="max-w-100 w-full px-4 pt-4">
                    <div className={`w-full border h-full ${yuji_syuku.className} flex flex-col items-center gap-6 py-4`}>

                        {/* タイトル枠 */}
                        <div className="w-full px-8">
                            <div className="w-full p-1 border-2">
                                <div className="w-full py-2 px-6 border flex flex-col items-center text-center">
                                    <p className="text-xs">特別対談・聞書</p>
                                    <p className="text-base">千年残る紙を漉く</p>
                                </div>
                            </div>
                        </div>

                        {/* アイキャッチ画像 */}
                        <Image src="/craftsman.jpg" alt="和紙職人の作業風景" width={2528} height={1696} className="w-full px-4" />

                        {/* 語り手プロフィール */}
                        <div className="w-full px-8">
                            <div className="w-full p-1 border-2">
                                <div className="w-full p-2 px-4 border flex flex-col items-center gap-1">
                                    <p className="bg-[#B22D35] px-2 py-0.5 rounded text-sm text-white">語り手</p>
                                    <p className="text-sm font-bold">越前和紙職人・黒田 宗介</p>
                                    <p className="text-xs leading-relaxed">
                                        代々続く紙漉き工房の五代目。古文書の修復にも使われる手漉き和紙を、昔ながらの製法で守り続けている。
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* インタビュー問答 壱 */}
                        <div className="w-full px-8">
                            <div className="w-full p-1 border-2">
                                <div className="w-full p-3 px-4 border flex flex-col items-start gap-2">
                                    <p className="bg-[#B22D35] px-2 py-0.5 rounded text-xs text-white">問 壱</p>
                                    <p className="text-sm font-bold">なぜ、緑がわからないのですか？</p>
                                    <div className="w-full flex flex-col items-start text-xs gap-1 leading-relaxed">
                                        <p>「赤と黄の法則が読み取りづらいのですね」</p>
                                        <p>「小学生時代の算数を思い出してみてください。何か思いつくかもしれません。」</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* インタビュー問答 弐 */}
                        <div className="w-full px-8">
                            <div className="w-full p-1 border-2">
                                <div className="w-full p-3 px-4 border flex flex-col items-start gap-2">
                                    <p className="bg-[#B22D35] px-2 py-0.5 rounded text-xs text-white">問 弐</p>
                                    <p className="text-sm font-bold">その後が難しすぎませんか？</p>
                                    <div className="w-full flex flex-col items-start text-xs gap-1 leading-relaxed">
                                        <p>「文章の通りに獅子を動かしてみましょう。道ができるはずです。」</p>
                                        <p>「道を染めてみると、一覧にある文字に似た形が出てきませんか？」</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 結びの言葉 */}
                        <div className="w-full px-8 pb-2">
                            <div className="w-full p-1 border-2">
                                <div className="w-full p-2 px-6 border flex flex-col items-center gap-1">
                                    <p className="bg-[#B22D35] px-2 py-0.5 rounded text-sm text-white">取材後記</p>
                                    <div className="w-full flex flex-col items-start text-xs leading-relaxed">
                                        <p>工房に響く水の音と、職人の静かな眼差し。</p>
                                        <p>一枚の紙の奥には、計り知れぬ歳月と祈りが込められていた。</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                    <Image src="/banner6.jpg" alt="banner" width={3168} height={1344} className="max-w-100 w-full" />
                </div>
            </div>
        </>
    );
}