export interface Proof {
  id: number;
  title: string;
  criterion: string;
  given: string[];
  prove: string;
  statements: string[];
  reasons: string[];
  reasonBank: string[];
  diagram: {
    triangles: Array<{
      points: string;
      color: string;
      labels: Array<{ text: string; x: number; y: number }>;
    }>;
    markers?: Array<{
      type: 'tick' | 'angle' | 'right-angle';
      x: number;
      y: number;
      rotation?: number;
    }>;
  };
}

export const proofs: Proof[] = [
  {
    id: 0,
    title: 'SAS Congruence',
    criterion: 'SAS',
    given: ['AB ≅ DE', '∠B ≅ ∠E', 'BC ≅ EF'],
    prove: '△ABC ≅ △DEF',
    statements: ['AB ≅ DE', '∠B ≅ ∠E', 'BC ≅ EF', '△ABC ≅ △DEF'],
    reasons: ['Given', 'Given', 'Given', 'SAS Congruence'],
    reasonBank: ['Given', 'SAS Congruence', 'SSS Congruence', 'Reflexive Property', 'ASA Congruence'],
    diagram: {
      triangles: [
        { points: '50,170 130,30 210,170', color: '#22c55e', labels: [
          { text: 'A', x: 45, y: 185 },
          { text: 'B', x: 125, y: 22 },
          { text: 'C', x: 215, y: 185 }
        ]},
        { points: '250,170 330,30 410,170', color: '#f97316', labels: [
          { text: 'D', x: 245, y: 185 },
          { text: 'E', x: 325, y: 22 },
          { text: 'F', x: 415, y: 185 }
        ]}
      ]
    }
  },
  {
    id: 1,
    title: 'ASA Congruence',
    criterion: 'ASA',
    given: ['∠A ≅ ∠D', 'AB ≅ DE', '∠B ≅ ∠E'],
    prove: '△ABC ≅ △DEF',
    statements: ['∠A ≅ ∠D', 'AB ≅ DE', '∠B ≅ ∠E', '△ABC ≅ △DEF'],
    reasons: ['Given', 'Given', 'Given', 'ASA Congruence'],
    reasonBank: ['Given', 'ASA Congruence', 'SAS Congruence', 'AAS Congruence', 'CPCTC'],
    diagram: {
      triangles: [
        { points: '50,170 130,30 210,170', color: '#22c55e', labels: [
          { text: 'A', x: 45, y: 185 },
          { text: 'B', x: 125, y: 22 },
          { text: 'C', x: 215, y: 185 }
        ]},
        { points: '250,170 330,30 410,170', color: '#f97316', labels: [
          { text: 'D', x: 245, y: 185 },
          { text: 'E', x: 325, y: 22 },
          { text: 'F', x: 415, y: 185 }
        ]}
      ]
    }
  },
  {
    id: 2,
    title: 'HL Congruence (Right Triangles)',
    criterion: 'HL',
    given: ['∠C and ∠F are right angles', 'AB ≅ DE (hypotenuse)', 'BC ≅ EF (leg)'],
    prove: '△ABC ≅ △DEF',
    statements: ['∠C ≅ ∠F = 90°', 'AB ≅ DE', 'BC ≅ EF', '△ABC ≅ △DEF'],
    reasons: ['Given', 'Given', 'Given', 'HL Congruence'],
    reasonBank: ['Given', 'HL Congruence', 'SSS Congruence', 'SAS Congruence', 'Pythagorean Theorem'],
    diagram: {
      triangles: [
        { points: '50,170 50,50 170,170', color: '#22c55e', labels: [
          { text: 'C', x: 40, y: 185 },
          { text: 'A', x: 40, y: 45 },
          { text: 'B', x: 175, y: 185 }
        ]},
        { points: '250,170 250,50 370,170', color: '#f97316', labels: [
          { text: 'F', x: 240, y: 185 },
          { text: 'D', x: 240, y: 45 },
          { text: 'E', x: 375, y: 185 }
        ]}
      ]
    }
  },
  {
    id: 3,
    title: 'Using Reflexive Property',
    criterion: 'SAS',
    given: ['AB ≅ CB', '∠ABD ≅ ∠CBD', 'BD is shared'],
    prove: '△ABD ≅ △CBD',
    statements: ['AB ≅ CB', '∠ABD ≅ ∠CBD', 'BD ≅ BD', '△ABD ≅ △CBD'],
    reasons: ['Given', 'Given', 'Reflexive Property', 'SAS Congruence'],
    reasonBank: ['Given', 'Reflexive Property', 'SAS Congruence', 'SSS Congruence', 'Vertical Angles'],
    diagram: {
      triangles: [
        { points: '230,30 100,170 360,170', color: '#22c55e', labels: [
          { text: 'B', x: 225, y: 22 },
          { text: 'A', x: 85, y: 185 },
          { text: 'C', x: 365, y: 185 }
        ]}
      ]
    }
  },
  {
    id: 4,
    title: 'AAS Congruence',
    criterion: 'AAS',
    given: ['∠A ≅ ∠D', '∠B ≅ ∠E', 'BC ≅ EF'],
    prove: '△ABC ≅ △DEF',
    statements: ['∠A ≅ ∠D', '∠B ≅ ∠E', 'BC ≅ EF', '△ABC ≅ △DEF'],
    reasons: ['Given', 'Given', 'Given', 'AAS Congruence'],
    reasonBank: ['Given', 'AAS Congruence', 'ASA Congruence', 'SAS Congruence', 'AA Similarity'],
    diagram: {
      triangles: [
        { points: '50,170 130,30 210,170', color: '#22c55e', labels: [
          { text: 'A', x: 45, y: 185 },
          { text: 'B', x: 125, y: 22 },
          { text: 'C', x: 215, y: 185 }
        ]},
        { points: '250,170 330,30 410,170', color: '#f97316', labels: [
          { text: 'D', x: 245, y: 185 },
          { text: 'E', x: 325, y: 22 },
          { text: 'F', x: 415, y: 185 }
        ]}
      ]
    }
  }
];
