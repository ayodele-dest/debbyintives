import { useRef, useState, type FormEvent } from 'react';
import type { Guest } from '../data/mockData';
import { celebrationItems, packageItems, traditionalGallery, transitionImage } from '../data/mockData';
import { useInvitationMotion } from '../hooks/useInvitationMotion';

interface InvitationProps {
  readonly guest: Guest;
  readonly onClose: () => void;
}

export function Invitation({ guest, onClose }: InvitationProps) {
  const root = useRef<HTMLElement>(null);
  const [response, setResponse] = useState<'yes' | 'later' | null>(null);
  useInvitationMotion(root, true);

  function submitRsvp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const answer = data.get('answer') as 'yes' | 'later';
    if (!answer) return;
    const note = String(data.get('message') ?? '').trim();
    const answerText = answer === 'yes' ? "Yes, I'd love to be your Asoebi lady!" : 'I need a little more time to decide.';
    const subject = `Asoebi RSVP from ${guest.name}`;
    const body = [
      `Guest: ${guest.name}`,
      `Invitation code: ${guest.code}`,
      `Response: ${answerText}`,
      '',
      `Message: ${note || 'No additional message.'}`,
    ].join('\n');

    localStorage.setItem(`asoebi-rsvp-${guest.code}`, answer);
    setResponse(answer);
    window.location.href = `mailto:Seyigeorge001@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <main ref={root} className="invitation">
      <nav className="nav" aria-label="Invitation navigation">
        <span className="wordmark">D · The Bride-to-be</span>
        <button className="text-button" onClick={onClose}>Change guest</button>
      </nav>

      <header className="hero section-grid">
        <div className="hero-copy">
          <p className="personalization" data-reveal>For {guest.name}, with love</p>
          <h1 data-reveal>Will you be one of my <em>Asoebi Ladies?</em></h1>
          <p className="lead" data-reveal>Guess who’s getting married? Yes, me. And while I’m dreaming up every beautiful detail, there’s one thing I know I want: my favourite girls celebrating with me.</p>
          <a className="button" href="#rsvp" data-reveal>Answer the question</a>
        </div>
        <div className="portrait-card" data-reveal>
          <img className="guest-portrait" src={guest.photo} alt={`${guest.name}, invited to be an Asoebi lady`} />
          <p>{guest.note}</p>
        </div>
      </header>

      <section className="love-note section-grid paper-section">
        <div><h2 data-reveal>It wouldn’t be quite the same without you.</h2></div>
        <div data-reveal><p>I would love to have you as one of my Asoebi Ladies as I celebrate this beautiful new chapter. Beyond the outfits, pictures and all the lovely aesthetics, what matters most is having the people I love around me.</p><p>I can’t wait to laugh, dance, take beautiful pictures and create memories with you.</p><p className="signature">With love,<br />The Bride-to-be</p></div>
      </section>

      <section className="couple-section section-grid">
        <figure data-reveal>
          <img src="/bride/WhatsApp Image 2026-12-15 at 9.04.04 AM.jpeg" alt="The bride-to-be with her partner" />
        </figure>
        <div data-reveal>
          <h2>A new chapter, surrounded by our favourite people.</h2>
          <p>Having you there would make this celebration even more meaningful. Thank you for being part of the love, laughter and memories that brought us here.</p>
        </div>
      </section>

      <section className="details-section">
        <div className="section-heading" data-reveal><h2>One day. Two beautiful ceremonies. All the love in Lagos.</h2><p>The venue, address and other important logistics will be shared in due time.</p></div>
        <div className="timeline">
          {celebrationItems.map((item) => <article key={item.number} data-reveal><span>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}
        </div>
      </section>

      <section className="look-section">
        <div className="section-heading" data-reveal><h2>Sky blue, beautiful lace and matching Sego gele.</h2><p>Think elegance, class and a gorgeous traditional aesthetic.</p></div>
        <div className="gallery traditional-gallery">
          {traditionalGallery.map((image) => <figure key={image.src} data-reveal><img src={image.src} alt={image.alt} /><figcaption>{image.text}</figcaption></figure>)}
        </div>
      </section>

      <section className="transition-section section-grid">
        <figure data-reveal><img src={transitionImage.src} alt={transitionImage.alt} /></figure>
        <div data-reveal><h2>A soft, joyful start to the day.</h2><p>Before the ceremonies, we will share the sweetest getting-ready moments in our robes—laughing, taking pictures and easing into the celebration together.</p></div>
      </section>

      <section className="package-section section-grid">
        <div data-reveal><h2>Everything for a beautifully coordinated day.</h2><p className="price">Estimated ₦80,000–₦100,000</p><p>The final amount will be confirmed once the fabric and package details are settled.</p></div>
        <ol className="package-list">
          {packageItems.map((item, index) => <li key={item} data-reveal><span>0{index + 1}</span>{item}</li>)}
        </ol>
      </section>

      <section id="rsvp" className="rsvp-section">
        <div className="flourish" aria-hidden="true">❧</div>
        {!response ? <form onSubmit={submitRsvp} data-reveal>
          <h2>Will you be my Asoebi lady?</h2>
          <fieldset><legend>Choose your response</legend><label><input type="radio" name="answer" value="yes" required /> Yes, I’d love to</label><label><input type="radio" name="answer" value="later" /> I need a little time</label></fieldset>
          <label htmlFor="message">Leave a note for the bride <span>(optional)</span></label>
          <textarea id="message" name="message" rows={4} placeholder="Write something sweet…" />
          <button type="submit">Open email to send</button>
          <small>Your email app will open with your response ready. Please press Send there to finish.</small>
        </form> : <div className="response-card" aria-live="polite"><h2>Your email is ready, {guest.name}.</h2><p>{response === 'yes' ? 'Press Send in your email app, then we can start looking forward to all the laughter, dancing and beautiful memories.' : 'Press Send in your email app to let the bride know you need a little more time.'}</p></div>}
      </section>
      <footer><span>Made with love for the girls who make every chapter brighter.</span><span>Lagos, Nigeria</span></footer>
    </main>
  );
}
