import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const cover = (seed: string) => `https://picsum.photos/seed/booknest-${seed}/640/960`

const books = [
  { id: 'b1', title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', genre: 'Technology', copies: 5, availability: 'Available', rating: 4.5, cover: cover('1'), isbn: '9780262033848', publisher: 'MIT Press', year: 2009, pages: 1312, description: 'Comprehensive textbook covering a broad range of algorithms in depth.', reviews: [ { user: 'Alice', rating: 5, comment: 'Excellent reference.' }, { user: 'Bob', rating: 4, comment: 'Dense but thorough.' } ] },
  { id: 'b2', title: 'Pride and Prejudice', author: 'Jane Austen', genre: 'Fiction', copies: 5, availability: 'Available', rating: 4.8, cover: cover('2'), isbn: '9780141439518', publisher: 'Penguin Classics', year: 1813, pages: 432, description: 'A romantic novel of manners that critiques the British landed gentry at the end of the 18th century.', reviews: [ { user: 'Emma', rating: 5, comment: 'Timeless classic with witty dialogue.' }, { user: 'Carlos', rating: 5, comment: 'A masterpiece of romantic literature.' } ] },
  { id: 'b3', title: 'Clean Code', author: 'Robert Martin', genre: 'Technology', copies: 5, availability: 'Available', rating: 4.8, cover: cover('3'), isbn: '9780201616224', publisher: 'Addison-Wesley', year: 1999, pages: 320, description: 'Practical advice for software developers.', reviews: [ { user: 'Dana', rating: 5, comment: 'Timeless guidance.' } ] },
  { id: 'b4', title: '1984', author: 'George Orwell', genre: 'Fiction', copies: 5, availability: 'Available', rating: 4.6, cover: cover('4'), isbn: '9780451524935', publisher: 'Secker & Warburg', year: 1949, pages: 328, description: 'A dystopian social science fiction novel and cautionary tale about totalitarianism.', reviews: [ { user: 'Eve', rating: 5, comment: 'Haunting and powerful.' } ] },
  { id: 'b5', title: 'A Brief History of Time', author: 'Stephen Hawking', genre: 'Science', copies: 5, availability: 'Available', rating: 4.4, cover: cover('5'), isbn: '9780553380163', publisher: 'Bantam', year: 1988, pages: 256, description: 'An overview of cosmology for the general reader.', reviews: [ { user: 'Frank', rating: 4, comment: 'Accessible introduction to big ideas.' } ] },
  { id: 'b6', title: 'Guns, Germs, and Steel', author: 'Jared Diamond', genre: 'History', copies: 5, availability: 'Available', rating: 4.3, cover: cover('6'), isbn: '9780393354324', publisher: 'W. W. Norton & Company', year: 1997, pages: 480, description: 'An analysis of how environment and geography shaped the modern world.', reviews: [ { user: 'Gina', rating: 4, comment: 'Ambitious and insightful.' } ] },
  { id: 'b7', title: 'Atomic Habits', author: 'James Clear', genre: 'Science', copies: 5, availability: 'Available', rating: 4.7, cover: cover('7'), isbn: '9780132350884', publisher: 'Avery', year: 2018, pages: 320, description: 'A proven framework for building good habits and breaking bad ones with tiny changes.', reviews: [ { user: 'Hank', rating: 5, comment: 'Must-read for developers.' } ] },
  { id: 'b8', title: 'The Hobbit', author: 'J.R.R. Tolkien', genre: 'Fiction', copies: 5, availability: 'Available', rating: 4.8, cover: cover('8'), isbn: '9780547928227', publisher: 'George Allen & Unwin', year: 1937, pages: 310, description: 'A fantasy novel and prelude to the Lord of the Rings.', reviews: [ { user: 'Ivy', rating: 5, comment: 'Charming and adventurous.' } ] },
  { id: 'b9', title: 'The Selfish Gene', author: 'Richard Dawkins', genre: 'Science', copies: 5, availability: 'Available', rating: 4.2, cover: cover('9'), isbn: '9780199291151', publisher: 'Oxford University Press', year: 1976, pages: 360, description: 'An influential work on evolution and gene-centered view of life.', reviews: [ { user: 'Jon', rating: 4, comment: 'Challenging and thought-provoking.' } ] },
  { id: 'b10', title: 'The Alchemist', author: 'Paulo Coelho', genre: 'Fiction', copies: 5, availability: 'Available', rating: 4.9, cover: cover('10'), isbn: '9780439708180', publisher: 'HarperOne', year: 1988, pages: 208, description: 'A philosophical novel about a shepherd boy who dreams of treasure and embarks on a journey of self-discovery.', reviews: [ { user: 'Sarah', rating: 5, comment: 'Magical and enchanting!' }, { user: 'Mike', rating: 5, comment: 'Perfect for all ages.' } ] },
  { id: 'b11', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', genre: 'Fiction', copies: 5, availability: 'Available', rating: 4.7, cover: cover('11'), isbn: '9780743273565', publisher: 'Scribner', year: 1925, pages: 180, description: 'A tragic story of Jay Gatsby and his impossible love for Daisy Buchanan in the Jazz Age.', reviews: [ { user: 'Tom', rating: 5, comment: 'Beautiful prose and timeless themes.' }, { user: 'Linda', rating: 4, comment: 'A compelling look at the American Dream.' } ] },
  { id: 'b12', title: 'The Catcher in the Rye', author: 'J.D. Salinger', genre: 'Fiction', copies: 5, availability: 'Available', rating: 4.5, cover: cover('12'), isbn: '9780316769174', publisher: 'Little, Brown and Company', year: 1951, pages: 277, description: 'The story of teenage rebellion and alienation told through the eyes of Holden Caulfield.', reviews: [ { user: 'Rachel', rating: 5, comment: 'Captures teenage angst perfectly.' }, { user: 'David', rating: 4, comment: 'A controversial but important classic.' } ] }
]

async function main() {
  const user = await prisma.user.upsert({
    where: { email: 'demo@booknest.local' },
    update: {},
    create: { name: 'Demo User', email: 'demo@booknest.local', membershipId: 'MEM-0001' }
  })

  for (const b of books) {
    await prisma.book.upsert({
      where: { id: b.id },
      update: {},
      create: {
        id: b.id,
        title: b.title,
        author: b.author,
        genre: b.genre,
        copies: b.copies,
        availability: b.availability,
        rating: b.rating,
        cover: b.cover,
        isbn: b.isbn,
        publisher: b.publisher,
        year: b.year,
        pages: b.pages,
        description: b.description,
        reviews: { create: b.reviews }
      }
    })
  }

  console.log(`Seeded ${books.length} books and user ${user.email}`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
}).finally(async () => {
  await prisma.$disconnect()
})
