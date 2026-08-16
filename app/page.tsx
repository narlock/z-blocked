import Link from 'next/link'
import { FaDiscord, FaYoutube, FaTwitch } from 'react-icons/fa'
import { SiFaceit } from 'react-icons/si'

export default function Home() {
  return (
    <main className="overflow-hidden">

      {/* ========================================================= */}
      {/* HERO                                                      */}
      {/* ========================================================= */}

      <section className="relative border-b border-zinc-800">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-red-600/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-red-900/10 blur-3xl" />
        </div>

        <div className="relative mx-auto flex min-h-[650px] max-w-7xl items-center px-6 py-24 lg:px-8">
          <div className="max-w-4xl">

            {/* Small label */}
            <div className="mb-6 flex items-center gap-3">
              <div className="h-px w-10 bg-red-600" />

              <span className="text-sm font-bold uppercase tracking-[0.3em] text-red-500">
                Counter-Strike
              </span>
            </div>

            {/* Main title */}
            <h1 className="text-7xl font-black italic leading-[0.85] tracking-tighter sm:text-8xl lg:text-[10rem]">
              Z-Blocked!
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-zinc-400 sm:text-xl">
              Competitive Counter-Strike team focused on improving,
              competing, and winning.
            </p>

            {/* CTA buttons */}
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/team"
                className="group flex items-center gap-3 bg-red-600 px-7 py-3.5 font-bold uppercase tracking-wider transition-all hover:bg-red-500"
              >
                Meet the Team

                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <Link
                href="/matches"
                className="border border-zinc-700 bg-zinc-900 px-7 py-3.5 font-bold uppercase tracking-wider transition-all hover:border-zinc-500 hover:bg-zinc-800"
              >
                View Matches
              </Link>
            </div>

            {/* Socials */}
            <div className="mt-12 flex items-center gap-5 text-zinc-500">
              <span className="text-xs font-bold uppercase tracking-widest">
                Follow
              </span>

              <div className="h-px w-8 bg-zinc-800" />

              <a
                href="#"
                className="transition-colors hover:text-white"
                aria-label="Discord"
              >
                <FaDiscord size={20} />
              </a>

              <a
                href="#"
                className="transition-colors hover:text-white"
                aria-label="YouTube"
              >
                <FaYoutube size={20} />
              </a>

              <a
                href="#"
                className="transition-colors hover:text-white"
                aria-label="Twitch"
              >
                <FaTwitch size={20} />
              </a>
            </div>
          </div>
        </div>
      </section>


      {/* ========================================================= */}
      {/* TEAM SNAPSHOT                                             */}
      {/* ========================================================= */}

      <section className="border-b border-zinc-800 bg-zinc-950">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">

          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-2 text-sm font-bold uppercase tracking-[0.25em] text-red-500">
                The Roster
              </p>

              <h2 className="text-4xl font-black uppercase italic tracking-tight sm:text-5xl">
                Our Team
              </h2>
            </div>

            <Link
              href="/team"
              className="text-sm font-bold uppercase tracking-wider text-zinc-400 transition-colors hover:text-white"
            >
              View Full Roster →
            </Link>
          </div>

          <div className="grid gap-px overflow-hidden border border-zinc-800 bg-zinc-800 sm:grid-cols-2 lg:grid-cols-5">

            {[
              'Player 1',
              'Player 2',
              'Player 3',
              'Player 4',
              'Player 5',
            ].map((player, index) => (
              <div
                key={player}
                className="group relative bg-zinc-950 p-6 transition-colors hover:bg-zinc-900"
              >
                <div className="mb-12 text-5xl font-black italic text-zinc-800 transition-colors group-hover:text-red-950">
                  0{index + 1}
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-red-500">
                    Player
                  </p>

                  <h3 className="mt-1 text-xl font-black uppercase">
                    {player}
                  </h3>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>


      {/* ========================================================= */}
      {/* MATCH SECTION                                             */}
      {/* ========================================================= */}

      <section className="border-b border-zinc-800">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">

          <div className="mb-10">
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.25em] text-red-500">
              Competition
            </p>

            <h2 className="text-4xl font-black uppercase italic tracking-tight sm:text-5xl">
              Latest Match
            </h2>
          </div>

          <div className="border border-zinc-800 bg-zinc-950">

            {/* Match header */}
            <div className="flex flex-col gap-3 border-b border-zinc-800 px-6 py-4 text-sm md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-red-600" />

                <span className="font-bold uppercase tracking-wider text-zinc-300">
                  FACEIT
                </span>
              </div>

              <span className="text-zinc-500">
                Recent Match
              </span>
            </div>

            {/* Match */}
            <div className="grid items-center gap-8 px-6 py-10 md:grid-cols-[1fr_auto_1fr]">

              <div className="text-center md:text-right">
                <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                  Team
                </p>

                <h3 className="mt-2 text-3xl font-black uppercase italic">
                  Z-BLOCKED
                </h3>
              </div>

              <div className="text-center">
                <div className="text-sm font-bold uppercase tracking-widest text-zinc-600">
                  VS
                </div>

                <div className="my-2 text-4xl font-black text-red-600">
                  —
                </div>

                <div className="text-xs uppercase tracking-widest text-zinc-600">
                  Counter-Strike 2
                </div>
              </div>

              <div className="text-center md:text-left">
                <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                  Opponent
                </p>

                <h3 className="mt-2 text-3xl font-black uppercase italic">
                  TBD
                </h3>
              </div>

            </div>

            <div className="border-t border-zinc-800 px-6 py-4">
              <Link
                href="/matches"
                className="text-sm font-bold uppercase tracking-wider text-red-500 transition-colors hover:text-red-400"
              >
                View Match History →
              </Link>
            </div>

          </div>
        </div>
      </section>


      {/* ========================================================= */}
      {/* LEAGUES                                                   */}
      {/* ========================================================= */}

      <section className="bg-zinc-950">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">

          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

            <div>
              <p className="mb-2 text-sm font-bold uppercase tracking-[0.25em] text-red-500">
                Competition
              </p>

              <h2 className="text-4xl font-black uppercase italic tracking-tight sm:text-5xl">
                Competing to Win
              </h2>

              <p className="mt-6 max-w-xl leading-relaxed text-zinc-400">
                Follow Z-Blocked through our competitive matches,
                leagues, and tournaments. All of our competitive
                information in one place.
              </p>

              <Link
                href="/leagues"
                className="mt-8 inline-block border border-zinc-700 px-6 py-3 text-sm font-bold uppercase tracking-wider transition-all hover:border-red-600 hover:bg-red-600"
              >
                View Leagues
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-px border border-zinc-800 bg-zinc-800">

              <div className="bg-black p-8">
                <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                  Matches
                </p>

                <p className="mt-3 text-4xl font-black">
                  —
                </p>
              </div>

              <div className="bg-black p-8">
                <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                  Wins
                </p>

                <p className="mt-3 text-4xl font-black text-red-600">
                  —
                </p>
              </div>

              <div className="bg-black p-8">
                <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                  Win Rate
                </p>

                <p className="mt-3 text-4xl font-black">
                  —
                </p>
              </div>

              <div className="bg-black p-8">
                <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                  Leagues
                </p>

                <p className="mt-3 text-4xl font-black">
                  —
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>


      {/* ========================================================= */}
      {/* CTA                                                       */}
      {/* ========================================================= */}

      <section className="border-t border-zinc-800 bg-red-600">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">

          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">

            <div>
              <h2 className="text-4xl font-black uppercase italic tracking-tight text-white sm:text-5xl">
                Z-BLOCKED
              </h2>

              <p className="mt-2 font-medium text-red-100">
                Follow the team.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="#"
                className="flex items-center gap-2 bg-black px-5 py-3 text-sm font-bold uppercase tracking-wider transition-colors hover:bg-zinc-900"
              >
                <SiFaceit />
                FACEIT
              </a>

              <a
                href="#"
                className="flex items-center gap-2 bg-black px-5 py-3 text-sm font-bold uppercase tracking-wider transition-colors hover:bg-zinc-900"
              >
                <FaDiscord />
                Discord
              </a>
            </div>

          </div>
        </div>
      </section>

    </main>
  )
}