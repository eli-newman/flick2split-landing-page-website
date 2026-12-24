import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SeoHead from '@/components/SeoHead';
import AppStoreButton from '@/components/AppStoreButton';

const steps = [
  {
    title: 'Snap the receipt',
    text: 'The items and prices are read off the photo. Fix anything it got wrong before you split.',
    image: '/images/step-scan.jpg',
    alt: 'Flick2split screen listing the items read from a receipt, with quantity and price',
  },
  {
    title: 'Tap who had what',
    text: 'Pick each person’s items. A shared appetizer or bottle can be divided between them.',
    image: '/images/step-pick.jpg',
    alt: 'Flick2split screen for choosing one guest’s items, with running totals for the others',
  },
  {
    title: 'Send the totals',
    text: 'Everyone gets a breakdown with their items, tax and tip, so nobody has to ask.',
    image: '/images/step-share.jpg',
    alt: 'Flick2split screen showing a guest’s subtotal, tax, tip and total',
  },
];

const Index = () => (
  <div className="min-h-screen bg-paper text-ink">
    <SeoHead
      title="Flick2split - Split the bill from a photo of the receipt"
      description="Take a photo of the receipt, tap who had what, and send everyone their total with tax and tip worked out. Free to download for iPhone."
      canonicalUrl="https://flick2split.com/"
      keywords={['bill splitting app', 'split bill with friends', 'receipt scanner', 'restaurant bill splitter']}
    />
    <Navbar />

    <main>
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-28 md:pt-36">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_1.15fr] md:gap-14">
          <div>
            <h1 className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              Pay for what you ordered.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/70">
              Take a photo of the receipt, tap who had what, and send everyone their total. Tax and tip are worked out for each person.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <AppStoreButton />
              <span className="text-sm text-ink/60">Rated 4.9 from 13 ratings on the App Store. Android is coming later.</span>
            </div>
          </div>
          <img
            src="/images/table.jpg"
            alt="Four friends at a dinner table going over the receipt together"
            width={1600}
            height={1208}
            fetchPriority="high"
            className="aspect-[4/3] w-full rounded-3xl object-cover brightness-110"
          />
        </div>
      </section>

      <section id="how" className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="max-w-xl font-display text-3xl font-extrabold tracking-tight md:text-5xl">
            Done before the card machine gets to the table.
          </h2>
          <ol className="mt-14 grid gap-14 md:grid-cols-3 md:gap-8">
            {steps.map((step, i) => (
              <li key={step.title} className="flex flex-col">
                <img
                  src={step.image}
                  alt={step.alt}
                  width={640}
                  height={1386}
                  loading="lazy"
                  className="mx-auto aspect-[640/1100] w-full max-w-[280px] rounded-[2rem] object-cover object-bottom"
                />
                <h3 className="mt-6 text-xl font-bold">
                  <span className="mr-2 text-brand">{i + 1}.</span>
                  {step.title}
                </h3>
                <p className="mt-2 leading-relaxed text-ink/70">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:py-28">
        <h2 className="font-display text-3xl font-extrabold tracking-tight md:text-5xl">
          Splitting evenly is how you end up buying Dave’s steak.
        </h2>
        <dl className="divide-y divide-ink/10 border-y border-ink/10">
          {[
            ['Shared plates', 'Divide one item between the people who actually ate it.'],
            ['Tip', 'Choose 15%, 20% or type your own amount.'],
            ['Trips abroad', 'Convert the bill into your own currency.'],
          ].map(([term, text]) => (
            <div key={term} className="py-5">
              <dt className="font-bold">{term}</dt>
              <dd className="mt-1 text-ink/70">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="px-5 pb-20">
        <div className="mx-auto max-w-6xl rounded-3xl bg-brand px-6 py-16 text-center text-white md:py-20">
          <h2 className="font-display text-3xl font-extrabold tracking-tight md:text-5xl">Bring it to your next dinner.</h2>
          <p className="mx-auto mt-4 max-w-md text-white/80">Free to download on the App Store.</p>
          <AppStoreButton className="mt-8" />
        </div>
      </section>
    </main>

    <Footer />
  </div>
);

export default Index;
