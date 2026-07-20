import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function createOrUpdateAdmin(email: string, password: string) {
  try {
    // Hash the password
    const passwordHash = await bcrypt.hash(password, 10)

    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    })

    let user

    if (existingUser) {
      // Update existing user
      user = await prisma.user.update({
        where: { email },
        data: {
          passwordHash,
          role: 'ADMIN',
        },
      })
      console.log(`✅ User ${email} updated with new password and ADMIN role`)
    } else {
      // Create new user
      user = await prisma.user.create({
        data: {
          email,
          passwordHash,
          role: 'ADMIN',
          name: email.split('@')[0], // Use part before @ as name
        },
      })
      console.log(`✅ New admin user ${email} created`)
    }

    console.log(`User details:`, {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    })
    console.log(`\n🔐 You can now login with:`)
    console.log(`   Email: ${email}`)
    console.log(`   Password: ${password}`)
  } catch (error) {
    console.error('❌ Error creating/updating admin user:', error)
  } finally {
    await prisma.$disconnect()
  }
}

// Get email and password from command line arguments
const email = process.argv[2]
const password = process.argv[3]

if (!email || !password) {
  console.error('❌ Please provide email and password as arguments')
  console.log('Usage: npx tsx scripts/create-admin.ts user@example.com password123')
  process.exit(1)
}

createOrUpdateAdmin(email, password)
