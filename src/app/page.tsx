import Image from "next/image";

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="welcome">
          <h1>WELCOME</h1>
          <p>
            Handmade with love, just for your little companions. Welcome to our shop filled with charming crochet
            accessories designed to fit Labubu, Smiski, and Hirono perfectly. Each piece is crafted with care and
            attention to detail. Our collection includes a variety of styles and colors, ensuring that you will find
            the perfect accessory to match your toy&apos;s personality.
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
            Is your Labubu feeling a little bare? Does your Smiski need a touch of flair? Or maybe your Hirono is
            craving a pop of color? Look no further! Our extensive collection of crochet accessories offers endless
            possibilities for dressing up your favorite vinyl toys. Explore a rainbow of colors, textures, and designs,
            from cozy beanies and stylish scarves to elegant dresses and playful capes. Each piece is lovingly
            handcrafted with high-quality yarn and designed for a perfect fit.
          </p>
        </div>
      </section>

      <section className="feature reverse">
        <Image src="/images/projects/products/Labubu Cape.jpeg" width={500} height={500} alt="Labubu in a pink crochet cape" />
        <div>
          <h2>Unleash Your Creativity</h2>
          <p>
            Have a specific color in mind? Dreaming of a unique design? We love bringing your crochet accessory ideas to
            life! Our custom crochet service allows you to create the perfect pieces for your Labubu, Smiski, or Hirono.
            Whether you want to match your own style, create a themed outfit, or simply add a personal touch, we&apos;ll
            work with you every step of the way.
          </p>
        </div>
      </section>
    </div>
  );
}
