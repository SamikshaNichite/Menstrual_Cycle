export const mockCycleData = {
  lastPeriodStart: '2024-01-15',
  averageCycleLength: 28,
  periodLength: 5,
  periodDays: [
    '2024-01-15', '2024-01-16', '2024-01-17', '2024-01-18', '2024-01-19',
    '2023-12-18', '2023-12-19', '2023-12-20', '2023-12-21', '2023-12-22'
  ]
}

export const mockSymptoms = [
  {
    id: 1,
    date: '2024-01-20',
    symptoms: ['Cramps', 'Fatigue'],
    notes: 'Mild discomfort'
  },
  {
    id: 2,
    date: '2024-01-19',
    symptoms: ['Headache', 'Mood swings'],
    notes: 'Feeling irritable'
  },
  {
    id: 3,
    date: '2024-01-18',
    symptoms: ['Bloating', 'Acne'],
    notes: ''
  }
]

export const symptomsList = [
  'Cramps',
  'Headache',
  'Mood swings',
  'Bloating',
  'Acne',
  'Fatigue',
  'Back pain'
]

export const mockChatResponses = {
  'late': 'Many factors like stress, hormonal imbalance, or lifestyle changes can delay periods. If your period is more than a week late, consider taking a pregnancy test or consulting with a healthcare provider.',
  'cramps': 'Menstrual cramps are caused by uterine contractions. Try using a heating pad, gentle exercise, or over-the-counter pain relievers. If cramps are severe, consult your doctor.',
  'pregnant': 'If you suspect pregnancy, take a home pregnancy test. Common early signs include missed period, nausea, breast tenderness, and fatigue. Consult a healthcare provider for confirmation.',
  'irregular': 'Irregular periods can be caused by stress, weight changes, hormonal imbalances, or medical conditions like PCOS. Track your cycles and consult a healthcare provider if irregularity persists.',
  'default': 'I\'m here to help with period-related questions. You can ask me about cycle tracking, symptoms, fertility, or general menstrual health. For medical concerns, please consult a healthcare provider.'
}

export const mockAnalyticsData = {
  cycleLengths: [
    { month: 'Jul', length: 28 },
    { month: 'Aug', length: 29 },
    { month: 'Sep', length: 27 },
    { month: 'Oct', length: 28 },
    { month: 'Nov', length: 30 },
    { month: 'Dec', length: 28 },
    { month: 'Jan', length: 28 }
  ],
  symptomFrequency: [
    { name: 'Cramps', count: 12 },
    { name: 'Headache', count: 8 },
    { name: 'Mood swings', count: 10 },
    { name: 'Bloating', count: 9 },
    { name: 'Acne', count: 6 },
    { name: 'Fatigue', count: 11 },
    { name: 'Back pain', count: 7 }
  ],
  moodTrends: [
    { name: 'Happy', value: 35 },
    { name: 'Neutral', value: 40 },
    { name: 'Irritable', value: 15 },
    { name: 'Sad', value: 10 }
  ]
}
