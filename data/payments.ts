import type { PaymentMethod } from "@/data/types";

export const paymentMethods: PaymentMethod[] = [
  {
    id: "bgl",
    name: "BGL / CBGL",
    logoSrc: "/cbgl.png",
    status: "ready",
  },
  {
    id: "qris",
    name: "QRIS All Payment",
    logoSrc: "/qris.svg",
    status: "ready",
  },
  {
    id: "dana",
    name: "DANA",
    logoSrc: "/DANA.svg",
    status: "ready",
  },
  {
    id: "gopay",
    name: "GoPay",
    logoSrc: "/Gopay.svg",
    status: "ready",
  },
  {
    id: "shopeepay",
    name: "ShopeePay",
    logoSrc: "/ShopeePay.svg",
    status: "ready",
  },
  {
    id: "bca",
    name: "Bank BCA",
    logoSrc: "/Bank_Central_Asia.svg",
    status: "ready",
  },
  {
    id: "jago",
    name: "Bank Jago",
    logoSrc: "/JAGO.svg",
    status: "ready",
  },
];
