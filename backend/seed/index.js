require("dotenv").config();
const mongoose = require("mongoose");
const { faker } = require("@faker-js/faker");
const bcryptjs = require("bcryptjs");

// Import Models
const User = require("../models/User");
const Event = require("../models/Event");
const Badge = require("../models/Badge");
const StudentBadge = require("../models/StudentBadge");
const Team = require("../models/Team");
const Resource = require("../models/Resource");
const Booking = require("../models/Booking");
const Mood = require("../models/Mood");
const FeedEvent = require("../models/FeedEvent");
const Certificate = require("../models/Certificate");
const Registration = require("../models/Registration");
const XPTransaction = require("../models/XPTransaction");

const MONGO_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/stuact";

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB");

    // Clear collections
    await Promise.all([
      User.deleteMany({}),
      Event.deleteMany({}),
      Badge.deleteMany({}),
      StudentBadge.deleteMany({}),
      Team.deleteMany({}),
      Resource.deleteMany({}),
      Booking.deleteMany({}),
      Mood.deleteMany({}),
      FeedEvent.deleteMany({}),
      Certificate.deleteMany({}),
      Registration.deleteMany({}),
      XPTransaction.deleteMany({}),
    ]);

    console.log("Cleared collections");

    // Create admin and organizers
    const adminPassword ="123456";
    const admin = await User.create({
      name: "Admin User",
      email: "admin@stuact.com",
      passwordHash: adminPassword,
      role: "admin",
      department: "Admin",
      year: 0,
      avatar: "https://via.placeholder.com/150?text=Admin",
      totalXP: 1000,
    });

    const organizerPassword = "123456";
    const organizers = await User.create([
      {
        name: "John Organizer",
        email: "john@stuact.com",
        passwordHash: organizerPassword,
        role: "organizer",
        department: "Activities",
        avatar: "https://via.placeholder.com/150?text=John",
        totalXP: 500,
      },
      {
        name: "Sarah Organizer",
        email: "sarah@stuact.com",
        passwordHash: organizerPassword,
        role: "organizer",
        department: "Events",
        avatar: "https://via.placeholder.com/150?text=Sarah",
        totalXP: 450,
      },
    ]);

    console.log("Created admin and organizers");

    // Create students
    const students = [];
    const studentPassword = await bcryptjs.hash("123456", 10);

    for (let i = 0; i < 20; i++) {
      const student = await User.create({
        name: faker.person.fullName(),
        email: faker.internet.email().toLowerCase(),
        passwordHash: studentPassword,
        role: "student",
        department: faker.helpers.arrayElement([
          "CSE",
          "ECE",
          "Mechanical",
          "Civil",
          "Others",
        ]),
        year: faker.helpers.arrayElement([1, 2, 3, 4]),
        avatar: `https://i.pravatar.cc/150?u=${i}`,
        totalXP: faker.number.int({ min: 0, max: 500 }),
        bio: faker.lorem.sentence(),
        interests: [
          faker.word.words(1)[0],
          faker.word.words(1)[0],
          faker.word.words(1)[0],
        ],
      });
      students.push(student);
    }

    console.log(`Created ${students.length} students`);

    // Create badges
    const badges = await Badge.create([
      {
        name: "Event Master",
        description: "Attended 10 events",
        icon: "🏆",
        requirement: "events_attended",
        requiredValue: 10,
      },
      {
        name: "XP Legend",
        description: "Earned 500 XP",
        icon: "⭐",
        requirement: "xp_milestone",
        requiredValue: 500,
      },
      {
        name: "Team Player",
        description: "Joined a team",
        icon: "👥",
        requirement: "team_joined",
        requiredValue: 1,
      },
      {
        name: "Bookworm",
        description: "Booked a resource",
        icon: "📚",
        requirement: "resource_booked",
        requiredValue: 1,
      },
    ]);

    console.log("Created badges");

    // Award badges to students
    for (let i = 0; i < Math.min(5, students.length); i++) {
      for (let j = 0; j < 2; j++) {
        await StudentBadge.create({
          student: students[i]._id,
          badge: badges[j]._id,
        });
      }
    }

    console.log("Awarded badges to students");

    // Create events
    const events = [];
    for (let i = 0; i < 15; i++) {
      const event = await Event.create({
        title: faker.lorem.words(5),
        description: faker.lorem.paragraph(),
        category: faker.helpers.arrayElement([
          "workshop",
          "seminar",
          "hackathon",
          "sports",
          "cultural",
          "academic",
        ]),
        organizer: faker.helpers.arrayElement(organizers)._id,
        venue: faker.location.buildingNumber() + " " + faker.location.street(),
        startDate: faker.date.future(),
        endDate: faker.date.future(),
        maxCapacity: faker.number.int({ min: 50, max: 200 }),
        xpReward: faker.number.int({ min: 5, max: 50 }),
        status: faker.helpers.arrayElement([
          "upcoming",
          "ongoing",
          "completed",
        ]),
        tags: [faker.word.words(1)[0], faker.word.words(1)[0]],
      });
      events.push(event);
    }

    console.log(`Created ${events.length} events`);

    // Create event registrations
    for (let i = 0; i < events.length; i++) {
      const registrationCount = faker.number.int({
        min: 0,
        max: Math.min(3, students.length),
      });
      for (let j = 0; j < registrationCount; j++) {
        await Registration.create({
          student: students[j]._id,
          event: events[i]._id,
          status: "registered",
        });
        events[i].registeredCount = registrationCount;
      }
    }

    await Event.insertMany(
      events.map((e) => ({
        ...e.toObject(),
        registeredCount: e.registeredCount || 0,
      })),
    );

    console.log("Created event registrations");

    // Create teams
    const teams = [];
    for (let i = 0; i < 5; i++) {
      const leader = faker.helpers.arrayElement(students);
      const team = await Team.create({
        name: faker.lorem.words(2).join(" ") + " Team",
        description: faker.lorem.sentence(),
        leader: leader._id,
        members: [
          {
            student: leader._id,
            role: "member",
          },
        ],
      });
      teams.push(team);
    }

    console.log(`Created ${teams.length} teams`);

    // Create resources
    const resources = await Resource.create([
      {
        name: "Meeting Room A",
        type: "room",
        capacity: 10,
        location: "Building A, Floor 2",
        availabilitySlots: [
          {
            dayOfWeek: 1,
            startTime: "09:00",
            endTime: "17:00",
          },
        ],
      },
      {
        name: "Projector 1",
        type: "equipment",
        capacity: 1,
        location: "Library",
        availabilitySlots: [
          {
            dayOfWeek: 1,
            startTime: "10:00",
            endTime: "16:00",
          },
        ],
      },
    ]);

    console.log("Created resources");

    // Create bookings
    for (let i = 0; i < 5; i++) {
      await Booking.create({
        student: faker.helpers.arrayElement(students)._id,
        resource: faker.helpers.arrayElement(resources)._id,
        startTime: faker.date.future(),
        endTime: faker.date.future(),
        status: faker.helpers.arrayElement([
          "pending",
          "approved",
          "completed",
        ]),
        purpose: faker.lorem.sentence(),
      });
    }

    console.log("Created bookings");

    // Create moods
    for (let i = 0; i < Math.min(10, students.length); i++) {
      for (let j = 0; j < 5; j++) {
        await Mood.create({
          student: students[i]._id,
          mood: faker.helpers.arrayElement([
            "awful",
            "bad",
            "neutral",
            "good",
            "great",
          ]),
          note: faker.lorem.sentence(),
          date: faker.date.past(),
        });
      }
    }

    console.log("Created mood entries");

    // Create feed events
    for (let i = 0; i < 10; i++) {
      await FeedEvent.create({
        student: faker.helpers.arrayElement(students)._id,
        type: faker.helpers.arrayElement([
          "joined_event",
          "earned_badge",
          "created_team",
          "completed_checkin",
        ]),
        content: faker.lorem.sentence(),
        likes: [],
      });
    }

    console.log("Created feed events");

    // Create certificates
    for (let i = 0; i < 10; i++) {
      await Certificate.create({
        student: faker.helpers.arrayElement(students)._id,
        title: faker.lorem.words(3).join(" "),
        description: faker.lorem.sentence(),
        certificateNumber: "CERT-" + faker.string.alphanumeric(8).toUpperCase(),
      });
    }

    console.log("Created certificates");

    console.log("Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
};

seedDatabase();
