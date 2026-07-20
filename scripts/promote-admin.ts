import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function promoteToAdmin(email: string) {
  try {
    const user = await prisma.user.update({
      where: { email },
      data: { role: 'ADMIN' },
    })

    console.log(`✅ User ${user.email} has been promoted to ADMIN role`)
    console.log(`User details:`, {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    })
  } catch (error) {
    console.error('❌ Error promoting user to ADMIN:', error)
  } finally {
    await prisma.$disconnect()
  }
}

// Get email from command line argument
const email = process.argv[2]

if (!email) {
  console.error('❌ Please provide an email address as argument')
  console.log('Usage: npx tsx scripts/promote-admin.ts user@example.com')
  process.exit(1)
}

promoteToAdmin(email)
