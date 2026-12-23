import { BrandImage } from "../shared/shared";
import useDynamicData from "../../hooks/useDynamicData";
import { useEffect, useRef, useState } from "react";

import { Link, NavLink } from "react-router-dom";

import {
  X,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  HousePlug,
  Landmark,
  Blocks,
  Tags,
  UsersRound,
  CalendarCheck,
  MessagesSquare,
  Route,
} from "lucide-react";

import getIcon from "../../utils/iconMapper";
import ThemeToggle from "../themetoggle/themetoggle";

import "./mobilemenu.css";

const navigationIcons = {
  home: HousePlug,
  about: Landmark,
  services: Blocks,
  pricing: Tags,
  team: UsersRound,
  events: CalendarCheck,
  faqs: MessagesSquare,
  "our-story": Route,
};

export default function MobileMenu({ isOpen, onClose }) {
  const { company, navigation } = useDynamicData();

  const dialogRef = useRef(null);

  const [expandedMenu, setExpandedMenu] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const media = window.matchMedia("(min-width: 1200px)");

    function handleResize(event) {
      if (event.matches) {
        setExpandedMenu(null);
        onClose();
      }
    }

    if (media.matches) {
      handleResize(media);
    }

    media.addEventListener("change", handleResize);

    return () => {
      media.removeEventListener("change", handleResize);
    };
  }, [isOpen, onClose]);

  function handleClose() {
    setExpandedMenu(null);
    onClose();
  }

  function toggleSubmenu(id) {
    setExpandedMenu((previous) => (previous === id ? null : id));
  }

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) {
      handleClose();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="tb-mobile-dialog"
      aria-labelledby="tb-mobile-title"
      onClick={handleBackdropClick}
      onCancel={(event) => {
        event.preventDefault();
        handleClose();
      }}
    >
      <div className="tb-mobile-panel">
        {/* Brand and Controls */}

        <header className="tb-mobile-header">
          <Link
            to="/"
            className="tb-mobile-brand"
            onClick={handleClose}
            aria-label={company.name}
          >
            <BrandImage src={company.mark} alt="" className="tb-mobile-logo" />

            <div className="tb-mobile-brand-text">
              <span className="tb-mobile-brand-name">{company.name}</span>

              <span className="tb-mobile-brand-caption">
                Corporate Solutions
              </span>
            </div>
          </Link>

          <div className="tb-mobile-controls">
            <ThemeToggle />

            <button
              type="button"
              className="tb-mobile-close"
              aria-label="Close navigation menu"
              onClick={handleClose}
            >
              <X size={20} strokeWidth={1.8} />
            </button>
          </div>
        </header>

        {/* Navigation */}

        <div className="tb-mobile-body">
          <div className="tb-mobile-intro">
            <span id="tb-mobile-title">Navigation</span>

            <span className="tb-mobile-indicator" />
          </div>

          <nav className="tb-mobile-navigation" aria-label="Mobile navigation">
            {navigation.links.map((item, index) => {
              const hasChildren = item.children?.length > 0;
              const expanded = expandedMenu === item.id;
              const Icon = Object.hasOwn(navigationIcons, item.id)
                ? navigationIcons[item.id]
                : getIcon(item.icon);

              return (
                <div
                  key={item.id}
                  className={`tb-mobile-item ${expanded ? "is-expanded" : ""}`}
                  style={{ "--item-index": index }}
                >
                  <div className="tb-mobile-link-row">
                    <NavLink
                      to={item.path}
                      end={item.path === "/"}
                      onClick={handleClose}
                      className={({ isActive }) =>
                        `tb-mobile-link ${isActive ? "is-active" : ""}`
                      }
                    >
                      <span className="tb-mobile-link-icon">
                        <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                      </span>

                      <span className="tb-mobile-link-label">{item.label}</span>

                      {!hasChildren && (
                        <ChevronRight
                          size={16}
                          strokeWidth={1.7}
                          className="tb-mobile-link-arrow"
                        />
                      )}
                    </NavLink>

                    {hasChildren && (
                      <button
                        type="button"
                        className="tb-mobile-expand"
                        aria-expanded={expanded}
                        aria-controls={`mobile-submenu-${item.id}`}
                        aria-label={`Toggle ${item.label} submenu`}
                        onClick={() => toggleSubmenu(item.id)}
                      >
                        <ChevronDown size={18} strokeWidth={1.8} />
                      </button>
                    )}
                  </div>

                  {hasChildren && (
                    <div
                      id={`mobile-submenu-${item.id}`}
                      className="tb-mobile-submenu"
                      hidden={!expanded}
                    >
                      {item.children.map((child) => {
                        const ChildIcon = getIcon(child.icon);
                        return (
                          <NavLink
                            key={child.id}
                            to={child.path}
                            onClick={handleClose}
                            className={({ isActive }) =>
                              `tb-mobile-submenu-link ${
                                isActive ? "is-active" : ""
                              }`
                            }
                          >
                            <ChildIcon
                              size={17}
                              strokeWidth={1.8}
                              aria-hidden="true"
                            />

                            <span>{child.label}</span>

                            <ArrowUpRight size={14} strokeWidth={1.7} />
                          </NavLink>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* Footer */}

        <footer className="tb-mobile-footer">
          <div className="tb-mobile-footer-label">{navigation.prompt}</div>

          {navigation.cta && (
            <Link
              to={navigation.cta.path}
              className="tb-mobile-cta"
              onClick={handleClose}
            >
              <span>{navigation.cta.label}</span>

              <ArrowUpRight size={18} strokeWidth={1.8} />
            </Link>
          )}

          <div className="tb-mobile-footer-bottom">
            <span>{company.name}</span>
            <span>{company.tagline}</span>
          </div>
        </footer>
      </div>
    </dialog>
  );
}
