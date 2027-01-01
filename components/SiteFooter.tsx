import Link from "next/link";
import Image from "next/image";

export default function SiteFooter({ logo, instagram, wa, tagline, copyright, catalogLabel, processLabel }: { logo: string; instagram: string; wa: string; tagline: string; copyright: string; catalogLabel: string; processLabel: string }) {
  return <footer><Link className="brand" href="/" aria-label="MR Sport Apparel"><Image className="brand-logo" src={logo} alt="MR Sport Apparel" width={48} height={48} /><span>MR SPORT<small>APPAREL</small></span></Link><p>{tagline}</p><div><Link href="/#koleksi">{catalogLabel}</Link><Link href="/#proses">{processLabel}</Link><a href={wa}>WhatsApp</a><a href={instagram}>Instagram</a></div><small>{copyright}</small></footer>;
}
