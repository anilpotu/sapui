import bcrypt from 'bcrypt';
import prisma from '../src/config/prisma.js';

async function main() {
  const passwordHash = await bcrypt.hash('ChangeMe123!', 12);

  const user = await prisma.user.upsert({
    where: { verifiedEmail: 'demo@uls.local' },
    update: {},
    create: {
      fullName: 'Demo User',
      dateOfBirth: new Date('1994-06-15'),
      verifiedEmail: 'demo@uls.local',
      passwordHash,
      address: {
        create: {
          line1: '100 Main St',
          city: 'Boston',
          state: 'MA',
          postalCode: '02110',
          country: 'USA'
        }
      },
      phones: {
        create: [{ number: '+16175550000', isPrimary: true, verified: true }]
      },
      mfaSetting: {
        create: {
          enabled: false,
          method: 'TOTP_PLACEHOLDER'
        }
      },
      privacySetting: {
        create: {
          dataSharingEnabled: false,
          profileVisibility: 'PRIVATE',
          notifyOnNewLogin: true
        }
      }
    }
  });

  const account = await prisma.financialAccount.create({
    data: {
      userId: user.id,
      bankName: 'Crest Bank',
      accountType: 'CHECKING',
      maskedAccountNumber: '****1234',
      balance: 2400
    }
  });

  await prisma.transaction.createMany({
    data: [
      {
        financialAccountId: account.id,
        amount: 2500,
        description: 'Salary',
        transactionDate: new Date('2026-03-01')
      },
      {
        financialAccountId: account.id,
        amount: -100,
        description: 'Groceries',
        transactionDate: new Date('2026-03-02')
      }
    ]
  });

  console.log('Seed complete. Demo email: demo@uls.local, password: ChangeMe123!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
