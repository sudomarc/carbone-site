import { frequentlyAskedQuestions } from "@/content/seo";

export function FAQ() {
  return (
    <section id="faq" className="faq-section section-pad" aria-labelledby="faq-title">
      <div className="container">
        <div className="section-heading section-heading--title-only">
          <div>
            <h2 id="faq-title" className="section-title">Questions pratiques.</h2>
          </div>
        </div>
        <div className="faq-list">
          {frequentlyAskedQuestions.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>
                <h3>{item.question}</h3>
                <span className="faq-toggle" aria-hidden="true">+</span>
              </summary>
              <div className="faq-answer"><p>{item.answer}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
