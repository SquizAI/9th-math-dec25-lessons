export interface Problem {
  id: number;
  text: string;
  answer: string;
  hint: string;
  unit: string;
  diagram: string;
}

export const problems: Problem[] = [
  {
    id: 0,
    text: 'Triangles ABC and DEF are congruent by SAS. If AB = 8 cm, BC = 12 cm, and ∠B = 65°, what is the length of EF?',
    answer: '12',
    hint: 'In congruent triangles, corresponding sides are equal. BC corresponds to EF.',
    unit: 'cm',
    diagram: `
      <svg viewBox="0 0 300 180" class="w-full h-auto">
        <polygon points="40,150 120,30 200,150" fill="rgba(34,197,94,0.2)" stroke="#22c55e" stroke-width="2"/>
        <text x="30" y="165" fill="#22c55e" font-size="14">A</text>
        <text x="115" y="22" fill="#22c55e" font-size="14">B</text>
        <text x="205" y="165" fill="#22c55e" font-size="14">C</text>
        <text x="65" y="85" fill="white" font-size="12">8</text>
        <text x="155" y="85" fill="white" font-size="12">12</text>
        <text x="110" y="55" fill="#fbbf24" font-size="11">65°</text>
      </svg>
    `,
  },
  {
    id: 1,
    text: 'Right triangle ABC (right angle at C) is congruent to right triangle DEF (right angle at F) by HL. If the hypotenuse AB = 13 and leg AC = 5, find leg DF.',
    answer: '5',
    hint: 'CPCTC: Corresponding Parts of Congruent Triangles are Congruent. AC corresponds to DF.',
    unit: '',
    diagram: `
      <svg viewBox="0 0 300 180" class="w-full h-auto">
        <polygon points="40,150 40,40 160,150" fill="rgba(34,197,94,0.2)" stroke="#22c55e" stroke-width="2"/>
        <rect x="40" y="130" width="20" height="20" fill="none" stroke="#22c55e" stroke-width="2"/>
        <text x="25" y="165" fill="#22c55e" font-size="14">C</text>
        <text x="25" y="35" fill="#22c55e" font-size="14">A</text>
        <text x="165" y="165" fill="#22c55e" font-size="14">B</text>
        <text x="20" y="100" fill="white" font-size="12">5</text>
        <text x="95" y="85" fill="#fbbf24" font-size="12">13</text>
      </svg>
    `,
  },
  {
    id: 2,
    text: 'In congruent triangles PQR and XYZ, ∠P = 50° and ∠Q = 70°. What is the measure of ∠Z?',
    answer: '60',
    hint: 'Sum of angles = 180°. Find ∠R first: 180 - 50 - 70 = 60°. Then ∠Z = ∠R by CPCTC.',
    unit: '°',
    diagram: `
      <svg viewBox="0 0 300 180" class="w-full h-auto">
        <polygon points="40,150 120,30 200,150" fill="rgba(34,197,94,0.2)" stroke="#22c55e" stroke-width="2"/>
        <text x="30" y="165" fill="#22c55e" font-size="14">P</text>
        <text x="115" y="22" fill="#22c55e" font-size="14">Q</text>
        <text x="205" y="165" fill="#22c55e" font-size="14">R</text>
        <text x="50" y="140" fill="#fbbf24" font-size="11">50°</text>
        <text x="115" y="55" fill="#fbbf24" font-size="11">70°</text>
        <text x="175" y="140" fill="white" font-size="11">?</text>
      </svg>
    `,
  },
  {
    id: 3,
    text: 'Triangle ABC ~ Triangle DEF with scale factor 2:3. If AB = 10, find DE.',
    answer: '15',
    hint: 'Set up proportion: AB/DE = 2/3. So 10/DE = 2/3. Cross multiply: 2 × DE = 30, DE = 15.',
    unit: '',
    diagram: `
      <svg viewBox="0 0 350 180" class="w-full h-auto">
        <polygon points="30,140 80,50 130,140" fill="rgba(34,197,94,0.2)" stroke="#22c55e" stroke-width="2"/>
        <polygon points="180,150 260,30 340,150" fill="rgba(249,115,22,0.2)" stroke="#f97316" stroke-width="2"/>
        <text x="60" y="160" fill="#22c55e" font-size="10">smaller</text>
        <text x="240" y="170" fill="#f97316" font-size="10">larger</text>
        <text x="40" y="90" fill="white" font-size="12">10</text>
        <text x="200" y="85" fill="white" font-size="12">?</text>
      </svg>
    `,
  },
  {
    id: 4,
    text: 'If △ABC ≅ △XYZ by SSS, with AB = 6, BC = 8, CA = 10, what is the perimeter of △XYZ?',
    answer: '24',
    hint: 'Congruent triangles have equal corresponding sides. Perimeter = 6 + 8 + 10 = 24.',
    unit: '',
    diagram: `
      <svg viewBox="0 0 300 180" class="w-full h-auto">
        <polygon points="60,150 150,30 240,150" fill="rgba(34,197,94,0.2)" stroke="#22c55e" stroke-width="2"/>
        <text x="90" y="85" fill="white" font-size="12">6</text>
        <text x="185" y="85" fill="white" font-size="12">8</text>
        <text x="145" y="170" fill="white" font-size="12">10</text>
      </svg>
    `,
  },
];
