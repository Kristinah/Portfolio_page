function goTo(e, id) {
  e.preventDefault();
  const scroll = () =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const onHome = window.location.hash === "" || window.location.hash === "#/";
  if (onHome) {
    scroll();
  } else {
    window.location.hash = "#/";
    setTimeout(scroll, 150); // vänta tills startsidan har ritats
  }
}

export default function Navbar() {
  return (
    <header className="bg-background md:sticky top-0 z-10 backdrop-filter backdrop-blur-lg bg-opacity-70">
      <div className="container mx-auto flex flex-wrap p-3 md:p-5 flex-col md:flex-row items-center ">
        <a
  href="#/" onClick={(e) => goTo(e, "about")}
  className="title-font font-medium text-primary mb-4 md:mb-0 ml-3 text-xl hover:text-primary"
>
  Kristina Högberg
</a>
        <nav className="md:mr-auto md:ml-4 md:py-1 md:pl-4 md:border-l md:border-secondary	flex flex-wrap items-center text-base justify-center">
          <a href="#/" onClick={(e) => goTo(e, "projects")} className="mr-5 hover:text-primary">
            Past Work
          </a>
          <a href="#/" onClick={(e) => goTo(e, "skills")} className="mr-5 hover:text-primary">
            Skills
          </a>
        </nav>
        <a
          href="#/" onClick={(e) => goTo(e, "contact")}
          className="inline-flex items-center border-0 py-1 px-3 focus:outline-none hover:text-primary text-base mt-4 md:mt-0">
        Contact me
        </a>
      </div>
    </header>
  );
}
