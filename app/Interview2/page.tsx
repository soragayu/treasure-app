import Image from "next/image";

export default function InterviewStyleB() {
    return (
        <div className="w-full px-8 pt-8 bg-white flex flex-col items-center gap-8">
            <p>LIFE<span className="text-[#16b9e7]">.ノート</span></p>

            {/* タイトル＆アイキャッチ */}
            <div className="w-full max-w-100">
                <Image src="/pottery-hero.jpg" alt="陶芸工房の様子" width={674} height={469} />
                <p className="text-lg font-bold">手仕事が繋ぐ時間。路地裏の陶芸家に聞く、器づくりの現在地</p>
            </div>

            {/* バナー */}
            <div className="w-full max-w-100">
                <Image src="/interview-banner.jpg" alt="インタビューバナー" width={901} height={163} />
            </div>

            {/* 目次 */}
            <div className="w-full max-w-100 bg-[#FAFAF6] p-4 flex flex-col gap-2">
                <div className="w-full flex items-center gap-2">
                    <Image src="/logo-note.jpg" alt="logo" width={483} height={486} className="w-1/10" />
                    <p className="font-semibold">このインタビュー記事の目次</p>
                </div>
                <div className="text-sm text-[#757575] tracking-wider">
                    <p>- 今回お話を伺った方</p>
                    <p>- 時計で詰まったきっかけ</p>
                    <p>- ロゴマークへのこだわり</p>
                    <p>- 色が使われている違和感</p>
                    <p>- 逆順にしてみる？</p>
                    <p>- これから挑戦したいこと</p>
                </div>
            </div>

            {/* セクション1 */}
            <div className="w-full max-w-100 flex flex-col gap-2">
                <p className="font-semibold px-4 border-l-4 border-[#7F1184]">今回お話を伺った方</p>
                <Image src="/potter.jpg" alt="陶芸家の高橋さん" width={678} height={462} />
                <p className="text-sm px-4 text-[#757575]">
                    陶芸家・解丸 誠（ときまる まこと）。美大卒業後、益子での修行を経て独立。現在は住宅街の小さな工房で、日常使いの器を中心に制作している。
                </p>
            </div>

            {/* セクション2 */}
            <div className="w-full max-w-100 flex flex-col gap-2">
                <p className="font-semibold px-4 border-l-4 border-[#F067A6]">時計で詰まったきっかけ</p>
                <Image src="/wheel.jpg" alt="ろくろを回す手元" width={676} height={459} />
                <p className="text-sm px-4 text-[#757575]">
                    問題文の場所がかなりわかりづらいんですよね。最後のまとめを読むことが大事かもしれません。
                </p>
            </div>

            {/* セクション3 */}
            <div className="w-full max-w-100 flex flex-col gap-2">
                <p className="font-semibold px-4 border-l-4 border-[#65BBE9]">ロゴマークへのこだわり</p>
                <Image src="/clay.jpg" alt="釉薬のサンプル" width={683} height={471} />
                <p className="text-sm px-4 text-[#757575]">
                    矢印が描かれたロゴマークこそが、もっとも重要で見逃せないものだと考えています。
                </p>
            </div>

            {/* セクション4 */}
            <div className="w-full max-w-100 flex flex-col gap-2">
                <p className="font-semibold px-4 border-l-4 border-[#FF0000]">色が使われている違和感</p>
                <Image src="/kiln.jpg" alt="窯の中" width={678} height={462} />
                <p className="text-sm px-4 text-[#757575]">
                    ロゴに使われている色がサイトのどこかにもあるのですが、それを探してみるのもいいかもしれませんね。
                </p>
            </div>

            {/* セクション5 */}
            <div className="w-full max-w-100 flex flex-col gap-2">
                <p className="font-semibold px-4 border-l-4 border-[#F4E511]">逆順にするとは？</p>
                <Image src="/tableware.jpg" alt="食卓に並んだ器" width={679} height={463} />
                <p className="text-sm px-4 text-[#757575]">
                    単に色を反転させて、同じことをやってみればいいと思いますよ。私の長年の経験上は。
                </p>
            </div>

            {/* セクション6 */}
            <div className="w-full max-w-100 flex flex-col gap-2">
                <p className="font-semibold px-4 border-l-4 border-[#00B16B]">これから挑戦したいこと</p>
                <Image src="/ending.jpg" alt="工房の棚に並ぶ作品" width={680} height={454} />
                <p className="text-sm px-4 text-[#757575]">
                    「来年は地元のカフェや料理人の方と一緒に、そのお店のメニューに合わせたオリジナルの器を作るプロジェクトを企画しています。使う現場の声を聞きながら形にするのが楽しみです」
                </p>
            </div>

            {/* まとめ */}
            <div className="w-full max-w-100 flex flex-col gap-2">
                <p className="font-semibold px-4 border-l-4">器は毎日の暮らしを彩る相棒だ!</p>
                <Image src="/ending.jpg" alt="完成した器" width={680} height={454} />
                <p className="text-sm px-4 text-[#757575]">
                    いかがでしたか。一つひとつ手作業で生み出される器には、作り手の思いと土地の個性が詰まっています。
                    <br />
                    次のお休みには、お気に入りの一客を探しに小さな工房や器屋さんを巡ってみるのもいいかもしれませんね。
                </p>
            </div>
            <Image src="/banner4.jpg" alt="banner" width={4110} height={799} className="max-w-100 w-full" />
        </div>
    );
}