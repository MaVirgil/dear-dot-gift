import authService from '../services/auth.service.js';
import userDataService from '../services/userData.service.js';
import config from '../config/config.js';

const testUser = {
  email: config.TEST_USER_EMAIL,
  firstName: 'John',
  lastName: 'Doe',
  password: config.TEST_USER_PASSWORD,
}

const testUserData = {
  recipients: [
    {
      id: 'a9e86c05-1fe3-4410-8d3b-52cdcb74c7bb',
      name: 'Laura',
      occasions: [
        {
          id: '45d091cc-4575-40c4-a71a-f2adaf602552',
          name: 'Christmas',
          date: '2026-12-24',
          recurring: true,
        },
        {
          id: 'd3a5a049-93f3-4ef9-b5e3-458252a63ba6',
          name: 'Birthday',
          date: '2026-05-17',
          recurring: true,
        },
      ],
      giftIdeas: [
        {
          id: 'f61bbc6f-248c-461a-adbe-bd609764332d',
          occasionIds: ['45d091cc-4575-40c4-a71a-f2adaf602552'],
          name: 'Sports gloves',
          note: 'black or purple, not too thick',
          given: false,
        },
      ],
    },
  ],
};

export async function seedData() {
  const { data: user } = await authService.register(testUser);
  await userDataService.save(testUserData, user.id);
}

export function verifyTestUser() {
  if (!testUser.email || !testUser.password) {
    throw new Error('environment variables \'TEST_USER_PASSWORD\' & \'TEST_USER_EMAIL\' must be set when seeding database');
  }
}