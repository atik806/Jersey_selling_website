import Link from "next/link";
import { ArrowRight } from "lucide-react";
export default function NotFound() { return <main className="page-shell state-page"><span className="eyebrow accent-eyebrow">404 / OUT OF BOUNDS</span><h1>WRONG<br/><em>TURN.</em></h1><p>That page isn&apos;t on the roster. Head back to the action.</p><Link className="button-dark" href="/shop">SHOP JERSEYS <ArrowRight size={18}/></Link></main>; }
