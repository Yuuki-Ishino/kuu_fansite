import Image from "next/image";
import { FaXTwitter, FaInstagram , FaTiktok} from "react-icons/fa6";

const members = {
  Kuu: {
    name: "くう",
		subname: "Kuu",
		color: "blue",
		old: "24",
		birth: "9月14日",
		height: "174cm",
		weight: "秘密",
		brood: "A",
		favo: "自分のことを認められる時間",
		nfavo: "熟睡すること",
		mbti: "ENTP",
		image: "/images/members/kuu.PNG",
		description: "お家のワンちゃんの名前もくうです。",
		instagram: "https://www.instagram.com/ku_dredre/",
		X: "https://x.com/ku_dredre",
		tiktok: "https://www.tiktok.com/@ku_dredre"
  },
  Hinase: {
    name: "ひなせ",
		subname: "Hinase",
		color: "white",
		old: "24",
		birth: "3月17日",
		height: "178",
		weight: "ガッツリ",
		brood: "O",
		favo: "SE探し",
		nfavo: "あやせと間違えられること😡",
		mbti: "ENFP",
		image: "/images/members/hinase.PNG",
		description: "カレーを失敗したことがあります。",
		instagram: "https://www.instagram.com/hinase__dredre/",
		X: "https://x.com/hinase_dredre",
		tiktok: "https://www.tiktok.com/@hinase_dredre"
  },
  Ayase: {
    name: "あやせ",
		subname: "Ayase",
		color: "red",
		old: "24",
		birth: "3/3",
		height: "175cm",
		weight: "57kg",
		brood: "B",
		favo: "ちいかま",
		nfavo: "絶叫系アトラクション",
		mbti: "INTP",
		image: "/images/members/ayase.PNG",
		description: "自認ハチワレで生きてます",
		instagram: "https://www.instagram.com/ayase_dredre/",
		X: "https://x.com/ayase_dredre",
		tiktok: "https://www.tiktok.com/@ayase_dredre"
  },
  Sino: {
    name: "しの",
		subname: "Sino",
		color: "purple",
		old: "20",
		birth: "10月25日",
		height: "225cm",
		weight: "55kg",
		brood: "S型",
		favo: "ハンバーグ",
		nfavo: "嘘",
		mbti: "ABCD",
		image: "/images/members/shino.PNG",
		description: "ドリーム見せるぜやっほい",
		instagram: "https://www.instagram.com/sino_dredre/",
		X: "https://x.com/sino_dredre",
		tiktok: "https://www.tiktok.com/@sino_dredre"
  },
  Reijyu: {
    name: "れいじゅ",
		subname: "Reijyu",
		color: "yellow",
		old: "21",
		birth: "10月31日",
		height: "175cm",
		weight: "りんご56kg分",
		brood: "O型",
		favo: "読書、お喋り",
		nfavo: "絶叫マシン、辛い食べ物",
		mbti: "ENTP.ENFJ",
		image: "/images/members/reiju.JPG",
		description: "毎日ハンカチ持ってます",
		instagram: "https://www.instagram.com/reijyu_dredre/",
		X: "https://x.com/reijyu_dredre",
		tiktok: "https://www.tiktok.com/@reijyu_dredre"
  },
  Momo: {
    name: "もも",
		subname: "Momo",
		color: "🍑(ピンク)",
		old: "当ててみな",
		birth: "12月2日",
		height: "173.513752...cm",
		weight: "大きめな桃10個くらいかな",
		brood: "O型",
		favo: "ちからもちの子",
		nfavo: "フレネミー",
		mbti: "INFP",
		image: "/images/members/momo.jpg",
		description: "今ならonlyだよ",
		instagram: "https://www.instagram.com/momo_dredre/",
		X: "https://x.com/momo_dredre",
		tiktok: "https://www.tiktok.com/@momo_dredre"
  },
  Juri: {
    name: "じゅり",
		subname: "Juri",
		color: "green",
		old: "22",
		birth: "6月1日",
		height: "175cm",
		weight: "55kg",
		brood: "AB型",
		favo: "褒められること",
		nfavo: "器用さを求められること",
		mbti: "ENFJ",
		image: "/images/members/juri.JPG",
		description: "褒められて育つ緑の王子様です。多分",
		instagram: "https://www.instagram.com/juri.iconn/",
		X: "https://x.com/Juri_iconn/",
		tiktok: "https://www.tiktok.com/@juri.iconn/"
  },
};

export default async function MemberPage({ params }) {
	const { name } = await params;
  const member = members[name];

  if (!member) {
    return <div className="p-10">Member not found</div>;
  }

  return (
	<section className="pt-20 bg-img">
    <div className="text-white max-w-2xl w-[90%] mx-auto bg-black/90">

      {/* アー写 */}
      <div className="relative aspect-[3/4.5]">
        <Image
          src={member.image}
          alt={member.name}
          fill
          className="object-cover"
        />
      </div>

      {/* 名前 */}
      <div className="text-center my-6">
        <h1 className="text-3xl font-bold">{member.name}</h1>
        <p className="text-white">{member.subname}</p>
      </div>

	  	<div className="flex justify-center space-x-8 mx-auto ">
				{/* INSTAGRAM */}
				<a
				href={member.instagram}
				target="_blank"
				rel="noopener noreferrer"
				className="text-4xl hover:text-pink-400 active:text-pink-400 transition-colors"
				>
				<FaInstagram />
				</a>
				
				{/* X */}
				<a
				href={member.X}
				target="_blank"
				rel="noopener noreferrer"
				className="text-4xl hover:text-blue-400 active:text-blue-400 transition-colors"
				>
				<FaXTwitter />
				</a>

				{/* Tiktok */}
				<a
				href={member.tiktok}
				target="_blank"
				rel="noopener noreferrer"
				className="text-4xl hover:text-red-400 active:text-red-400 transition-colors"
				>
				<FaTiktok />
				</a>
			</div>

      {/* プロフィール */}
      <div className="py-16 space-y-4 text-lg">

        <div className="flex">
          <span className="w-40 font-semibold">担当カラー</span>
          <span>{member.color}</span>
        </div>

				<div className="flex">
          <span className="w-40 font-semibold">年齢</span>
          <span>{member.old}</span>
        </div>

        <div className="flex">
          <span className="w-40 font-semibold">誕生日</span>
          <span>{member.birth}</span>
        </div>

				<div className="flex">
          <span className="w-40 font-semibold">身長</span>
          <span>{member.height}</span>
        </div>

				<div className="flex">
          <span className="w-40 font-semibold">体重</span>
          <span>{member.weight}</span>
        </div>

        <div className="flex">
          <span className="w-40 font-semibold">血液型</span>
          <span>{member.brood}</span>
        </div>

        <div className="flex">
          <span className="w-40 font-semibold">MBTI</span>
          <span>{member.mbti}</span>
        </div>

        <div className="flex">
          <span className="w-40 font-semibold">好きなもの・こと</span>
          <span>{member.favo}</span>
        </div>

        
        <div className="flex">
          <span className="w-40 font-semibold">苦手なもの・こと</span>
          <span>{member.nfavo}</span>
        </div>

				<div className="flex">
          <span className="w-40 font-semibold">一言</span>
          <span>{member.description}</span>
        </div>

      </div>

    </div>
	</section>
  );
}