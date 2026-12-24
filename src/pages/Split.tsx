import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import { fetchPublicSplit, type SplitGuest } from "@/lib/publicSplit";

const APP_STORE_URL = "https://apps.apple.com/us/app/flick2split/id6743105325";

function formatter(currency: string) {
  try {
    const format = new Intl.NumberFormat("en-US", { style: "currency", currency });
    return (amount: number) => format.format(amount || 0);
  } catch {
    return (amount: number) => `${currency} ${(amount || 0).toFixed(2)}`;
  }
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`flex justify-between gap-4 py-1 text-[15px] ${strong ? "font-semibold text-slate-900" : "text-slate-500"}`}>
      <span className="min-w-0 break-words">{label}</span>
      <span className="shrink-0 tabular-nums">{value}</span>
    </div>
  );
}

function GuestCard({ guest, currency }: { guest: SplitGuest; currency: string }) {
  const money = formatter(currency);
  const venmo = `https://venmo.com/?txn=pay&amount=${(guest.total || 0).toFixed(2)}&note=Bill%20split`;

  return (
    <section className="rounded-2xl bg-white p-5 shadow-lg">
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <h2 className="min-w-0 break-words text-xl font-bold text-slate-900">{guest.name}</h2>
        <span className="shrink-0 text-xl font-bold tabular-nums text-[#3442C6]">{money(guest.total)}</span>
      </div>
      {(guest.items ?? []).map((item, index) => (
        <Row key={index} label={item.name} value={money(item.price)} />
      ))}
      <div className="mt-2 border-t border-slate-100 pt-2">
        <Row label="Subtotal" value={money(guest.subtotal)} strong />
        <Row label="Tax" value={money(guest.tax)} />
        <Row label="Tip" value={money(guest.tip)} />
      </div>
      {currency === "USD" && (
        <a href={venmo} className="mt-4 flex h-12 items-center justify-center rounded-full bg-[#008CFF] font-semibold text-white">
          Pay with Venmo
        </a>
      )}
    </section>
  );
}

const Split = () => {
  const { id = "" } = useParams();
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["publicSplit", id],
    queryFn: () => fetchPublicSplit(id),
    retry: 1,
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#3442C6] to-[#7451FB] px-4 py-6">
      <Helmet>
        <title>Your split | FLICK2SPLIT</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <main className="mx-auto flex max-w-md flex-col gap-4">
        <Link to="/" className="text-center text-2xl font-black tracking-wide text-white">
          FLICK<span className="text-flick-yellow">2</span>SPLIT
        </Link>

        {isPending && <p className="py-16 text-center text-white/80">Loading your split...</p>}

        {isError && (
          <div className="py-16 text-center text-white">
            <p className="mb-4">Could not load this split. Check your connection.</p>
            <button onClick={() => refetch()} className="rounded-full bg-white px-6 py-3 font-semibold text-[#3442C6]">
              Try again
            </button>
          </div>
        )}

        {data === null && <p className="py-16 text-center text-white">This split link does not exist.</p>}

        {data && (
          <>
            <h1 className="break-words text-center text-3xl font-extrabold text-white">{data.restaurant}</h1>
            {data.guests.map((guest, index) => (
              <GuestCard key={index} guest={guest} currency={data.currency} />
            ))}
          </>
        )}

        <a href={APP_STORE_URL} className="mt-2 flex h-12 items-center justify-center rounded-full border-2 border-white/60 font-semibold text-white">
          Get Flick2Split
        </a>
      </main>
    </div>
  );
};

export default Split;
