import type { Project } from '../data/projects';

export default function ProjectPreview({ kind, label }: { kind: Project['preview']; label: string }) {
  return (
    <div role="img" aria-label={label} className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-mist">
      <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fontFamily="sans-serif">
        {kind === 'salon' && <>
          <rect width="400" height="300" fill="#3A1F3D" />
          <rect x="40" y="36" width="320" height="300" rx="10" fill="#FFF8F6" />
          <text x="64" y="80" fontSize="22" fontWeight="700" fill="#3A1F3D">Your Salon</text>
          <text x="64" y="102" fontSize="11" fill="#6B4C6E">Hair, nails and makeup by appointment</text>
          <rect x="64" y="118" width="104" height="28" rx="14" fill="#B5446E" /><text x="116" y="136" fontSize="11" fill="#fff" textAnchor="middle">Book a visit</text>
          {['Braids', 'Nails', 'Makeup'].map((t, i) => <g key={t} transform={`translate(${64 + i * 94} 170)`}><rect width="84" height="90" rx="42" fill={['#F3D1DC', '#E9C9A8', '#D8C3E0'][i]} /><text x="42" y="112" fontSize="12" textAnchor="middle" fill="#3A1F3D">{t}</text></g>)}
        </>}
        {kind === 'consultancy' && <>
          <rect width="400" height="300" fill="#DDE7E3" />
          <rect x="40" y="36" width="320" height="300" rx="6" fill="#fff" />
          <rect x="40" y="36" width="320" height="104" fill="#12403A" />
          <text x="62" y="82" fontSize="20" fontWeight="700" fill="#fff">Advice you can act on</text>
          <text x="62" y="106" fontSize="11" fill="#BFE0D6">Strategy, process and compliance support</text>
          {['Services', 'Articles', 'Enquire'].map((t, i) => <g key={t} transform={`translate(62 ${158 + i * 40})`}><text y="14" fontSize="13" fontWeight="700" fill="#12403A">{t}</text><rect x="90" y="4" width="180" height="6" rx="3" fill="#DDE7E3" /><rect x="90" y="17" width="120" height="6" rx="3" fill="#DDE7E3" /></g>)}
        </>}
        {kind === 'retail' && <>
          <rect width="400" height="300" fill="#142245" />
          <rect x="30" y="34" width="190" height="232" rx="8" fill="#fff" />
          <text x="46" y="62" fontSize="14" fontWeight="700" fill="#0A1530">Catalogue</text>
          {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${46 + (i % 2) * 84} ${76 + Math.floor(i / 2) * 90})`}><rect width="74" height="56" rx="4" fill={['#DCE4FB', '#FBEBC6', '#E2E6F0', '#D6EFE3'][i]} /><text y="72" fontSize="10" fill="#4A5570">Product {i + 1}</text></g>)}
          <rect x="236" y="62" width="136" height="176" rx="8" fill="#F7F8FB" />
          <text x="248" y="86" fontSize="12" fontWeight="700" fill="#0A1530">Customers</text>
          {['New', 'Quoted', 'Confirmed'].map((t, i) => <g key={t} transform={`translate(248 ${100 + i * 42})`}><rect width="112" height="32" rx="4" fill="#fff" stroke="#E2E6F0" /><circle cx="14" cy="16" r="5" fill={['#2B55E6', '#F5B83D', '#1F8A5B'][i]} /><text x="28" y="20" fontSize="11" fill="#0A1530">{t}</text></g>)}
        </>}
      </svg>
    </div>
  );
}
