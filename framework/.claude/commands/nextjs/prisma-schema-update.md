# prisma-schema-update [model-name] [operation: "create"|"update"|"add-relation"]

Update Prisma schema with new models, fields, or relations, then generate migrations and update TypeScript types.

## Process

1. **Analyze current schema**:
   - Read `prisma/schema.prisma`
   - Understand existing models and relations
   - Check naming conventions

2. **Create new model**:
   ```prisma
   model User {
     id        String   @id @default(cuid())
     email     String   @unique
     name      String?
     password  String
     role      Role     @default(USER)
     posts     Post[]
     profile   Profile?
     createdAt DateTime @default(now())
     updatedAt DateTime @updatedAt
     
     @@index([email])
   }
   
   enum Role {
     USER
     ADMIN
   }
   ```

3. **Add relations**:
   ```prisma
   // One-to-many
   model Post {
     id        String   @id @default(cuid())
     title     String
     content   String   @db.Text
     published Boolean  @default(false)
     author    User     @relation(fields: [authorId], references: [id])
     authorId  String
     comments  Comment[]
     createdAt DateTime @default(now())
     updatedAt DateTime @updatedAt
     
     @@index([authorId])
   }
   
   // One-to-one
   model Profile {
     id     String @id @default(cuid())
     bio    String @db.Text
     user   User   @relation(fields: [userId], references: [id])
     userId String @unique
   }
   
   // Many-to-many
   model Tag {
     id    String @id @default(cuid())
     name  String @unique
     posts Post[]
   }
   ```

4. **Common field types**:
   ```prisma
   model Example {
     // Scalars
     string    String
     text      String    @db.Text
     int       Int
     bigInt    BigInt
     float     Float
     decimal   Decimal
     boolean   Boolean
     dateTime  DateTime
     json      Json
     
     // Optional
     optional  String?
     
     // Arrays
     tags      String[]
     
     // Defaults
     id        String   @id @default(cuid())
     uuid      String   @default(uuid())
     createdAt DateTime @default(now())
     updatedAt DateTime @updatedAt
     counter   Int      @default(0)
     
     // Constraints
     unique    String   @unique
     email     String   @unique @db.VarChar(255)
   }
   ```

5. **Generate migration**:
   ```bash
   npm run prisma:migrate -- --name add_user_model
   ```

6. **Update Prisma Client**:
   ```bash
   npm run prisma:generate
   ```

7. **Create seed data** in `prisma/seed.ts`:
   ```typescript
   import { PrismaClient } from '@prisma/client'
   
   const prisma = new PrismaClient()
   
   async function main() {
     // Clean existing data
     await prisma.user.deleteMany()
     
     // Create users
     const user = await prisma.user.create({
       data: {
         email: 'admin@example.com',
         name: 'Admin User',
         password: 'hashed_password',
         role: 'ADMIN',
         profile: {
           create: {
             bio: 'System administrator',
           },
         },
         posts: {
           create: [
             {
               title: 'First Post',
               content: 'Welcome to our platform!',
               published: true,
             },
           ],
         },
       },
       include: {
         profile: true,
         posts: true,
       },
     })
     
     console.log('Seed data created:', user)
   }
   
   main()
     .catch((e) => {
       console.error(e)
       process.exit(1)
     })
     .finally(async () => {
       await prisma.$disconnect()
     })
   ```

8. **Update package.json**:
   ```json
   {
     "prisma": {
       "seed": "tsx prisma/seed.ts"
     }
   }
   ```

## Advanced Patterns

1. **Soft deletes**:
   ```prisma
   model Post {
     id        String    @id @default(cuid())
     deletedAt DateTime?
     
     @@index([deletedAt])
   }
   ```

2. **Composite keys**:
   ```prisma
   model UserRole {
     user   User   @relation(fields: [userId], references: [id])
     userId String
     role   Role   @relation(fields: [roleId], references: [id])
     roleId String
     
     @@id([userId, roleId])
   }
   ```

3. **Database-specific features**:
   ```prisma
   model User {
     id    String @id @default(dbgenerated("gen_random_uuid()"))
     email String @db.Citext // Case-insensitive text
   }
   ```

## Examples

- `/prisma-schema-update User create` - Create User model
- `/prisma-schema-update Post add-relation` - Add relations to Post
- `/prisma-schema-update User update` - Update existing model

## Validation

1. Run `npx prisma validate`
2. Generate migration without applying: `npx prisma migrate dev --create-only`
3. Check generated SQL
4. Apply migration
5. Test with Prisma Studio: `npm run prisma:studio`

## Best Practices

1. Always add indexes for foreign keys
2. Use appropriate field types (@db.Text for long strings)
3. Add createdAt/updatedAt to all models
4. Use cuid() or uuid() for IDs
5. Consider soft deletes for important data
6. Add database constraints where needed
