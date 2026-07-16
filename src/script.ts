import { prisma } from "./lib/prisma";

async function main() {
  // Create a new user with a post
  // const user = await prisma.user.create({
  //   data: {
  //     name: "Alice op",
  //     email: "alice1@prisma.io",
  //     posts: {
  //       create: {
  //         title: "Hello universe",
  //         content: "This is my second post with second id!",
  //         published: true,
  //       },
  //     },
  //   },
  //   include: {
  //     posts: true,
  //   },
  // });

  const newPost = await prisma.post.create({
    data: {
      authorId: 2,
      title: "Hello world 6!",
      content: "This is my make a post hehehe.",
      published: true,
    },
    include: {
      author: true
    }
  })
  // console.log("Created user:", user);
  console.log("Created user:", newPost);

  // Fetch all users with their posts
  const allUsers = await prisma.user.findMany({
    include: {
      posts: true,
    },
  });
  console.log("All users:", JSON.stringify(allUsers, null, 2));
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });