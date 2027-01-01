import Link from "next/link";
import Image from "next/image";

export default function SiteFooter({ logo, instagram, wa }: { logo: string; instagram: string; wa: string }) {
  return <footer><Link className="brand" href="/" aria-label="MR Sport Apparel"><Image className="brand-logo" src={logo} alt="MR Sport Apparel" width={48} height={48} /><span>MR SPORT<small>APPAREL</small></span></Link><p>Jersey custom Jogja.<br />Solid. 10 hari.</p><div><Link href="/#koleksi">Katalog</Link><Link href="/#proses">Proses</Link><a href={wa}>WhatsApp</a><a href={instagram}>Instagram</a></div><small>© 2025 MR Sport Apparel. Dibuat untuk tim yang bergerak.</small></footer>;
}
