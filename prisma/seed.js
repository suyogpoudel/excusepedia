import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  await prisma.excuse.createMany({
    data: [
      {
        title: "Alien Abduction",
        text: "I was abducted by aliens and they returned me late.",
      },
      {
        title: "Dog Ate Homework",
        text: "My dog literally ate my homework, and I tried to negotiate with him.",
      },
      {
        title: "Time Travel Mishap",
        text: "I accidentally time-traveled and lost track of the day.",
      },
      {
        title: "Invisible Wall",
        text: "I ran into an invisible wall and had to recover.",
      },
      {
        title: "Zombie Apocalypse",
        text: "Zombies were blocking the street, had to wait it out.",
      },
      {
        title: "Sleepwalking",
        text: "I woke up in a different neighborhood, very confusing.",
      },
      {
        title: "Car Turned Into Boat",
        text: "My car suddenly turned into a boat on the way here.",
      },
      {
        title: "Trapped in Elevator",
        text: "Elevator doors closed and I was stuck for hours.",
      },
      {
        title: "Ghost Possession",
        text: "A ghost possessed me and delayed my morning routine.",
      },
      {
        title: "Flat Tire on Moon",
        text: "My car got a flat tire… on the moon. Long story.",
      },
      {
        title: "Breakfast Explosion",
        text: "My cereal exploded and I had to clean it all up.",
      },
      {
        title: "Sudden Ninja Attack",
        text: "Ninjas ambushed me on the street.",
      },
      {
        title: "Penguin Parade",
        text: "Penguins blocked the sidewalk; I had to wait.",
      },
      {
        title: "Magical Portal",
        text: "A magical portal appeared and I had to investigate.",
      },
      {
        title: "Laundry Monster",
        text: "A monster ate my laundry and I had to rescue it.",
      },
      {
        title: "Teleportation Error",
        text: "I tried to teleport and ended up somewhere else entirely.",
      },
      {
        title: "Potion Mishap",
        text: "I drank a potion and forgot what day it was.",
      },
      {
        title: "Haunted Traffic Light",
        text: "The traffic light refused to change for me.",
      },
      {
        title: "Invisible Dog",
        text: "My invisible dog ran away and I had to chase it.",
      },
      {
        title: "Unexpected Blizzard",
        text: "A sudden snowstorm appeared indoors.",
      },
      {
        title: "Lost in IKEA",
        text: "I got lost in IKEA and couldn’t find the exit.",
      },
      {
        title: "Stepped into Another Dimension",
        text: "I accidentally stepped into a parallel universe.",
      },
      {
        title: "Caught in Slow Motion",
        text: "Time slowed down just for me this morning.",
      },
      {
        title: "Talking Cat",
        text: "My cat demanded I listen to its problems first.",
      },
      {
        title: "Gravity Issue",
        text: "Gravity stopped working in my street temporarily.",
      },
      { title: "Dragon Encounter", text: "A dragon blocked my driveway." },
      { title: "Sock Rebellion", text: "My socks refused to go on my feet." },
      {
        title: "Microwave Explosion",
        text: "I tried to cook popcorn and the microwave exploded.",
      },
      { title: "Giant Hamster", text: "A giant hamster stole my car keys." },
      {
        title: "Coffee Shortage",
        text: "The coffee machine broke and I couldn’t function.",
      },
      {
        title: "Invisible Ink",
        text: "I wrote my excuses in invisible ink by accident.",
      },
      {
        title: "Banana Peel Incident",
        text: "I slipped on a banana peel in slow motion.",
      },
      {
        title: "Haunted Elevator",
        text: "The elevator haunted me until I apologized.",
      },
      {
        title: "Sudden Jet Lag",
        text: "I woke up feeling like I traveled 12 time zones.",
      },
      {
        title: "Talking Shoes",
        text: "My shoes started talking and I had to negotiate.",
      },
      {
        title: "Coffee Flood",
        text: "The coffee machine flooded my kitchen, took hours to clean.",
      },
      {
        title: "Robot Uprising",
        text: "Robots temporarily blocked all roads.",
      },
      {
        title: "Laundry Day Disaster",
        text: "My laundry exploded mid-cycle and I had to save it.",
      },
      {
        title: "Weather Spell",
        text: "Someone cast a weather spell in my street.",
      },
      {
        title: "Hamster Escape",
        text: "My hamster escaped and led me on a wild chase.",
      },
      {
        title: "Woke Up in Wrong House",
        text: "I woke up in my neighbor’s house by mistake.",
      },
      {
        title: "Car Sprouted Legs",
        text: "My car sprouted legs and ran away.",
      },
      {
        title: "Breakfast Time Warp",
        text: "Time stopped while I was making breakfast.",
      },
      {
        title: "Laser Alarm Clock",
        text: "My alarm clock fired lasers and delayed me.",
      },
      { title: "Cat Conspiracy", text: "My cats were conspiring against me." },
      {
        title: "Bubble Wrap Explosion",
        text: "Bubble wrap exploded all over my house.",
      },
      {
        title: "Tangled in Hula Hoops",
        text: "I got tangled in hula hoops during morning exercise.",
      },
      {
        title: "Cheese Avalanche",
        text: "An avalanche of cheese blocked my door.",
      },
      {
        title: "Wi-Fi Blackout",
        text: "Wi-Fi went down and I couldn’t check the time.",
      },
      {
        title: "Teleporting Breakfast",
        text: "My breakfast teleported away before I could eat it.",
      },
      {
        title: "Magnet Shoes",
        text: "My shoes stuck to metal and I couldn’t walk.",
      },
      {
        title: "Unexpected Puppet Show",
        text: "Puppets blocked my path on the way out.",
      },
      {
        title: "Invisible Traffic Jam",
        text: "I got stuck in an invisible traffic jam.",
      },
    ],
    skipDuplicates: true,
  });
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());
