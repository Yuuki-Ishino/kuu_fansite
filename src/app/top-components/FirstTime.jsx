import Link from "next/link";
import Image from "next/image";
import Button from "@/app/components/Button.jsx";

function FirstTime() {
  return (
    <section className="text-white pt-20">
      <div className="w-[90%] mx-auto max-w-[1280px] pb-15 border-b border-white">
        <div className="flex flex-col justify-between">
          {/* メッセージ */}
          <div className="w-[90%]">
            <p className="text-[20px] font-bold mb-5">For First-Time Visitors</p>
            <h2 className="text-[30px] font-bold mb-[14px]">初めての方へ</h2>
          </div>

          <Link href="/firstTime">
            <div className="relative w-full aspect-[3/2] rounded-xl overflow-hidden">
              <Image
                src="/images/firsttime.png"
                alt="初回用画像"
                fill
                className="object-cover"
              />
            </div>
          </Link>
            
          {/* サブメッセージ */}
          <div className="text-center mt-4">
            <p className="text-[20px] leading-[1.8] mb-5">
              ライブの雰囲気とお得な情報を知れます。<br/>
              ↓↓↓
            </p>
            <div className="flex justify-center">
              <Button href="/firstTime">MORE</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FirstTime;
