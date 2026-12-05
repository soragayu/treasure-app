import Image from "next/image";
import { yuji_syuku } from "../ui/fonts"

export default function Girisya() {
    return (
        <>
            <div className="fixed inset-0 -z-10 flex justify-center">
                <Image src="/back.jpg" alt="back" width={1276} height={2381} className="w-full h-screen object-cover" />
            </div>
            <div className="w-full flex justify-center">
                <div className="max-w-100 w-full px-4 pt-4">
                    <div className={`w-full border h-full ${yuji_syuku.className} flex flex-col items-center gap-6`}>
                        <div className="w-full px-8 pt-4">
                            <div className="w-full p-1 border-2">
                                <div className="w-full py-2 px-6 border flex flex-col items-center">
                                    <p className="text-xs">全24文字</p>
                                    <p className="text-base">ギリシャ文字一覧</p>
                                </div>
                            </div>
                        </div>
                        <Image src="/figure.png" alt="figure" width={886} height={986} className="w-full px-1" />
                        <div className="w-full px-8 pb-4">
                            <div className="w-full p-1 border-2">
                                <div className="w-full p-2 px-6 border flex flex-col items-center gap-1">
                                    <p className="bg-[#B22D35] p-1 rounded text-sm text-white">今日の格言</p>
                                    <div className="w-full flex flex-col items-start text-xs">
                                        <p>ー其の壱ー</p>
                                        <p>青は珊瑚、黄は獅子とす</p>
                                        <p>さらば、緑は何たるか</p>
                                        <p>ー其の弍ー</p>
                                        <p>黄は緑へ猛進せし後、青を見つけて直進す</p>
                                        <p>その通った道を黒く染めし時</p>
                                        <p>その形にこそ求むるパスワードは宿る</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <Image src="/banner5.jpg" alt="banner" width={4118} height={835} className="max-w-100 w-full" />
                </div>
            </div>
        </>
    )
}