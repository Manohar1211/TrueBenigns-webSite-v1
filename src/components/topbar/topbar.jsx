import useDynamicData from "../../hooks/useDynamicData";
import { Globe, Mail, Phone } from "lucide-react";

import getIcon from "../../utils/iconMapper";

import "./topbar.css";

export default function Topbar() {
  const { company, navigation } = useDynamicData();

  const { topbar } = navigation;
  const { contact, socialLinks } = company;

  if (!topbar?.enabled) {
    return null;
  }

  return (
    <div className="tb-topbar">
      <div className="container tb-topbar-inner">
        <div className="tb-topbar-left">
          <span className="tb-topbar-message">
            <Globe size={14} strokeWidth={1.8} />
            {topbar.message}
          </span>

          {contact.email && (
            <a href={`mailto:${contact.email}`}>
              <Mail size={14} />
              {contact.email}
            </a>
          )}

          {contact.phone && (
            <a href={`tel:${contact.phone}`}>
              <Phone size={14} />
              {contact.phone}
            </a>
          )}
        </div>

        <div className="tb-topbar-right">
          <span className="tb-topbar-announcement">{topbar.announcement}</span>

          {socialLinks?.length > 0 && (
            <div className="tb-topbar-socials">
              {socialLinks.map((social) => {
                const Icon = getIcon(social.icon);

                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    <Icon size={15} />
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
