import Image from "next/image";

export default function Page() {
  return (
    <div className="min-h-screen p-8 text-white">
      <h1 className="mb-6 text-center text-4xl font-bold">About Confinement</h1>
      <section className="mb-4">
        <h2 className="text-3xl font-semibold">Controls</h2>
        <p className="mt-2 text-xl">
          The game will be controlled using voice commands. You will be able to
          interact with your environment and solve puzzles.
        </p>
      </section>
      <section className="mb-4">
        <h2 className="text-3xl font-semibold">Story</h2>
        <p className="mt-2 text-xl">
          You are a wrongfully imprisoned tech specialist, and your only chance
          at freedom comes when a prison riot creates chaos. Teaming up with
          your cellmate, Alex—a resourceful and quick-witted hacker—you must
          navigate the facility, solve puzzles, and make split-second decisions
          to escape. However, the choices you make determine whether you
          succeed, fail, or face unforeseen consequences.
        </p>
      </section>
      <section className="mb-4">
        <h2 className="text-3xl font-semibold">Future of the Game</h2>
        <p className="mt-2 text-xl">
          We are planning to expand Confinement with new levels, more complex
          puzzles, and additional character backstories. Stay tuned for
          community-driven content!
        </p>
      </section>
      <section className="mb-4 flex justify-center">
        <Image
          src="https://www.aclu-in.org/sites/default/files/styles/featured_image_580x386/public/field_image/dark_jail_cell.jpeg?itok=RlrVd2fQ"
          alt="Jail Cell Image"
          width={600}
          height={400}
        />
      </section>
    </div>
  );
}
