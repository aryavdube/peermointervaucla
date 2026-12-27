import type { Handout, HandoutSection, ModuleDetail } from "@/lib/types";
import styles from "./Handout.module.css";

type Props = {
  projectSlug: string;
  module: Pick<ModuleDetail, "title" | "domain" | "content" | "provenance">;
  pdfPath: string;
  onOpenPdf: () => void;
};

/**
 * The handout as a web page: larger text, works on phones and with screen
 * readers. It is given handout text only, never coach guidance or records.
 */
export function HandoutPage({
  projectSlug,
  module,
  pdfPath,
  onOpenPdf,
}: Props) {
  const { content, domain } = module;
  return (
    <div className={styles.desk}>
      <div className={`${styles.toolbar} no-print`}>
        <p>
          {module.provenance === "source"
            ? "Follows the supplied Module 4 handout."
            : "Drafted for this demo from the curriculum outline. Needs stakeholder review."}{" "}
          Anything typed here can be printed but is not saved.
        </p>
        <div className="row">
          <button
            type="button"
            className="button button-primary"
            onClick={onOpenPdf}
          >
            Open PDF
          </button>
          <a className="button" href={`${pdfPath}?download=1`} download>
            Download
          </a>
          <button
            type="button"
            className="button"
            onClick={() => window.print()}
          >
            Print
          </button>
        </div>
      </div>
      <HandoutSheets
        handout={content.handout}
        context={`${domain.name} / ${module.title}`}
        senses={content.practice.columns}
        image={
          content.media.imageId
            ? {
                src: `/projects/${projectSlug}/media/${content.media.imageId}`,
                alt: content.media.imageAlt,
              }
            : undefined
        }
      />
    </div>
  );
}

type SheetsProps = {
  handout: Handout;
  context: string;
  senses: string[];
  image?: { src: string; alt: string };
};

export function HandoutSheets({
  handout,
  context,
  senses,
  image,
}: SheetsProps) {
  return (
    <>
      <article className={styles.sheet}>
        <header className={styles.band}>
          <h2>{handout.title}</h2>
          <p>{context} / Take-home guide</p>
        </header>
        <div className={styles.body}>
          <div className={styles.panel}>
            <h3>{handout.openingHeading}</h3>
            <p>{handout.opening}</p>
          </div>
          {handout.sections.map((section, index) => (
            <Section key={index} section={section} senses={senses} />
          ))}
          {image && (
            // The file is served by an authorized route, so next/image cannot fetch it.
            // eslint-disable-next-line @next/next/no-img-element
            <img className={styles.picture} src={image.src} alt={image.alt} />
          )}
        </div>
        <SheetFooter page={1} />
      </article>
      <article className={styles.sheet}>
        <header className={styles.band}>
          <h2>{handout.planTitle}</h2>
          <p>{handout.planIntro}</p>
        </header>
        <div className={styles.body}>
          {handout.choices.length > 0 && (
            <section>
              <h3 style={{ fontSize: "1.125rem" }}>{handout.choicesHeading}</h3>
              <div className={styles.choices}>
                {handout.choices.map((choice) => (
                  <label key={choice}>
                    <input type="checkbox" />
                    {choice}
                  </label>
                ))}
              </div>
            </section>
          )}
          {handout.questions.map((question) => (
            <label key={question} className={styles.question}>
              <span>{question}</span>
              <textarea maxLength={160} />
            </label>
          ))}
          {handout.reminder && (
            <div className={`${styles.panel} ${styles.reminder}`}>
              <h3>A helpful reminder</h3>
              <p>{handout.reminder}</p>
            </div>
          )}
          <label className={`${styles.question} ${styles.oneLine}`}>
            <span>One thing I want to remember</span>
            <textarea maxLength={80} />
          </label>
        </div>
        <SheetFooter page={2} />
      </article>
    </>
  );
}

function SheetFooter({ page }: { page: number }) {
  return (
    <footer className={styles.foot}>
      <strong>Proposed curriculum. For stakeholder review.</strong>
      <span>Veteran handout, page {page} of 2</span>
    </footer>
  );
}

function Section({
  section,
  senses,
}: {
  section: HandoutSection;
  senses: string[];
}) {
  const isSenses = section.layout === "senses";
  return (
    <section>
      {section.label && <span className={styles.label}>{section.label}</span>}
      <h3>{section.heading}</h3>
      {isSenses && (
        <div className={styles.senses}>
          {senses.slice(0, 3).map((sense, index) => (
            <div key={sense}>
              <b>{3 - index}</b>
              <strong>{sense}</strong>
              <span>{section.steps[index]}</span>
            </div>
          ))}
        </div>
      )}
      {section.text && <p>{section.text}</p>}
      {!isSenses && section.steps.length > 0 && <Steps section={section} />}
      {section.tip && <p className={styles.tip}>{section.tip}</p>}
    </section>
  );
}

function Steps({ section }: { section: HandoutSection }) {
  const items = section.steps.map((step) => <li key={step}>{step}</li>);
  if (section.layout === "blanks") {
    return <ul className={styles.blanks}>{items}</ul>;
  }
  return section.layout === "steps" ? (
    <ol className={styles.steps}>{items}</ol>
  ) : (
    <ul className={styles.steps}>{items}</ul>
  );
}
