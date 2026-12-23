import { BrandImage } from "../shared/shared";
import useDynamicData from "../../hooks/useDynamicData";
import Search from "./Search";
import { useState, useEffect, useRef, useCallback } from "react";

import { Link, NavLink, useLocation } from "react-router-dom";

import { TextAlignEnd, ChevronDown, ArrowUpRight } from "lucide-react";

import ThemeToggle from "../themetoggle/themetoggle";
import MobileMenu from "../mobilemenu/mobilemenu";

import useTheme from "../../hooks/useTheme";
import getIcon from "../../utils/iconMapper";

import "./navbar.css";

export default function Navbar() {
  const { company, navigation } = useDynamicData();

  const { theme } = useTheme();
  const location = useLocation();

  const headerRef = useRef(null);

  const [scrolled, setScrolled] = useState(() => window.scrollY > 30);

  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const logo =
    theme === "dark" || (!scrolled && location.pathname === "/")
      ? company.logo.dark || company.logo.light
      : company.logo.light;

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
  }, []);

  function closeNavigation() {
    setOpenDropdown(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 30);
    }

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (headerRef.current && !event.target.closest(".tb-dropdown-wrapper")) {
        setOpenDropdown(null);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape" && openDropdown) {
        document.getElementById(`nav-trigger-${openDropdown}`)?.focus();

        setOpenDropdown(null);
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);

      document.removeEventListener("keydown", handleEscape);
    };
  }, [openDropdown]);

  function isParentActive(path) {
    return (
      location.pathname === path || location.pathname.startsWith(`${path}/`)
    );
  }

  return (
    <header
      ref={headerRef}
      className={`tb-header ${
        !scrolled && location.pathname === "/" ? "over" : "solid"
      }`}
    >
      <div className="tb-navbar">
        <div className="container tb-navbar-inner">
          {/* Brand */}

          <Link
            to="/"
            className="tb-navbar-brand"
            onClick={closeNavigation}
            aria-label={`${company.name} homepage`}
          >
            {logo ? (
              <BrandImage
                src={logo}
                alt={company.logo.alt}
                className="tb-navbar-logo-image"
              />
            ) : (
              <span className="tb-navbar-brand-name">
                <BrandImage width="42" height="40" src={company.mark} alt="" />
                {company.name}
              </span>
            )}
          </Link>

          {/* Desktop Navigation */}

          <nav className="tb-desktop-nav" aria-label="Main navigation">
            <ul className="tb-nav-list">
              {navigation.links.map((item) => {
                const hasChildren = item.children?.length > 0;

                const isOpen = openDropdown === item.id;

                return (
                  <li key={item.id} className="tb-nav-item">
                    {hasChildren ? (
                      <div
                        className="tb-dropdown-wrapper"
                        onBlur={(event) => {
                          if (
                            !event.currentTarget.contains(event.relatedTarget)
                          ) {
                            setOpenDropdown(null);
                          }
                        }}
                      >
                        <button
                          type="button"
                          id={`nav-trigger-${item.id}`}
                          className={`tb-nav-link tb-nav-trigger ${
                            isParentActive(item.path) ||
                            item.children.some((x) => isParentActive(x.path))
                              ? "is-active"
                              : ""
                          } ${isOpen ? "is-open" : ""}`}
                          onClick={() =>
                            setOpenDropdown(isOpen ? null : item.id)
                          }
                          aria-expanded={isOpen}
                          aria-controls={`nav-dropdown-${item.id}`}
                        >
                          {item.label}

                          <ChevronDown size={14} strokeWidth={1.8} />
                        </button>

                        <div
                          id={`nav-dropdown-${item.id}`}
                          className={`tb-nav-dropdown ${
                            isOpen ? "is-visible" : ""
                          }`}
                          inert={!isOpen}
                        >
                          <span className="tb-dropdown-label">
                            {item.label}
                          </span>

                          {item.children.map((child) => {
                            const Icon = getIcon(child.icon);

                            return (
                              <NavLink
                                key={child.id}
                                to={child.path}
                                onClick={closeNavigation}
                                className={({ isActive }) =>
                                  `tb-dropdown-link ${
                                    isActive ? "is-active" : ""
                                  }`
                                }
                              >
                                <Icon size={19} strokeWidth={1.7} />

                                <span>{child.label}</span>

                                <ArrowUpRight
                                  size={15}
                                  className="tb-dropdown-arrow"
                                />
                              </NavLink>
                            );
                          })}

                          <Link
                            to={item.path}
                            className="tb-dropdown-all"
                            onClick={closeNavigation}
                          >
                            {navigation.explore} {item.label}
                            <ArrowUpRight size={15} />
                          </Link>
                        </div>
                      </div>
                    ) : (
                      <NavLink
                        to={item.path}
                        end={item.path === "/"}
                        onClick={closeNavigation}
                        className={({ isActive }) =>
                          `tb-nav-link ${isActive ? "is-active" : ""}`
                        }
                      >
                        {item.label}
                      </NavLink>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Actions */}

          <div className="tb-navbar-actions">
            <Search />
            <ThemeToggle />
            {navigation.cta && (
              <Link className="btn tb-start" to={navigation.cta.path}>
                {navigation.cta.label}
                <ArrowUpRight />
              </Link>
            )}

            <button
              type="button"
              className="tb-navbar-menu-button"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-haspopup="dialog"
              onClick={() => {
                setOpenDropdown(null);
                setMobileOpen(true);
              }}
            >
              <TextAlignEnd size={25} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <MobileMenu
        key={location.pathname}
        isOpen={mobileOpen}
        onClose={closeMobile}
      />
    </header>
  );
}
