import { Fragment } from "react";
import Accordion from "@/app/components/Accordion";
import Button from "../components/Button";
import ShareButton from "../components/ShareButton";
import { venueAreas } from "./venues";

export default async function Page({ searchParams }) {
  const {open} = await searchParams;

  return (
    <section className="bg-img no-bg min-h-screen text-white">
      <div className="max-w-2xl mx-auto bg-[#000000dd] px-5 py-15 space-y-12">

        <div id="ticket" className="pt-10 text-center space-y-6">
          <h2 className="text-4xl font-bold">会場一覧</h2>
          <h2 className="text-xl font-bold">↓ 次の予定はこちら ↓</h2>

          <div className="pt-">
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

        {/* ② アコーディオンセクション */}
        <div className="space-y-4">
          {venueAreas.map(({ area, venues }) => (
            // div で囲まず、見出しと会場を同じ階層に並べて余白（space-y-4）を揃える
            <Fragment key={area}>
              <h2 className="font-bold">{area}</h2>

              {venues.map((venue) => (
                <Venue
                  key={venue.id}
                  {...venue}
                  isOpen={open === venue.id}
                />
              ))}
            </Fragment>
          ))}
        </div>

      </div>
    </section>
  );
}

function Venue({ id, title, access, embedUrl, mapUrl, isOpen }) {
  return (
    <Accordion id={id} title={title} isOpen={isOpen}>
      <div className="flex items-center justify-between mb-2">
        <p>{access}</p>
        <ShareButton id={id} />
      </div>

      <div className="w-full aspect-video">
        <iframe
          src={embedUrl}
          className="w-full h-full rounded-lg"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
        ></iframe>

        <div className="flex justify-center pt-5">
          <Button href={mapUrl}>地図アプリで見る</Button>
        </div>
      </div>
    </Accordion>
  );
}
