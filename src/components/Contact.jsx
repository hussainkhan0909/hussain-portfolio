export default function Contact() {
  return (
    <section id="contact"
      className="mx-auto flex min-h-[80vh] max-w-xl flex-col items-center justify-center py-24 text-center">
      <p className="font-mono text-base text-pop">05. What’s Next?</p>

      <h2 className="mt-4 pb-1 text-4xl font-extrabold tracking-tight sm:text-6xl">
        Get In Touch
      </h2>

      <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
        I’m open to freelance projects and new opportunities. Whether you have a question
        or just want to say hi, I’ll try my best to get back to you!
      </p>

      <a href="mailto:hk83300730@gmail.com" className="btn mt-14 font-mono text-sm">
        Say Hello
      </a>
    </section>
  );
}