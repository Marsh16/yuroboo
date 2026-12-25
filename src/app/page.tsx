import Image from "next/image";

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="welcome">
          <h1>WELCOME</h1>
          <p>
            Handmade with love, just for your little companions. Find charming crochet accessories designed to fit
            Labubu, Smiski, and Hirono perfectly.
          </p>
        </div>
        <Image src="/images/banner.jpg" width={500} height={500} alt="Crochet outfits on Labubu and Hirono toys" />
      </section>

      <section className="feature">
        <Image
          src="/images/projects/products/Crochet Labubu Alien Costume.jpeg"
          width={500}
          height={500}
          alt="Labubu in a crochet alien costume"
        />
        <div>
          <h2>Dress Up Your Crew</h2>
          <p>
            Is your Labubu feeling a little bare? From cozy beanies to playful capes, each piece is handcrafted with
            high-quality yarn for a perfect fit.
          </p>
        </div>
      </section>

      <section className="feature reverse">
        <Image src="/images/projects/products/Labubu Cape.jpeg" width={500} height={500} alt="Labubu in a pink crochet cape" />
        <div>
          <h2>Unleash Your Creativity</h2>
          <p>
            Have a specific color or design in mind? We make custom crochet pieces for your Labubu, Smiski, or Hirono,
            and we&apos;ll work with you every step of the way.
          </p>
        </div>
      </section>
    </div>
  );
}
