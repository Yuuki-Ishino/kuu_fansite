import Accordion from "../components/Accordion";
import Button from "../components/Button";
import Image from "next/image";

export default function FirstPage() {
  return (
    <section className="bg-img no-bg min-h-screen text-white">
      <div className="h-[500px] w-full no-bg"></div>
      <div className="max-w-2xl bg-black/90 mx-auto px-5 py-5 space-y-20">

        {/* ① ファーストビュー */}
        <div className="text-center space-y-4">
          <p className="text-sm">
            初めての方へ🔰
          </p>

          <h1 className="text-3xl font-bold leading-relaxed">
            はじめまして。
          </h1>

          <p className="leading-7">
            SNSで見つけてくれてありがとう。<br />
            初めてのライブでも大丈夫。<br />
            会いに来るまでを順番に紹介するよ。
          </p>

          <p className="font-bold">
            初めて来てくれた方には特典も🎁
          </p>
        </div>

        {/* ① ファーストビュー */}
        <div className="text-center space-y-3">
          <h1 className="text-2xl font-bold leading-relaxed mb-20">
            ライブってどんな感じ？
          </h1>
          <p>
            
          </p>
          <div className="relative w-full aspect-[2/3] rounded-xl overflow-hidden">
            <Image
              src="/images/kuu/kuu1.jpg"
              alt="kuu1"
              fill
              className="object-cover"
            />
          </div>

        </div>

        {/* ① ファーストビュー */}
        <div className="text-center space-y-3">
          <h1 className="text-2xl font-bold leading-relaxe mb-20">
            こんな雰囲気です🎤
          </h1>
          <p>
            
          </p>
          <div className="relative w-full aspect-[2/3] rounded-xl overflow-hidden">
            <Image
              src="/images/kuu/kuu2.JPG"
              alt="kuu2"
              fill
              className="object-cover"
            />
          </div>

        </div>

        {/* ① ファーストビュー */}
        <div className="text-center space-y-3">
          <h1 className="text-2xl font-bold leading-relaxed mb-20">
            会ってみたいと思ったら...
          </h1>
          <p>
            
          </p>
          <div className="relative w-full aspect-[2/3] rounded-xl overflow-hidden">
            <Image
              src="/images/kuu/kuu3.jpg"
              alt="kuu3"
              fill
              className="object-cover"
            />
          </div>

        </div>

        {/* ① ファーストビュー */}
        <div className="text-center space-y-3">
          <h1 className="text-2xl font-bold leading-relaxed">
            まずは会える日を探してみよう🗓
          </h1>
          <p className="mb-10">
            出演: に DD と書いてある日程、場所でライブがあるよ
          </p>
          <div className="">
            <iframe
              title="カレンダー"
              src="https://timetreeapp.com/public_calendars/latte/embed/?calendar_name=true&frame_color=%2347b2f7"
              style={{
                width: "100%",
                minHeight: "200px",
                aspectRatio: "4/5",
                border: "none",
              }}
            ></iframe>
          </div>
        </div>

        {/* ① ファーストビュー */}
        <div className="text-center space-y-3">
          <h1 className="text-2xl font-bold leading-relaxed">
            行きたい日が見つかった？
          </h1>
          <p className="mb-10">
            TimeTreeの詳細からチケットサイトにいこう
          </p>
          <div className="relative w-full aspect-[2/3] rounded-xl overflow-hidden">
            <Image
              src="/images/timetree1.jpg"
              alt="timetree"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* ① ファーストビュー */}
        <div className="text-center space-y-3">
          <h1 className="text-2xl font-bold leading-relaxed mb-20">
            あとはチケットを取って待つだけ...
          </h1>
          <p>
            
          </p>
          <div className="relative w-full aspect-[2/3] rounded-xl overflow-hidden">
            <Image
              src="/images/kuu/kuu4.jpg"
              alt="kuu4"
              fill
              className="object-cover"
            />
          </div>

        </div>

        {/* ① ファーストビュー */}
        <div className="text-center space-y-3 relative">
          <h1 className="text-2xl font-bold leading-relaxed">
            そしてライブが終わったら...
          </h1>
          <p className="mb-10">
            直接会って話せる特典会があるよ
          </p>
          <div className="relative w-full aspect-[2/3] rounded-xl overflow-hidden">
            <Image
              src="/images/kuu/kuu6.JPG"
              alt="kuu6"
              fill
              className="object-cover"
            />
          </div>
          
        </div>

        {/* ① ファーストビュー */}
        <div className="text-center space-y-3">
          <h1 className="text-2xl font-bold leading-relaxed">
            そして、初めて来てくれた方には...🎁<br />
          </h1>
          <p className="mb-10">
            お得なスタンプカードがもらえるよ
          </p>
          <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden">
            <Image
              src="/images/events/stamp.jpg"
              alt=""
              fill
              className="object-cover"
            />
          </div>

        </div>

        {/* ① ファーストビュー */}
        <div className="text-center space-y-3">
          <h1 className="text-2xl font-bold leading-relaxed">
            よくある質問💭<br />
          </h1>
          <div className="text-left">
            <Accordion title="💬 よくある質問">
              <div className="space-y-5">
                <div>
                  <p className="font-bold">Q. 1人でも大丈夫？</p>
                  <p>A. 一人で参加する人もよくいるよ</p>
                </div>
                <div>
                  <p className="font-bold">Q. 持ち物は？</p>
                  <p>スマホ、ドリンク代、ペンライト（貸出あるよ）、楽しむ気持ち</p>
                </div>
                <div>
                  <p className="font-bold">Q. コールできません</p>
                  <p>A. 見るだけでも全然OK!</p>
                </div>
                <div>
                  <p className="font-bold">Q. 当日券でもいい？</p>
                  <p>A. もちろん大丈夫だけど、入場がスムーズに行えるのと金額的にお得だから、事前購入がおすすめ</p>
                </div>
                <div>
                  <p className="font-bold">Q. 撮影会とは？</p>
                  <p>A. ライブはないけど、特典会（お話と撮影）のみの日程だよ</p>
                </div>
                <div>
                  <p className="font-bold">Q. 他にもわからないことが...</p>
                  <p>A. 気軽にインスタのDMで相談してね</p>
                </div>
              </div>
            </Accordion>
          </div>

        </div>
        

        {/* ③ 下部CTA */}
        <div id="ticket" className="pt-10 text-center space-y-6">
          <h2 className="text-xl font-bold">↓ 次のライブはこちら ↓</h2>

          <div >
            <iframe
              title="カレンダー"
              src="https://timetreeapp.com/public_calendars/latte/embed/list?calendar_name=true&frame_color=%2347b2f7"
              style={{
                width: "100%",
                minHeight: "400px",
                aspectRatio: "680 / 400",
                border: "none",
              }}
            ></iframe>
          </div>
        </div>

      </div>
    </section>
  );
}
