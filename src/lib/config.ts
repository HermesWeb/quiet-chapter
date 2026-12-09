export const CONTENT = {
  threshold: {
    eyebrow: 'A Private Record',
    title: 'Before you enter',
    subtitle: 'Find a quiet minute. Turn your sound on. Every step moves forward once and cannot be revisited.',
    cta: 'Begin',
  },

  story: {
    audioUrl: '/media/story-theme.mp3',
    audioTitle: 'Background Theme',
    cards: [
      {
        chapter: 'I',
        heading: 'Before the silence',
        body: 'Some things only become clear once the noise settles. I spent too long mistaking pride for composure, and in doing that, I hurt the one person who deserved my fullest care.',
      },
      {
        chapter: 'II',
        heading: 'What remained',
        body: 'Even after everything fractured, the places we stood together never stopped feeling louder than anywhere else in this city. Every corner still holds a version of us that mattered.',
      },
      {
        chapter: 'III',
        heading: 'No pressure, only truth',
        body: 'This is not a demand for forgiveness, and it is not a trap. It is simply a quiet walk back through a few moments I never want to lose—ending with a choice that belongs entirely to you.',
      },
    ],
    finalCta: 'Reveal First Clue',
  },

  clue1: {
    label: 'Clue 01',
    locationTitle: 'The Bench Near the Water',
    address: 'Replace with the exact landmark or address where Letter #1 is waiting.',
    hint: 'Ask at the front desk under the name "A Quiet Note" — or check the spot we sat the first evening it rained.',
    memoryNote: 'A handwritten envelope is waiting for you there. Take your time with it.',
    spotifyModal: {
      eyebrow: 'Before you read',
      title: 'Press play on this track',
      songTitle: 'Your Chosen Song Title',
      artist: 'Artist Name',
      note: 'Open this in Spotify and let it play while you travel there and read what I left for you.',
      url: 'https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT',
    },
    confirmCta: "I've read the letter — Ready for next clue",
    confirmWarning: 'Once you continue, this clue closes permanently and your 24-hour countdown to the next chapter begins.',
  },

  countdown1: {
    eyebrow: 'Chapter I Complete',
    title: 'Rest until tomorrow',
    subtitle: 'Your second clue is sealed until the clock reaches zero.',
  },

  clue2: {
    label: 'Clue 02',
    shopName: 'Artisan Brick Oven Pizza',
    shopAddress: 'Replace with the exact pizza shop name and street address.',
    couponCode: 'CHAPTER-02',
    orderDetails: '1x Reserved Box — Paid in Full',
    staffInstruction: 'Show this pass at the counter. Inside the box lid is your next letter, a song to listen to while you read it, and a 7-letter key.',
    foodPromptButton: 'How was the food?',
    foodQuestion: 'Be honest — how was the pizza?',
    foodGoodLabel: 'Good',
    foodOtherLabel: 'Could be better',
    foodOtherReply: 'Fair enough—at least check inside the box lid before you judge me completely.',
    passcodePrompt: {
      eyebrow: 'The Key Inside the Box',
      title: 'Enter the 7-letter name',
      subtitle: 'The nickname hidden in your letter unlocks what comes next.',
    },
  },

  countdown2: {
    eyebrow: 'Key Accepted',
    title: 'The final chapter is preparing',
    subtitle: 'One last pause before everything is laid bare.',
  },

  video: {
    eyebrow: 'Chapter III',
    title: 'Watch until the final frame',
    src: '/media/two-lovers.mp4',
    poster: '',
    nextCta: 'Continue to the Letter',
  },

  letter: {
    eyebrow: 'From Me, Directly',
    salutation: 'To you,',
    paragraphs: [
      'I am writing this without hiding behind distance or clever timing anymore. I hurt you, and there is no version of events where that sits right with me.',
      'You gave me patience, warmth, and honesty when I had not earned all of it. Instead of protecting what we had, I let carelessness speak louder than how much you mean to me.',
      'I do not expect a few clues, a song, or a well-built page to erase the hurt. Actions over time are the only currency that actually pays that back. I built this because you deserved something thoughtful, unhurried, and completely honest.',
      'There is no button to accept or decline on the next screen. If you want to hear the rest in person, I will be waiting. If you choose not to come, I will respect your silence without chasing or resenting you.',
    ],
    signoff: 'Always yours to decide.',
    finalClueCta: 'Open Final Clue',
    warningTitle: 'Three minutes, then silence',
    warningBody: 'Opening the final clue reveals a photograph and a time. A 3-minute countdown begins immediately—you cannot return to this letter, and when the clock ends, this entire space closes permanently.',
  },

  finalReveal: {
    eyebrow: 'Final Clue',
    imageUrl: '/media/memory-place.jpg',
    imageAlt: 'The place where we shared one of our favorite memories',
    caption: 'You already know this place. No RSVP required—come only if your heart wants to.',
  },

  goodbye: {
    eyebrow: 'Archive Closed',
    title: 'Goodbye.',
    body: 'This chapter has ended. Whatever you decide, thank you for walking through it.',
  },
} as const;