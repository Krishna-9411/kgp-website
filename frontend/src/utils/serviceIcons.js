import {
    Building2,
    Rocket,
    FileText,
    Handshake,
    BriefcaseBusiness,
    CreditCard,
    Receipt,
    ShieldCheck,
    Copyright,
    FileKey,
    Globe,
    Users,
    HeartPulse,
    FileCheck
} from "lucide-react";

const serviceIcons = {
    msme: Building2,
    startup: Rocket,
    firm: FileText,
    llp: Handshake,
    company: BriefcaseBusiness,
    pan: CreditCard,
    tan: FileText,
    gst: Receipt,
    trademark: ShieldCheck,
    copyright: Copyright,
    dsc: FileKey,
    iec: Globe,
    pf: Users,
    esic: HeartPulse
};

export function getServiceIcon(slug) {
    return serviceIcons[slug] || FileCheck;
}