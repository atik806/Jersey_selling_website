import type { Product } from "@/lib/catalog";

export function JerseyArt({ product, className = "" }: { product: Product; className?: string }) {
  const { base, accent, trim, pattern } = product.palette;
  const clipId = `jersey-${product.id}`;
  return (
    <svg className={className} viewBox="0 0 360 400" role="img" aria-label={`${product.name} illustration`}>
      <defs>
        <clipPath id={clipId}>
          <path d="M127 53 93 67 41 99 66 161 101 145 112 330 Q180 348 248 330 L259 145 294 161 319 99 267 67 233 53 214 68 Q180 85 146 68Z" />
        </clipPath>
        <filter id={`shadow-${product.id}`} x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="15" stdDeviation="12" floodColor="#182136" floodOpacity=".18" /></filter>
      </defs>
      <path d="M127 53 93 67 41 99 66 161 101 145 112 330 Q180 348 248 330 L259 145 294 161 319 99 267 67 233 53 214 68 Q180 85 146 68Z" fill={base} filter={`url(#shadow-${product.id})`} />
      <g clipPath={`url(#${clipId})`}>
        {pattern === "stripe" && <g fill={accent}><path d="M132 50h22l-32 300h-22z"/><path d="M191 50h22l-8 300h-22z"/><path d="M248 50h22l17 300h-22z"/></g>}
        {pattern === "sash" && <path d="M265 35 299 49 105 347 71 336Z" fill={accent} opacity=".95" />}
        {pattern === "hoops" && <g fill={accent}><path d="M35 145h290v24H35z"/><path d="M60 230h240v21H60z"/><path d="M70 300h220v15H70z"/></g>}
        {pattern === "pinstripe" && Array.from({ length: 17 }, (_, index) => <path key={index} d={`M${53 + index * 16} 44v310`} stroke={accent} strokeWidth="2" opacity=".8" />)}
        {pattern === "split" && <path d="M180 35h160v330H180z" fill={accent} opacity=".9" />}
        {pattern === "plain" && <path d="M62 164h236v9H62z" fill={accent} opacity=".9" />}
        <path d="M32 98 60 84 89 157 68 169Z M328 98 300 84 271 157 292 169Z" fill={trim} opacity=".95" />
        <path d="M109 313 Q180 329 251 313 L250 337 Q180 353 110 337Z" fill={trim} opacity=".68" />
      </g>
      <path d="M146 68 Q180 92 214 68" fill="none" stroke={trim} strokeWidth="12" strokeLinecap="round" />
      <path d="M127 53 93 67 41 99 66 161 101 145 112 330 Q180 348 248 330 L259 145 294 161 319 99 267 67 233 53 214 68 Q180 85 146 68Z" fill="none" stroke="#17202e" strokeOpacity=".13" strokeWidth="2" />
      <path d="M141 73q39 27 78 0" fill="none" stroke="#ffffff" strokeOpacity=".25" strokeWidth="2" />
      <text x="180" y="192" textAnchor="middle" fill={pattern === "split" ? base : trim} fontSize="21" fontFamily="Arial, sans-serif" fontWeight="900" letterSpacing="4">KL</text>
      <path d="M163 210h34" stroke={pattern === "split" ? base : trim} strokeWidth="2" />
    </svg>
  );
}
