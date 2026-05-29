import { siteContent } from "@/lib/content";
import { normalizePhone } from "@/utils/format";

export function getPrimaryEmail() {
  return siteContent.contact.emails[0] ?? "info@aquatherm.al";
}

export function getPrimaryPhone() {
  return normalizePhone(siteContent.contact.phones[0] ?? "+355682059212");
}

export function getWhatsAppUrl() {
  return `https://wa.me/${getPrimaryPhone().replace("+", "")}`;
}
