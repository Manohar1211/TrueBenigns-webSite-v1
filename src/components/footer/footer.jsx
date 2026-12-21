import images from "../../data/images";
import { Link } from "react-router-dom";
import { Social } from "../shared/shared";
import { Form } from "../forms/forms";
import company from "../../data/company.json";
import navigation from "../../data/navigation.json";
import services from "../../data/services.json";
import footer from "../../data/footer.json";
import "./footer.css";
export function ContactInfo() {
  return (
    <div className="tb-contact">
      <p>
        <a href={"mailto:" + company.contact.email}>{company.contact.email}</a>
      </p>
      <p>
        <a href={"tel:" + company.contact.phone.replaceAll(" ", "")}>
          {company.contact.phone}
        </a>
      </p>
      <address>{company.contact.address}</address>
      <Social />
    </div>
  );
}
export default function Footer() {
  return (
    <footer
      className="tb-footer"
      style={{ "--wave": "url(" + images.wave.src + ")" }}
    >
      <div className="container section tb-flow">
        <div className="tb-columns">
          <div className="tb-flow">
            <Link className="tb-navbar-brand-name" to="/">
              <img width="36" src={company.mark} alt="" />
              {company.name}
            </Link>
            <p>{footer.summary}</p>
            <h3>{footer.newsletter}</h3>
            <Form mode="newsletter" />
            {Object.entries(company.stores).map(
              ([label, url]) =>
                url && (
                  <a key={label} href={url}>
                    {label}
                  </a>
                ),
            )}
          </div>
          <nav aria-label="Footer">
            <h3>{footer.explore}</h3>
            {navigation.links.map((x) => (
              <Link to={x.path} key={x.id}>
                {x.label}
              </Link>
            ))}
            <Link to="/careers">Careers</Link>
            <Link to="/contact">Contact Us</Link>
          </nav>
          <nav aria-label="Services">
            <h3>{services.title}</h3>
            {services.items
              .filter((x) => x.footer)
              .map((x) => (
                <Link key={x.id} to={"/services/" + x.slug}>
                  {x.title}
                </Link>
              ))}
          </nav>
          <div>
            <h3>{company.legalName}</h3>
            <ContactInfo />
          </div>
        </div>
        <div className="tb-row tb-between">
          <small>
            © {new Date().getFullYear()} {company.name}
          </small>
          {footer.legal.map((x) => (
            <Link key={x.path} to={x.path}>
              {x.label}
            </Link>
          ))}
          <a href="#main-content">{footer.back} ↑</a>
        </div>
      </div>
    </footer>
  );
}
