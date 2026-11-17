import Image from 'next/image'

export default function Home() {
  return (
    <section className="page">
      <p className="eyebrow"></p>
      <h1>Home</h1>
      <p className="description">
        
      </p>

      <div className="card">
        <h2>Welcome!</h2>
        <p>Welcome to the app</p>

        <Image
          src="https://res.cloudinary.com/b4tnlxer/image/upload/v1792154068/img-1.png"
          width={200}
          height={200}
          alt="Picture of BSD Daemon"
          priority
        />

        <Image
          src="https://res.cloudinary.com/b4tnlxer/image/upload/v1792154068/img-2.png"
          width={200}
          height={200}
          alt="Picture of Tux Mascot"
        />

        <Image
          src="https://res.cloudinary.com/b4tnlxer/image/upload/v1792154068/img-3.png"
          width={200}
          height={200}
          alt="Picture of GNU Project"
        />

      </div>
    </section>
  );
}