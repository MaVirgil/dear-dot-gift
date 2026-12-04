export const recipients = [
  {
    id: 1,
    userId: 1, // emulates a foreign key relationship
    name: 'Laura',
    occasions: [
      {
        id: 1,
        recipientId: 1,
        name: 'Christmas',
        date: new Date('dec 24 2026'),
        recurring: true,
      },
      {
        id: 2,
        recipientId: 1,
        name: 'Birthday',
        date: new Date('may 17 2027'),
        recurring: true,
      },
    ],
    giftIdeas: [
      {
        id: 1,
        occasionIds: [
          1,
        ],
        name: 'Sports gloves',
        notes: 'black or purple, not too thick',
        
      }
    ]
  },
];
