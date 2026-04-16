

export const Footer = () => {
  return (
    <footer className="py-2 mt-5 bg-footer text-white-50">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center text-center text-md-start">
        <small>
          &copy; 2026 | Desarrollado por
          <span className="text-white fw-bold"> Keidis Suarez </span>
        </small>
        <div className="mt-2">
          <a
            href="https://www.linkedin.com/in/keidis-stefania-suarez-ch-157a51280/"
            className="text-white-50 me-3 text-decoration-none"
            target="_blank"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/keidis15"
            className="text-white-50 text-decoration-none"
            target="_blank"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
};
