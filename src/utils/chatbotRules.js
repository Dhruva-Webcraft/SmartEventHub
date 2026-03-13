import { events } from '../data/events.js';

const normalize = (str) => str.toLowerCase().trim();

const greetings = ['hi', 'hello', 'hey', 'hiya', 'howdy', 'sup', 'greetings'];
const eventKeywords = ['event', 'events', 'happening', 'upcoming', 'schedule', 'what', 'list'];
const registerKeywords = ['register', 'registration', 'sign up', 'signup', 'enroll', 'join', 'how to', 'apply'];
const venueKeywords = ['venue', 'where', 'location', 'place', 'address', 'held'];
const organizerKeywords = ['organizer', 'organiser', 'who', 'contact', 'organized by', 'hosted'];
const dateKeywords = ['date', 'when', 'time', 'schedule', 'day'];
const helpKeywords = ['help', 'assist', 'support', 'can you', 'what can'];
const byeKeywords = ['bye', 'goodbye', 'see you', 'later', 'ciao', 'thanks', 'thank you'];
const countKeywords = ['how many', 'count', 'total', 'number of'];
const featuredKeywords = ['featured', 'popular', 'best', 'top', 'recommended'];

function matchesAny(input, keywords) {
  return keywords.some(kw => normalize(input).includes(kw));
}

export function getChatbotResponse(userMessage) {
  const msg = normalize(userMessage);

  // Greetings
  if (matchesAny(msg, greetings) && msg.length < 20) {
    return `👋 Hey there! Welcome to **College Event Hub**! I'm your event assistant. I can help you with:\n\n• Upcoming events\n• Registration info\n• Venues & organizers\n• Event dates & schedules\n\nWhat would you like to know?`;
  }

  // Goodbye
  if (matchesAny(msg, byeKeywords)) {
    return `👋 Goodbye! Hope to see you at one of our amazing events! Have a great day! 🎉`;
  }

  // Help
  if (matchesAny(msg, helpKeywords)) {
    return `🤖 I can answer questions like:\n\n• **"What events are happening?"**\n• **"How do I register?"**\n• **"Where is the venue?"**\n• **"Who is the organizer?"**\n• **"When is TechFest?"**\n• **"How many events are there?"**\n\nJust ask away!`;
  }

  // Count of events
  if (matchesAny(msg, countKeywords) && matchesAny(msg, eventKeywords)) {
    return `📊 There are currently **${events.length} upcoming events** on the Event Hub! From tech hackathons to cultural fests, there's something for everyone. 🎯`;
  }

  // Featured events
  if (matchesAny(msg, featuredKeywords)) {
    const featured = events.filter(e => e.featured).map(e => `• **${e.name}**`).join('\n');
    return `⭐ Our featured events this semester:\n\n${featured}\n\nClick on any event card to learn more and register!`;
  }

  // List all events
  if (matchesAny(msg, eventKeywords) && !matchesAny(msg, dateKeywords)) {
    const list = events.map(e => `• **${e.name}** — ${e.category}`).join('\n');
    return `🗓️ Here are all upcoming events:\n\n${list}\n\nUse the search bar on the home page to find specific events!`;
  }

  // How to register
  if (matchesAny(msg, registerKeywords)) {
    return `📝 **How to Register:**\n\n1. Browse events on the **Home** page\n2. Click **"View Details"** on any event card\n3. On the event page, click the **"Register Now"** button\n4. Fill in your **name, email, department, and year**\n5. Submit the form — you'll get a **QR code** as your ticket! ✅\n\nRegistration is free for all students!`;
  }

  // Venue questions
  if (matchesAny(msg, venueKeywords)) {
    // Check if asking about a specific event
    const match = events.find(e => msg.includes(normalize(e.name.split('—')[0].trim())));
    if (match) {
      return `📍 **${match.name}** is being held at:\n\n**${match.venue}**\n\nMake sure to arrive on time! Doors open 30 minutes before the event.`;
    }
    const venues = events.map(e => `• **${e.name.split('—')[0].trim()}**: ${e.venue}`).join('\n');
    return `📍 **Event Venues:**\n\n${venues}\n\nAll venues are on campus. Check the event details page for more specific info!`;
  }

  // Organizer questions
  if (matchesAny(msg, organizerKeywords)) {
    const match = events.find(e => msg.includes(normalize(e.name.split('—')[0].trim())));
    if (match) {
      return `👤 **${match.name}** is organized by:\n\n**${match.organizer}**\n📧 Contact: ${match.organizerEmail}`;
    }
    const orgs = events.map(e => `• **${e.name.split('—')[0].trim()}**: ${e.organizer}`).join('\n');
    return `👤 **Event Organizers:**\n\n${orgs}\n\nYou can find contact details on each event's details page.`;
  }

  // Date/time questions
  if (matchesAny(msg, dateKeywords)) {
    const match = events.find(e => msg.includes(normalize(e.name.split('—')[0].trim())));
    if (match) {
      const date = new Date(match.date);
      return `📅 **${match.name}** is scheduled for:\n\n**${date.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}**\n🕐 Starting at **${date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}**`;
    }
    const dates = events.map(e => {
      const d = new Date(e.date);
      return `• **${e.name.split('—')[0].trim()}**: ${d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}`;
    }).join('\n');
    return `📅 **Upcoming Event Dates:**\n\n${dates}\n\nEach event card also has a live countdown timer!`;
  }

  // Specific event lookup
  const eventMatch = events.find(e =>
    msg.includes(normalize(e.name.split('—')[0].trim())) ||
    msg.includes(normalize(e.category))
  );
  if (eventMatch) {
    const d = new Date(eventMatch.date);
    return `🎯 **${eventMatch.name}**\n\n📅 ${d.toLocaleDateString('en-IN', { month: 'long', day: 'numeric', year: 'numeric' })}\n📍 ${eventMatch.venue}\n👤 ${eventMatch.organizer}\n\n${eventMatch.shortDescription}\n\nHead to the event details page to register! 🚀`;
  }

  // Default fallback
  return `🤖 I'm a simple event assistant. I can help with questions about events, registration, venues, organizers, and dates.\n\nTry asking something like:\n• *"What events are happening?"*\n• *"How do I register?"*\n• *"Where is TechFest?"*\n\nFor detailed information, please check the **event details page**!`;
}
