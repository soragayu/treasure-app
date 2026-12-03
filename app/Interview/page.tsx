import Image from "next/image";

import { mincho } from "@/app/ui/fonts";

export default function InterviewPage() {
    return (
        <div className="w-full h-full bg-[#f7f7f7] pt-8 flex flex-col items-center gap-8">
            {/* ヘッダー */}
            <div className="w-full max-w-100 flex items-center justify-center gap-2">
                <Image src="/rogo3.jpg" alt="logo" width={706} height={750} className="w-1/10" />
                <p className="text-base font-bold">街角インタビュー</p>
            </div>

            {/* ヒーローセクション */}
            <div className="w-full max-w-100 relative">
                <Image src="/cafe-hero.jpg" alt="喫茶店の外観" width={695} height={727} className="w-full brightness-75" />
                <div className={`w-full absolute p-4 text-white ${mincho.className} inset-0 items-center justify-center flex flex-col gap-4 text-center`}>
                    <p className="text-2xl">ページをめくる音と、一杯の珈琲。</p>
                    <p className="text-sm">路地裏の古本喫茶「栞（しおり）」店主に聞く、お店を続ける理由。</p>
                </div>
            </div>

            {/* プロフィール */}
            <div className="w-full max-w-100 flex flex-col items-center">
                <p className="text-[#5e5e5e] text-sm">PROFILE</p>
                <p className="text-base border-b font-bold border-[#fe5752]">今回お話を伺った方</p>
            </div>
            <div className="w-4/5 max-w-100 p-4 shadow-[0_2px_8px_rgba(0,0,0,0.08)] bg-white flex flex-col gap-4">
                <Image src="/owner.jpg" alt="店主の佐藤さん" width={670} height={730} className="w-full" />
                <p className="text-sm font-semibold text-[#5e5e5e]">古本喫茶「栞」店主</p>
                <p className="text-lg font-bold">困田 謎一（こまるだ なぞいち）</p>
                <p className="text-base">
                    出版社で10年間編集者として勤務したのち、2021年に地元の商店街の路地裏に古本と珈琲の店をオープン。店内の本は約2,000冊。
                </p>
            </div>

            {/* インタビュー本編 */}
            <div className="w-full max-w-100 flex flex-col items-center">
                <p className="text-[#5e5e5e] text-sm">INTERVIEW</p>
                <p className="text-base border-b font-bold border-[#fe5752]">方言についてのこれから</p>
            </div>

            {/* Q1 */}
            <div className="w-4/5 max-w-100 p-4 shadow-[0_2px_8px_rgba(0,0,0,0.08)] bg-white flex flex-col gap-4">
                <p className="text-sm font-semibold text-[#fe5752]">Q1. 開業のきっかけ</p>
                <p className="text-lg font-bold">どこに問題文が隠れているのですか？</p>
                <p className="text-base">
                    まとめには、たくさんの意味が含まれているのです。そこを見逃していては、一生見つけることはできないでしょうね。
                </p>
            </div>

            {/* Q2 */}
            <div className="w-4/5 max-w-100 p-4 shadow-[0_2px_8px_rgba(0,0,0,0.08)] bg-white flex flex-col gap-4">
                <Image src="/bookshelf.jpg" alt="店内の本棚" width={1055} height={747} className="w-full" />
                <p className="text-sm font-semibold text-[#fe5752]">Q2. 選書のこだわり</p>
                <p className="text-lg font-bold">最後の一文の意味がわかりません</p>
                <p className="text-base">
                    サイトの中身をまだ隅々まで確認できていないからですね。もう一度しっかり読み込んで、理解を深めましょう。
                </p>
            </div>

            {/* Q3 */}
            <div className="w-4/5 max-w-100 p-4 shadow-[0_2px_8px_rgba(0,0,0,0.08)] bg-white flex flex-col gap-4">
                <Image src="/coffee.jpg" alt="ハンドドリップ珈琲" width={1066} height={751} className="w-full" />
                <p className="text-sm font-semibold text-[#fe5752]">Q3. お客さんとの関わり</p>
                <p className="text-lg font-bold">指示分が出てきた時の対処法は？</p>
                <p className="text-base">
                    教室の中をよく見渡してみましょう。きっとあなたなら気づくことができるはずです。
                </p>
            </div>

            {/* 編集後記 */}
            <div className="w-full max-w-100 flex flex-col items-center">
                <p className="text-[#5e5e5e] text-sm">POSTSCRIPT</p>
                <p className="text-base border-b font-bold border-[#fe5752]">編集後記</p>
            </div>
            <div className="w-4/5 max-w-100 shadow-[0_2px_8px_rgba(0,0,0,0.08)] bg-white p-4 flex flex-col items-center gap-4">
                <p className="text-base">
                    取材中も焙煎の香ばしい匂いが漂い、つい長居したくなる素敵な空間でした。休日に少しだけ日常から離れたいとき、ぜひ立ち寄ってみてください。
                </p>
                <p className="text-sm font-bold text-[#5e5e5e]">取材・文：編集部</p>
            </div>
            <Image src="/banner2.jpg" alt="banner" width={4118} height={763} className="max-w-100 w-full" />
        </div>
    );
}