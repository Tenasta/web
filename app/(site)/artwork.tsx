import Image from "next/image";

export function Pitch() {
  return (
    <>
      <h1>I design and build software products</h1>
      <p>
        I can take a product from prototype to launch or join your team to
        improve one that’s already live. I design the architecture and write the
        code.
      </p>
      <p>
        I integrate AI throughout product development, from validating ideas to
        building and running software. Commercial judgement guides where to
        invest and what to build next.
      </p>
    </>
  );
}

export function Identity() {
  return (
    <div className="identity">
      <Image src="/images/avatar.jpg" width={56} height={56} alt="" preload />
      <div>
        <strong>Nick Martin-Kruck</strong>AI systems architect and agentic
        engineer
      </div>
    </div>
  );
}
